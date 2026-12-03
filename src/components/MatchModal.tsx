import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Horse } from "../data/horses";
import { publicUrl } from "../lib/assets";

type MatchModalProps = {
  horse: Horse;
  onClose: () => void;
};

const avatar =
  "grid size-28 place-items-center overflow-hidden rounded-full border-4 shadow-button";

export function MatchModal({ horse, onClose }: MatchModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();
  const [wantsToChat, setWantsToChat] = useState(false);

  // Native modal dialog: focus trap, Esc and screen reader semantics for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="match-title"
      aria-describedby="match-text"
      className="backdrop:bg-ink/60 m-auto w-[calc(100%-2rem)] max-w-sm overflow-visible bg-transparent p-0"
    >
      <motion.div
        initial={
          reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, rotate: -4 }
        }
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={
          reduceMotion
            ? { duration: 0.15 }
            : { type: "spring", stiffness: 380, damping: 18 }
        }
        className="rounded-card bg-milk text-ink shadow-card flex flex-col items-center gap-5 px-6 pt-7 pb-5 text-center ring-4 ring-rose-400"
      >
        <h2
          id="match-title"
          className="font-display text-4xl leading-none font-black tracking-tight"
        >
          Je to shoda! <span aria-hidden="true">💘</span>
        </h2>

        <div className="flex items-center justify-center -space-x-3">
          <div
            aria-hidden="true"
            className={`${avatar} border-carrot-500 bg-carrot-100 font-display text-carrot-600 text-3xl font-black`}
          >
            TY
          </div>
          <div className={`${avatar} bg-hay-100 border-rose-500`}>
            <img
              src={publicUrl(horse.photo)}
              alt={horse.name}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <p id="match-text" aria-live="polite" className="text-lg font-semibold">
          {wantsToChat
            ? "Chat se teprve sedlá. Zatím posílej aspoň zamilované myšlenky. 💭"
            : `Ty a ${horse.name} se máte rádi.`}
        </p>

        <button
          type="button"
          onClick={() => setWantsToChat(true)}
          disabled={wantsToChat}
          className="text-milk shadow-heart focus-visible:ring-carrot-400 w-full rounded-full bg-rose-500 px-6 py-3 text-lg font-extrabold ring-2 ring-rose-600 transition-transform focus-visible:ring-4 focus-visible:outline-none disabled:opacity-60 motion-safe:active:scale-95"
        >
          Napsat zprávu
        </button>
        <button
          type="button"
          onClick={close}
          className="text-ink-soft hover:text-ink focus-visible:ring-carrot-400 rounded-full px-3 py-1 font-bold underline underline-offset-4 focus-visible:ring-4 focus-visible:outline-none"
        >
          Hledat dál
        </button>
      </motion.div>
    </dialog>
  );
}
