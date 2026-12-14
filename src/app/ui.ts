export const page = "mx-auto flex w-full max-w-3xl flex-col gap-10 px-5 pb-20 pt-8 sm:px-8";
export const heading = "text-3xl font-bold tracking-tight text-balance sm:text-4xl";
export const subheading = "text-lg font-bold";
export const panel = "rounded-2xl border border-line bg-card shadow-(--shadow-soft)";
export const input =
  "w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink placeholder:text-muted/80 focus:border-accent";
const button =
  "inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 font-bold transition-colors disabled:opacity-50";
export const buttonPrimary = `${button} bg-accent text-white hover:bg-accent-dark`;
export const buttonSoft = `${button} bg-blush text-clay-dark hover:bg-blush-dark`;
export const buttonGhost = `${button} text-ink hover:bg-accent-tint`;
export const link = "text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent";
export const errorText = "text-sm font-bold text-rule";
export const emptyState =
  "rounded-2xl border border-dashed border-line px-6 py-10 text-center text-muted";

export function cardCount(n: number): string {
  return n === 1 ? "1 card" : `${n} cards`;
}
