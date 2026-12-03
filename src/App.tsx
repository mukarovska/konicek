import { AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { ActionButtons } from "./components/ActionButtons";
import { Header } from "./components/Header";
import { MatchModal } from "./components/MatchModal";
import { OutOfHorses } from "./components/OutOfHorses";
import { SwipeCard, type ExitDirection } from "./components/SwipeCard";
import { horses, type Horse } from "./data/horses";
import { loadState, saveState } from "./lib/storage";
import { decide, remainingHorses, restart, type Decision } from "./lib/swipe";

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [exitDirection, setExitDirection] = useState<ExitDirection>(1);
  const [matchedHorse, setMatchedHorse] = useState<Horse | null>(null);

  const horse = remainingHorses(horses, state)[0];

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleDecision = (decision: Decision) => {
    if (!horse) return;
    const result = decide(state, horse, decision);
    setExitDirection(decision === "like" ? 1 : -1);
    setState(result.state);
    if (result.isMatch) setMatchedHorse(horse);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || matchedHorse) return;
      if (event.target instanceof HTMLElement && event.target.isContentEditable)
        return;
      if (event.key === "ArrowLeft") handleDecision("nope");
      else if (event.key === "ArrowRight") handleDecision("like");
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const announcement = matchedHorse
    ? `Je to shoda! Ty a ${matchedHorse.name} se máte rádi.`
    : horse
      ? `Na řadě je ${horse.name}, ${horse.breed}.`
      : "Došli koně. Můžeš začít znovu.";

  return (
    <div className="mx-auto flex h-dvh min-h-[36rem] w-full max-w-md flex-col gap-4 px-4 pt-4 pb-6">
      <Header matchCount={state.matchIds.length} />
      <main className="flex min-h-0 flex-1 flex-col gap-5">
        <div className="relative min-h-0 flex-1">
          {!horse && (
            <OutOfHorses
              matchCount={state.matchIds.length}
              onRestart={() => setState(restart)}
            />
          )}
          <AnimatePresence custom={exitDirection}>
            {horse && (
              <SwipeCard
                key={horse.id}
                horse={horse}
                onDecide={handleDecision}
              />
            )}
          </AnimatePresence>
        </div>
        {horse && (
          <ActionButtons
            horseName={horse.name}
            onNope={() => handleDecision("nope")}
            onLike={() => handleDecision("like")}
          />
        )}
      </main>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
      {matchedHorse && (
        <MatchModal
          key={matchedHorse.id}
          horse={matchedHorse}
          onClose={() => setMatchedHorse(null)}
        />
      )}
    </div>
  );
}
