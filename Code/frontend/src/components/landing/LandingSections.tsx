import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Accordion } from '@/components/base/Accordion';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { RevealBlock } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const LandingSections: React.FC = () => {
  const navigate = useNavigate();
  const { howItWorks, faq, finalCta } = SITE_CONTENT.home;

  return (
    <div className="relative z-10 overflow-x-clip">
      {/* 1. How it Works — Narrative Ordered Swiss Columns */}
      <section id="how-it-works" className="relative w-full bg-surface py-24 lg:py-28 overflow-hidden">
        <div className="swiss-container relative z-10">
          <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.12]">
                {howItWorks.title}
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base text-ink-muted leading-relaxed max-w-[60ch]">
                {howItWorks.subtitle}
              </p>
            </div>
          </RevealBlock>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.steps.map((step, idx) => (
              <motion.li
                key={step.number}
                initial={{ y: 8 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.16, delay: idx * 0.03, ease: SWISS_EASE }}
                className="p-6 rounded-2xl bg-paper"
              >
                <span className="text-sm font-bold text-accent block mb-3">
                  Step {step.number}
                </span>
                <h3 className="text-xl font-bold text-ink mb-2">{step.title}</h3>
                <p className="text-base text-ink-muted leading-relaxed">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Seam Bridge: How it Works ↔ FAQ (rounded diagonal capsule with generous radius) */}
      <div className="relative z-20 h-0 pointer-events-none select-none no-print" aria-hidden="true">
        <svg
          className="hidden sm:block absolute right-0 top-0 -translate-y-1/2 w-36 h-64 lg:w-52 lg:h-80"
          viewBox="0 0 208 320"
          fill="none"
        >
          <path d="M 208 16 C 118 16, 48 86, 48 176 C 48 242, 96 286, 162 280 L 228 272 L 228 16 Z" fill="#6E87CB" />
        </svg>
      </div>

      {/* 2. FAQ Accordion */}
      <section id="faq" className="relative w-full bg-paper py-24 lg:py-28 overflow-hidden">
        <div className="swiss-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <RevealBlock className="lg:col-span-4">
              <h2 className="text-3xl font-display font-bold text-ink tracking-tight leading-[1.15]">
                {faq.title}
              </h2>
              <p className="text-base text-ink-muted mt-3 leading-relaxed">
                Still curious about how scoring works?
              </p>
              <div className="mt-5">
                <ArrowFillButton
                  variant="secondary"
                  size="sm"
                  btnText="Read the rubric on About"
                  href={ROUTES.ABOUT}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(ROUTES.ABOUT);
                  }}
                />
              </div>
            </RevealBlock>

            <div className="lg:col-span-8">
              <Accordion
                items={faq.items.map((item, idx) => ({
                  id: `faq-${idx}`,
                  question: item.q,
                  answer: item.a,
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seam Bridge: FAQ ↔ Final CTA (diagonal ellipse on left edge) */}
      <div className="relative z-20 h-0 pointer-events-none select-none no-print" aria-hidden="true">
        <svg
          className="hidden sm:block absolute left-0 top-0 -translate-y-1/2 w-44 h-56 lg:w-64 lg:h-72"
          viewBox="0 0 256 288"
          fill="none"
        >
          <ellipse
            cx="60"
            cy="144"
            rx="140"
            ry="66"
            transform="rotate(40 60 144)"
            fill="#6E87CB"
          />
        </svg>
      </div>

      {/* 3. Final Call to Action (with Hero-matching abstract geometric brand shapes) */}
      <section className="relative w-full bg-surface py-24 lg:py-28 overflow-x-clip">
        <svg
          className="pointer-events-none absolute right-0 bottom-0 translate-y-1/2 w-16 h-32 sm:w-20 sm:h-40 lg:w-24 lg:h-48 select-none z-20 no-print"
          viewBox="0 0 128 256"
          fill="none"
          aria-hidden="true"
        >
          <path d="M 128 0 A 128 128 0 0 0 128 256 Z" fill="#6E87CB" />
        </svg>

        <div className="swiss-container relative z-10">
          <RevealBlock className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.12]">
              {finalCta.title}
            </h2>
            <p className="text-base text-ink-muted mt-4 leading-relaxed max-w-[55ch]">
              {finalCta.subtitle}
            </p>
            <div className="mt-8">
              <ArrowFillButton
                variant="primary"
                btnText={finalCta.buttonLabel}
                href={ROUTES.ANALYZE}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(ROUTES.ANALYZE);
                }}
              />
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
};
