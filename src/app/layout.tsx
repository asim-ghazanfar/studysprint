import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Literata } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const ui = Atkinson_Hyperlegible_Next({
  variable: "--font-ui",
  subsets: ["latin"],
  // Next has no metric overrides for this family; fall back to the system UI font.
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});
const literata = Literata({ variable: "--font-literata", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${ui.variable} ${literata.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <header className="mx-auto w-full max-w-3xl px-5 pt-6 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-3 text-lg font-bold tracking-tight text-ink">
            {/* Mark: two stacked cards */}
            <span aria-hidden="true" className="relative block h-6 w-8">
              <span className="absolute inset-0 translate-x-1.5 -translate-y-0.5 rotate-12 rounded-md bg-accent/35" />
              <span className="absolute inset-0 rounded-md bg-accent" />
            </span>
            StudySprint
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
