import { lazy } from "react";
import { scientists } from "@/data/scientists";
import { useVisualEffects } from "@/useVisualEffects";

const InteractiveUniverse = lazy(() => import("./InteractiveUniverse"));

export default function Universe() {
  const interactive = useVisualEffects();
  if (interactive) return <InteractiveUniverse />;
  return (
    <main className="min-h-screen bg-black text-white p-6">
      <a className="text-sky-300 underline" href="/">Voltar ao início</a>
      <h1 className="my-6 text-3xl font-bold">Mapa do Universo</h1>
      <p>Explore as cientistas sem animações.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {scientists.map(person => (
          <li key={person.slug}>
            <a className="block rounded-xl border border-sky-300/40 p-4 hover:bg-sky-950"
              href={`/cientistas/${person.slug}`}>
              <strong>{person.name}</strong>
              <span className="block text-sky-200">{person.field}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
