import { MAX_BOX } from "@/lib/leitner";

export function BoxMeter({ box }: { box: number }) {
  const label = `Box ${box} of ${MAX_BOX}`;
  return (
    // Dots only on screen; the hover title and hidden text give the exact box.
    <span title={label} className="inline-flex items-center">
      <span aria-hidden="true" className="flex gap-1">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`h-2 w-4 rounded-full ${i < box ? "bg-accent" : "bg-accent-tint"}`}
          />
        ))}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
