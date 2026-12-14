import { MAX_BOX } from "@/lib/leitner";

export function BoxMeter({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span aria-hidden="true" className="flex gap-1">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`h-2 w-4 rounded-full ${i < box ? "bg-accent" : "bg-accent-tint"}`}
          />
        ))}
      </span>
      Box {box}
    </span>
  );
}
