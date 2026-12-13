import { Suspense } from "react";
import { StudyLoader } from "./study-loader";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-10">
      <Suspense fallback={<p className="text-zinc-600">Loading cards...</p>}>
        {params.then(({ id }) => (
          <StudyLoader id={id} />
        ))}
      </Suspense>
    </main>
  );
}
