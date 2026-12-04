// Built using Hyperiux Vault: https://vault.hyperiux.com

"use client";

import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  type ComponentType,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";

const COMPACT_LAYOUT_BREAKPOINT = 1280;
const ANIMATION_DURATION_MS = 450;

export type ArrowFillButtonVariant = "primary" | "secondary" | "dark" | "danger";

const VARIANT_PALETTES: Record<
  ArrowFillButtonVariant,
  {
    bgColor: string;
    borderColor: string;
    textColor: string;
    fillBgColor: string;
    fillTextColor: string;
    hoverFillBgColor: string;
    hoverFillTextColor: string;
    arrowColor: string;
    hoverArrowColor: string;
  }
> = {
  primary: {
    bgColor: "#2B56D2",
    borderColor: "#2B56D2",
    textColor: "#FFFFFF",
    fillBgColor: "#FFFFFF",
    fillTextColor: "#2B56D2",
    hoverFillBgColor: "#FFFFFF",
    hoverFillTextColor: "#2B56D2",
    arrowColor: "#2B56D2",
    hoverArrowColor: "#2B56D2",
  },
  secondary: {
    bgColor: "#FFFFFF",
    borderColor: "#2B56D2",
    textColor: "#2B56D2",
    fillBgColor: "#2B56D2",
    fillTextColor: "#FFFFFF",
    hoverFillBgColor: "#2B56D2",
    hoverFillTextColor: "#FFFFFF",
    arrowColor: "#FFFFFF",
    hoverArrowColor: "#FFFFFF",
  },
  dark: {
    bgColor: "#0A0A0A",
    borderColor: "#0A0A0A",
    textColor: "#FFFFFF",
    fillBgColor: "#FFFFFF",
    fillTextColor: "#0A0A0A",
    hoverFillBgColor: "#FFFFFF",
    hoverFillTextColor: "#0A0A0A",
    arrowColor: "#0A0A0A",
    hoverArrowColor: "#0A0A0A",
  },
  danger: {
    bgColor: "#C82828",
    borderColor: "#C82828",
    textColor: "#FFFFFF",
    fillBgColor: "#FFFFFF",
    fillTextColor: "#C82828",
    hoverFillBgColor: "#FFFFFF",
    hoverFillTextColor: "#C82828",
    arrowColor: "#C82828",
    hoverArrowColor: "#C82828",
  },
};

export interface ArrowFillButtonOwnProps {
  btnText?: string;
  href?: string;
  variant?: ArrowFillButtonVariant;
  className?: string;
  size?: "sm" | "md" | "lg";
  leadingIcon?: ReactNode;
  circleIcon?: ComponentType<{ className?: string }>;
  bgColor?: string;
  borderColor?: string;
  textColor?: string;
  fillBgColor?: string;
  fillTextColor?: string;
  hoverFillBgColor?: string;
  hoverFillTextColor?: string;
  arrowColor?: string;
  hoverArrowColor?: string;
  animationDuration?: number;
  fillOnHover?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export type ArrowFillButtonProps = ArrowFillButtonOwnProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement> & ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ArrowFillButtonOwnProps
  >;

const SIZE_CLASSES: Record<NonNullable<ArrowFillButtonOwnProps["size"]>, string> = {
  sm: "h-[44px] pl-5 pr-[48px] text-[13.5px] [--icon-circle:32px] [--icon-right:5px]",
  md: "h-[46px] pl-6 pr-[52px] text-[14px] [--icon-circle:34px] [--icon-right:6px]",
  lg: "h-[52px] pl-7 pr-[58px] text-[15px] [--icon-circle:38px] [--icon-right:7px]",
};

const TEXT_LAYER_PADDING: Record<NonNullable<ArrowFillButtonOwnProps["size"]>, string> = {
  sm: "pl-5 pr-[48px]",
  md: "pl-6 pr-[52px]",
  lg: "pl-7 pr-[58px]",
};

const ARROW_SIZE_CLASSES: Record<NonNullable<ArrowFillButtonOwnProps["size"]>, string> = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-[18px]",
};

const DefaultArrowIcon: ComponentType<{ className?: string }> = ({ className }) => (
  <ArrowRight className={className} strokeWidth={2} />
);

