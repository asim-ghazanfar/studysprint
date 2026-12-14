import { Suspense } from "react";
import { page } from "../../../ui";
import { StudyLoader } from "./study-loader";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className={page}>
      <Suspense fallback={<p className="text-muted">Loading cards…</p>}>
        {params.then(({ id }) => (
          <StudyLoader id={id} />
        ))}
      </Suspense>
    </main>
  );
}
