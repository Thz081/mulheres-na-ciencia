import { Link } from "wouter";

export default function NotFound({ profile = false }: { profile?: boolean }) {
  return (
    <main className="min-h-screen grid place-items-center bg-black px-6 text-center text-white">
      <div className="max-w-lg">
        <p className="font-mono text-sky-300">404</p>
        <h1 className="mt-4 font-display font-bold text-3xl">
          {profile ? "Cientista não encontrada" : "Página não encontrada"}
        </h1>
        <p className="mt-4 text-white/75">
          Confira o endereço ou escolha um dos caminhos abaixo.
        </p>
        <nav aria-label="Continuar explorando" className="mt-8 flex flex-wrap justify-center gap-4">
          <Link className="cosmos-btn text-sm" href="/cientistas">Ver todas as cientistas</Link>
          <Link className="p-3 underline text-sky-200" href="/">Voltar ao início</Link>
        </nav>
      </div>
    </main>
  );
}
