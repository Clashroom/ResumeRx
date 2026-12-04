/** Snappy Swiss exponential deceleration (fast, crisp, zero floaty bounce) */
export const SWISS_EASE = [0.16, 1, 0.3, 1] as const;

/** Crisp spring for sliding layoutId tab indicators */
export const SWISS_SPRING = {
  type: 'spring' as const,
  stiffness: 520,
  damping: 36,
  mass: 0.8,
};
