import { boxCounts } from "@/lib/leitner";
import { cardCount } from "../../ui";

// Deeper sage for higher boxes, so progress reads at a glance.
const filled = [
  "bg-accent-tint text-ink",
  "bg-[#cfe0d8] text-ink",
  "bg-[#a9c7ba] text-ink",
  "bg-[#4f7b6c] text-white",
  "bg-accent text-white",
];

export function BoxSummary({ cards }: { cards: { box: number }[] }) {
  const counts = boxCounts(cards);
  return (
    <ul aria-label="Cards in each box" className="grid grid-cols-5 gap-2 sm:gap-3">
      {counts.map((count, i) => (
        <li
          key={i}
          aria-label={`Box ${i + 1}: ${cardCount(count)}`}
          className={`flex flex-col items-center gap-0.5 rounded-xl px-1 py-3 ${
            count > 0 ? filled[i] : "border border-dashed border-line text-muted"
          }`}
        >
          <span aria-hidden="true" className="text-2xl font-bold leading-none">
            {count}
          </span>
          <span aria-hidden="true" className="text-xs">
            Box {i + 1}
          </span>
        </li>
      ))}
    </ul>
  );
}
