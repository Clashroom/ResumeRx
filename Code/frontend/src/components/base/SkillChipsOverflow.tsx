import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Chip } from '@/components/base/Chip';
import { cn } from '@/utils/cn';

interface SkillChipsOverflowProps {
  skills: readonly (string | undefined)[];
  maxLines?: number;
  className?: string;
  chipClassName?: string;
}

/**
 * Responsive skill chip list:
 * - Automatically wraps long skill names onto the next line.
 * - Clamps cleanly at `maxLines` (default 2) and appends an interactive `(...)` button
 *   when there are too many skills to fit within two lines.
 */
export const SkillChipsOverflow: React.FC<SkillChipsOverflowProps> = ({
  skills: rawSkills,
  maxLines = 2,
  className,
  chipClassName,
}) => {
  const skills = useMemo(
    () => rawSkills.filter((s): s is string => typeof s === 'string' && s.trim().length > 0),
    [rawSkills]
  );
  const wrapperRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState<number>(skills.length);
  const [expanded, setExpanded] = useState<boolean>(false);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const measure = measureRef.current;
    if (!wrapper || !measure) return;

    const computeVisible = () => {
      const containerWidth = measure.clientWidth;
      if (containerWidth === 0 || skills.length === 0) {
        setVisibleCount(skills.length);
        return;
      }

      const children = Array.from(measure.children) as HTMLElement[];
      const chipEls = children.slice(0, skills.length);
      const moreBtnEl = children[skills.length];
      const moreBtnWidth = moreBtnEl ? moreBtnEl.offsetWidth : 34;
      const gapPx = 6; // matches gap-1.5 (6px)

      // Group chips by visual row using offsetTop (with 4px subpixel tolerance)
      const rowTops: number[] = [];
      const chipRowIndices: number[] = [];

      for (const el of chipEls) {
        const top = el.offsetTop;
        let rowIdx = rowTops.findIndex((t) => Math.abs(t - top) <= 4);
        if (rowIdx === -1) {
          rowTops.push(top);
          rowIdx = rowTops.length - 1;
        }
        chipRowIndices.push(rowIdx);
      }

      // If everything fits within maxLines, show all without (...) button
      if (rowTops.length <= maxLines) {
        setVisibleCount(skills.length);
        return;
      }

      // Otherwise, find the last chip index that belongs to rows 0 .. maxLines - 1
      let lastAllowedIdx = -1;
      for (let i = 0; i < chipRowIndices.length; i++) {
        if (chipRowIndices[i] < maxLines) {
          lastAllowedIdx = i;
        } else {
          break;
        }
      }

      // Trim backwards on the last allowed row until the (...) button fits on the same row
      let count = lastAllowedIdx + 1;
      while (count > 0) {
        const lastEl = chipEls[count - 1];
        const lastRow = chipRowIndices[count - 1];
        // If we trimmed back into an earlier row than maxLines - 1, (...) definitely fits on the next row
        if (lastRow < maxLines - 1) {
          break;
        }
        const rightEdge = lastEl.offsetLeft + lastEl.offsetWidth;
        if (rightEdge + gapPx + moreBtnWidth <= containerWidth + 1) {
          break;
        }
        count--;
      }

      setVisibleCount(Math.max(1, count));
    };

    computeVisible();

    const observer = new ResizeObserver(computeVisible);
    observer.observe(wrapper);

    // Re-run once fonts finish loading so measurements are exact
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(computeVisible).catch(() => {});
    }

    return () => observer.disconnect();
  }, [skills, maxLines]);

  const hiddenCount = Math.max(0, skills.length - visibleCount);
  const hiddenSkillNames = skills.slice(visibleCount).join(', ');
  const displayedSkills = expanded ? skills : skills.slice(0, visibleCount);

  const defaultChipStyle = cn(
    'bg-accent-soft text-ink text-xs font-medium px-2.5 py-1 max-w-full truncate',
    chipClassName
  );

  return (
    <div ref={wrapperRef} className={cn('relative w-full', className)}>
      {/* Hidden measurement mirror for exact multi-line width calculation without layout flicker */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className="invisible pointer-events-none absolute top-0 left-0 right-0 flex flex-wrap items-center gap-1.5 -z-10"
      >
        {skills.map((skill, idx) => (
          <Chip key={`${skill}-${idx}`} variant="skill" size="sm" className={defaultChipStyle}>
            {skill}
          </Chip>
        ))}
        <span className="inline-flex items-center justify-center rounded-full bg-accent-soft text-xs font-bold px-2.5 py-1 leading-none">
          ...
        </span>
      </div>

      {/* Visible interactive skill chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        {displayedSkills.map((skill, idx) => (
          <Chip key={`${skill}-${idx}`} variant="skill" size="sm" className={defaultChipStyle}>
            {skill}
          </Chip>
        ))}

        {!expanded && hiddenCount > 0 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(true);
            }}
            title={`${hiddenCount} more: ${hiddenSkillNames}`}
            aria-label={`Show ${hiddenCount} more skill gaps`}
            className="relative inline-flex items-center justify-center rounded-full bg-accent-soft hover:bg-accent/15 text-ink text-xs font-bold px-2.5 py-1 cursor-pointer transition-colors before:content-[''] before:absolute before:-inset-y-2.5 before:-inset-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            ...
          </button>
        )}

        {expanded && hiddenCount > 0 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(false);
            }}
            aria-label="Collapse extra skill gaps"
            className="relative inline-flex items-center justify-center rounded-full bg-mist hover:bg-neutral-200 text-ink-muted hover:text-ink text-xs font-semibold px-2.5 py-1 cursor-pointer transition-colors before:content-[''] before:absolute before:-inset-y-2.5 before:-inset-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Less
          </button>
        )}
      </div>
    </div>
  );
};
