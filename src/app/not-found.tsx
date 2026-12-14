import Link from "next/link";
import { heading, link, page } from "./ui";

export default function NotFound() {
  return (
    <main className={page}>
      <h1 className={heading}>Not found</h1>
      <p className="text-muted">This deck or page doesn&apos;t exist.</p>
      <Link href="/" className={link}>
        Go to your decks
      </Link>
    </main>
  );
}
