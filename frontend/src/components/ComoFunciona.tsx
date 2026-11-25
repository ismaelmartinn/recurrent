const pasos = [
  {
    imagen: "/paso-1-anadir.svg",
    alt: "Formulario para añadir una suscripción",
    titulo: "Añade tus suscripciones",
    texto:
      "Nombre, precio y cada cuánto se cobra. Mensual o anual, lo calcula todo igual.",
  },
  {
    imagen: "/paso-2-aviso.svg",
    alt: "Aviso de renovación de una suscripción",
    titulo: "Recibe un aviso antes de cada cobro",
    texto:
      "Te enteras días antes de que se renueve, a tiempo de decidir si sigues o cancelas.",
  },
  {
    imagen: "/paso-3-gasto.svg",
    alt: "Gasto anual por servicio",
    titulo: "Mira cuánto gastas de verdad",
    texto: "El total al mes y al año, y qué servicio se lleva la mayor parte.",
  },
];

export default function ComoFunciona() {
  return (
    <section id="funciona" className="py-20 scroll-mt-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-lg text-4xl font-bold tracking-tight">
            Lo apuntas una vez. Del resto se encarga Recurrent.
          </h2>
          <p className="max-w-sm text-lg text-fg-muted">
            Sin conectar tu banco ni dar datos de pago. Solo lo que tú decides
            añadir.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {pasos.map((paso) => (
            <article key={paso.titulo}>
              <img src={paso.imagen} alt={paso.alt} className="mb-6 w-full" />
              <h3 className="text-xl font-bold">{paso.titulo}</h3>
              <p className="mt-2 text-lg text-fg-muted">{paso.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
