import { ArrowUpRight } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero mx-auto max-w-380  px-20 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
      <section className="info flex flex-col justify-center">
        <h1 className="text-5xl font-bold ">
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
          <button className="btn btn--outline">Ver cómo funciona</button>
        </div>
      </section>
      <section className="preview">
        <img
          src="/recurrent-hero-card.svg"
          alt="Preview"
          className="mx-auto mt-8"
        />
      </section>
    </section>
  );
}
