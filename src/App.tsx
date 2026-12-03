import { AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ActionButtons } from "./components/ActionButtons";
import { Header } from "./components/Header";
import { MatchesScreen } from "./components/MatchesScreen";
import { MatchModal } from "./components/MatchModal";
import { OutOfHorses } from "./components/OutOfHorses";
import { SwipeCard, type ExitDirection } from "./components/SwipeCard";
import { horses, type Horse } from "./data/horses";
import { matchedHorses } from "./lib/matches";
import { loadState, saveState } from "./lib/storage";
import { decide, remainingHorses, restart, type Decision } from "./lib/swipe";

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [exitDirection, setExitDirection] = useState<ExitDirection>(1);
  const [matchedHorse, setMatchedHorse] = useState<Horse | null>(null);
  const [view, setView] = useState<"swipe" | "matches">("swipe");
  const matchesButtonRef = useRef<HTMLButtonElement>(null);
  const returningFromMatches = useRef(false);
  // While a decided card is flying away, the next one is barely visible:
  // a double click or a second key press must not decide about it unseen.
  const cardLeaving = useRef(false);

  const horse = remainingHorses(horses, state)[0];

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleDecision = (decision: Decision) => {
    if (!horse || cardLeaving.current) return;
    cardLeaving.current = true;
    const result = decide(state, horse, decision);
    setExitDirection(decision === "like" ? 1 : -1);
    setState(result.state);
    if (result.isMatch) setMatchedHorse(horse);
  };

  const showMatches = () => {
    // The leaving card unmounts with the whole view, so its exit never completes.
    cardLeaving.current = false;
    setView("matches");
  };
  const backToSwiping = () => {
    returningFromMatches.current = true;
    setView("swipe");
  };

  // Coming back from the matches list, focus lands where you left: the Shody button.
  useEffect(() => {
    if (view === "swipe" && returningFromMatches.current) {
      returningFromMatches.current = false;
      matchesButtonRef.current?.focus();
    }
  }, [view]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || matchedHorse || view !== "swipe") return;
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

  const announcement =
    view === "matches"
      ? ""
      : matchedHorse
        ? `Je to shoda! Ty a ${matchedHorse.name} se máte rádi.`
        : horse
          ? `Na řadě je ${horse.name}, ${horse.breed}.`
          : "Došli koně. Můžeš začít znovu.";

  return (
    <div className="mx-auto flex h-dvh min-h-[36rem] w-full max-w-md flex-col gap-4 px-4 pt-4 pb-6">
      {view === "matches" ? (
        <main className="flex min-h-0 flex-1 flex-col">
          <MatchesScreen
            matches={matchedHorses(horses, state.matchIds)}
            onBack={backToSwiping}
          />
        </main>
      ) : (
        <>
          <Header
            matchCount={state.matchIds.length}
            onShowMatches={showMatches}
            matchesButtonRef={matchesButtonRef}
          />
          <main className="flex min-h-0 flex-1 flex-col gap-5">
            <div className="relative min-h-0 flex-1">
              {!horse && (
                <OutOfHorses
                  matchCount={state.matchIds.length}
                  onRestart={() => setState(restart)}
                />
              )}
              <AnimatePresence
                custom={exitDirection}
                onExitComplete={() => (cardLeaving.current = false)}
              >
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
        </>
      )}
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
