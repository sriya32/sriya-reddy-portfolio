export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: (stagger = 0.1) => ({
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.08,
    },
  }),
};

export const staggerItem = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EDITORIAL_EASE,
    },
  },
};

export const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.08,
    clipPath: 'inset(10% 0% 10% 0% round 20px)',
  },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1.0,
    clipPath: 'inset(0% 0% 0% 0% round 20px)',
    transition: {
      duration: 1.05,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const imageZoom = {
  rest: { scale: 1 },
  hover: {
    scale: 1.055,
    transition: {
      duration: 0.65,
      ease: EDITORIAL_EASE,
    },
  },
};

export const slideFromLeft = {
  hidden: { opacity: 0, x: -42 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.82,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const slideFromRight = {
  hidden: { opacity: 0, x: 42 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.82,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const pageTransition = {
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EDITORIAL_EASE },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.3, ease: EDITORIAL_EASE },
  },
};
