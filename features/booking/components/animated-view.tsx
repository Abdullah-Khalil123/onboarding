import { AnimatePresence, MotionConfig, motion } from "motion/react";

type AnimatedViewProps = {
  /** Changing the key animates the old view out, then the new one in. */
  viewKey: string;
  children: React.ReactNode;
};

export function AnimatedView({ viewKey, children }: AnimatedViewProps) {
  return (
    // "user" drops the movement for people who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={viewKey}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
