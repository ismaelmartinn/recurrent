import { ArrowUpRight } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero py-24">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="info flex flex-col justify-center">
          <h1 className="text-5xl font-bold text-balance">
            Controla todas tus suscripciones en un solo sitio.
          </h1>
          <p className="text-lg  text-fg-muted mt-4">
            Apunta tus suscripciones una vez y Recurrent te avisa antes de cada
            cobro. Ve cuánto gastas al mes y al año, y detecta lo que pagas y ya
            no usas.
          </p>
          <div className="hero__cta flex flex-row gap-6 mt-8">
            <button className="btn btn--brand text-sm">
              Empieza gratis
              <ArrowUpRight className="ml-2" size={16} />
            </button>
            <a className="btn btn--outline" href="/#funciona">
              Ver cómo funciona
            </a>
          </div>
        </section>
        <img
          src="/recurrent-hero-card.svg"
          alt="Resumen de gasto mensual en Recurrent"
          className="w-full max-w-lg justify-self-end"
        />
      </div>
    </section>
  );
}
