export function FlashCard({
  front,
  back,
  flipped,
  remaining,
  onFlip,
}: {
  front: string;
  back: string;
  flipped: boolean;
  remaining: number;
  onFlip: () => void;
}) {
  const face =
    "flip-face index-card flex min-h-[clamp(13rem,42dvh,20rem)] flex-col rounded-3xl px-6 pb-8 pt-4 sm:px-12";
  const text =
    "flex flex-1 items-center justify-center pt-10 text-center font-card text-2xl leading-snug text-balance break-words sm:text-3xl";

  return (
    // The cards peeking out behind show how many are still to come.
    <div className="stacked rounded-3xl" data-depth={Math.min(remaining, 2)}>
      <button
        type="button"
        onClick={onFlip}
        aria-label={flipped ? `Answer: ${back}. Show the question` : `Question: ${front}. Show the answer`}
        className="flip-scene block w-full rounded-3xl text-left"
      >
        <div className="flip-inner" data-flipped={flipped}>
          <div className={face} aria-hidden="true">
            <span className="text-sm text-muted">Question</span>
            <p className={text}>{front}</p>
          </div>
          <div className={`${face} flip-back`} aria-hidden="true">
            <span className="text-sm text-accent">Answer</span>
            <p className={text}>{back}</p>
          </div>
        </div>
      </button>
    </div>
  );
}
