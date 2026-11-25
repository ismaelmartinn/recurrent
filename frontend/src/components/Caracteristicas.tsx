// src/components/Caracteristicas.tsx
export default function Caracteristicas() {
  return (
    <section id="caracteristicas" className="scroll-mt-14 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-4xl font-bold tracking-tight">
          Características (prueba)
        </h2>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <article
              key={n}
              className="flex h-48 items-center justify-center rounded-xl border border-border bg-white text-fg-muted"
            >
              Característica {n}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