function ArrowFillButton({
  btnText = "Hover Me",
  href,
  variant = "primary",
  className = "",
  size = "md",
  leadingIcon,
  circleIcon: CircleIcon = DefaultArrowIcon,

  bgColor,
  borderColor,
  textColor,

  fillBgColor,
  fillTextColor,

  hoverFillBgColor,
  hoverFillTextColor,

  arrowColor,
  hoverArrowColor,
  animationDuration = ANIMATION_DURATION_MS,
  fillOnHover = true,
  disabled = false,
  type = "button",

  ...props
}: ArrowFillButtonProps) {
  const [isReady, setIsReady] = useState(false);
  const [isCompactLayout, setIsCompactLayout] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const releaseTimeoutRef = useRef<number | null>(null);

  const isSoftDisabled =
    props["aria-disabled"] === true || props["aria-disabled"] === "true";

  const palette = VARIANT_PALETTES[variant];
  const resolvedBg = isSoftDisabled ? "#E5E7EB" : (bgColor ?? palette.bgColor);
  const resolvedBorder = isSoftDisabled
    ? "#CBD5E1"
    : (borderColor ?? bgColor ?? palette.borderColor);
  const resolvedText = isSoftDisabled ? "#374151" : (textColor ?? palette.textColor);
  const resolvedFillBg = isSoftDisabled
    ? "#FFFFFF"
    : (fillBgColor ?? palette.fillBgColor);
  const resolvedFillText = isSoftDisabled
    ? "#374151"
    : (fillTextColor ?? palette.fillTextColor);
  const resolvedHoverFillBg = hoverFillBgColor ?? palette.hoverFillBgColor;
  const resolvedHoverFillText = hoverFillTextColor ?? palette.hoverFillTextColor;
  const resolvedArrow = isSoftDisabled
    ? "#374151"
    : (arrowColor ?? fillTextColor ?? palette.arrowColor);
  const resolvedHoverArrow = hoverArrowColor ?? hoverFillTextColor ?? palette.hoverArrowColor;

  const usesUtilityBackground =
    className.includes("bg-") ||
    className.includes("from-") ||
    className.includes("via-") ||
    className.includes("to-");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsReady(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      `(max-width: ${COMPACT_LAYOUT_BREAKPOINT - 1}px)`
    );

    const syncCompactLayout = (event: MediaQueryList | MediaQueryListEvent) => {
      const matches = event.matches;
      setIsCompactLayout(matches);

      if (!matches) {
        setIsPressed(false);
      }
    };

    syncCompactLayout(mediaQuery);
    mediaQuery.addEventListener("change", syncCompactLayout);

    return () => {
      mediaQuery.removeEventListener("change", syncCompactLayout);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (releaseTimeoutRef.current) {
        window.clearTimeout(releaseTimeoutRef.current);
      }
    };
  }, []);

  const clearPressedState = () => {
    if (releaseTimeoutRef.current) {
      window.clearTimeout(releaseTimeoutRef.current);
    }

    releaseTimeoutRef.current = window.setTimeout(() => {
      setIsPressed(false);
      releaseTimeoutRef.current = null;
    }, animationDuration);
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    props.onPointerDown?.(event as PointerEvent<HTMLAnchorElement> & PointerEvent<HTMLButtonElement>);

    if (disabled || !isCompactLayout || event.pointerType === "mouse") {
      return;
    }

    if (releaseTimeoutRef.current) {
      window.clearTimeout(releaseTimeoutRef.current);
      releaseTimeoutRef.current = null;
    }

    setIsPressed(true);
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    props.onPointerUp?.(event as PointerEvent<HTMLAnchorElement> & PointerEvent<HTMLButtonElement>);

    if (disabled || !isCompactLayout || event.pointerType === "mouse") {
      return;
    }

    clearPressedState();
  };

  const handlePointerCancel = (event: PointerEvent<HTMLElement>) => {
    props.onPointerCancel?.(event as PointerEvent<HTMLAnchorElement> & PointerEvent<HTMLButtonElement>);

    if (disabled || !isCompactLayout || event.pointerType === "mouse") {
      return;
    }

    clearPressedState();
  };

  const activeFillOnHover = fillOnHover && !disabled && !isSoftDisabled;

  const sharedClassName = cn(
    "group relative inline-flex w-fit min-w-fit max-w-none items-center justify-center overflow-hidden rounded-full border-[1.5px] border-(--btn-border) whitespace-nowrap font-semibold leading-none [text-rendering:geometricPrecision] [--circle-inset-y:calc((100%-var(--icon-circle))/2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
    disabled
      ? "opacity-40 cursor-not-allowed pointer-events-none"
      : "cursor-pointer active:scale-[0.98] motion-reduce:active:scale-100",
    SIZE_CLASSES[size],
    !usesUtilityBackground && "bg-(--btn-bg)",
    "text-(--btn-text)",
    className
  );

  const sharedStyle = {
    "--btn-bg": resolvedBg,
    "--btn-border": resolvedBorder,
    "--btn-text": resolvedText,
    "--btn-fill-bg": resolvedFillBg,
    "--btn-fill-text": resolvedFillText,
    "--btn-fill-bg-hover": resolvedHoverFillBg,
    "--btn-fill-text-hover": resolvedHoverFillText,
    "--btn-arrow": resolvedArrow,
    "--btn-arrow-hover": resolvedHoverArrow,
  } as CSSProperties & Record<string, string | number>;

  const innerContent = (
    <>
      <span className="relative z-1 inline-flex items-center gap-2 pb-px">
        {leadingIcon && (
          <span className="inline-flex shrink-0 items-center">{leadingIcon}</span>
        )}
        <span>{btnText}</span>
      </span>

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute z-2 rounded-full bg-(--btn-fill-bg) inset-[var(--circle-inset-y)_var(--icon-right)_var(--circle-inset-y)_calc(100%-var(--icon-right)-var(--icon-circle))]",
          isReady &&
            activeFillOnHover &&
            "transition-[inset,background-color] duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:bg-(--btn-fill-bg-hover) group-hover:inset-0 group-data-[pressed=true]:bg-(--btn-fill-bg-hover) group-data-[pressed=true]:inset-0"
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-2 flex items-center justify-center text-(--btn-fill-text) [clip-path:inset(var(--circle-inset-y)_var(--icon-right)_var(--circle-inset-y)_calc(100%-var(--icon-right)-var(--icon-circle)))]",
          TEXT_LAYER_PADDING[size],
          isReady &&
            activeFillOnHover &&
            "transition-[clip-path,color] duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:text-(--btn-fill-text-hover) group-hover:[clip-path:inset(0_0_0_0)] group-data-[pressed=true]:text-(--btn-fill-text-hover) group-data-[pressed=true]:[clip-path:inset(0_0_0_0)]"
        )}
      >
        <span className="relative z-1 inline-flex items-center gap-2 pb-px whitespace-nowrap">
          {leadingIcon && (
            <span className="inline-flex shrink-0 items-center">{leadingIcon}</span>
          )}
          <span>{btnText}</span>
        </span>
      </div>

      <span
        className={cn(
          "pointer-events-none absolute right-[var(--icon-right)] top-1/2 z-3 inline-flex h-[var(--icon-circle)] w-[var(--icon-circle)] shrink-0 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-(--btn-fill-bg) text-(--btn-arrow)",
          isReady &&
            activeFillOnHover &&
            "transition-colors duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:bg-(--btn-fill-bg-hover) group-hover:text-(--btn-arrow-hover) group-data-[pressed=true]:bg-(--btn-fill-bg-hover) group-data-[pressed=true]:text-(--btn-arrow-hover)"
        )}
        style={{
          WebkitMaskImage: "-webkit-radial-gradient(white, black)",
          maskImage: "radial-gradient(white, black)",
        }}
        aria-hidden="true"
      >
        <CircleIcon
          className={cn(
            "absolute left-1/2 top-1/2 translate-x-[-170%] -translate-y-1/2 origin-center scale-0 text-current",
            ARROW_SIZE_CLASSES[size],
            isReady &&
              activeFillOnHover &&
              "transition-transform duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:-translate-x-1/2 group-hover:-translate-y-1/2 group-hover:scale-100 group-data-[pressed=true]:-translate-x-1/2 group-data-[pressed=true]:-translate-y-1/2 group-data-[pressed=true]:scale-100"
          )}
        />

        <CircleIcon
          className={cn(
            "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 origin-center text-current",
            ARROW_SIZE_CLASSES[size],
            isReady &&
              activeFillOnHover &&
              "transition-transform duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:translate-x-[70%] group-hover:-translate-y-1/2 group-hover:scale-0 group-data-[pressed=true]:translate-x-[70%] group-data-[pressed=true]:-translate-y-1/2 group-data-[pressed=true]:scale-0"
          )}
        />
      </span>
    </>
  );

  if (href !== undefined) {
    return (
      <a
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        data-pressed={isPressed ? "true" : "false"}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className={sharedClassName}
        style={sharedStyle}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      data-pressed={isPressed ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className={sharedClassName}
      style={sharedStyle}
    >
      {innerContent}
    </button>
  );
}

export { ArrowFillButton };
export default ArrowFillButton;
