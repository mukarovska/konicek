import {
  motion,
  useIsPresent,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "motion/react";
import type { Horse } from "../data/horses";
import { SWIPE_DISTANCE, swipeDecision, type Decision } from "../lib/swipe";
import { HorseCard } from "./HorseCard";

type SwipeCardProps = {
  horse: Horse;
  onDecide: (decision: Decision) => void;
};

/** Exit direction, passed in through AnimatePresence `custom`: -1 left, 1 right. */
export type ExitDirection = -1 | 1;

export function SwipeCard({ horse, onDecide }: SwipeCardProps) {
  const reduceMotion = useReducedMotion();
  const isPresent = useIsPresent();
  const x = useMotionValue(0);
  const rotate = useTransform(
    x,
    [-200, 200],
    reduceMotion ? [0, 0] : [-14, 14],
  );
  const likeOpacity = useTransform(x, [20, SWIPE_DISTANCE], [0, 1]);
  const nopeOpacity = useTransform(x, [-SWIPE_DISTANCE, -20], [1, 0]);

  const handleDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    const decision = swipeDecision(offset.x, velocity.x);
    if (decision) onDecide(decision);
  };

  return (
    <motion.div
      className="absolute inset-0 flex cursor-grab touch-pan-y flex-col select-none active:cursor-grabbing"
      // The leaving card has to fly over the next one, not under it.
      style={{ x, rotate, zIndex: isPresent ? 0 : 1 }}
      drag={isPresent ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      exit="exit"
      variants={{
        exit: (direction: ExitDirection) =>
          reduceMotion
            ? { opacity: 0, transition: { duration: 0.15 } }
            : {
                x: direction * 600,
                opacity: 0,
                transition: { duration: 0.35, ease: "easeIn" },
              },
      }}
    >
      <HorseCard horse={horse} />

      <motion.span
        aria-hidden="true"
        style={{ opacity: likeOpacity }}
        className="font-display bg-milk/80 pointer-events-none absolute top-8 left-6 -rotate-12 rounded-full border-4 border-rose-500 px-4 py-1 text-3xl font-black tracking-wide text-rose-500 uppercase"
      >
        Íhaha!
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: nopeOpacity }}
        className="font-display text-ink-soft bg-milk/80 border-ink-soft pointer-events-none absolute top-8 right-6 rotate-12 rounded-full border-4 px-4 py-1 text-3xl font-black tracking-wide uppercase"
      >
        Nééé
      </motion.span>
    </motion.div>
  );
}
