import { ArrowUpRight } from "lucide-react";
export default function ComoFunciona() {
  return (
    <section
      className="funcionamiento mx-auto max-w-380  px-20 py-20 flex flex-col gap-8 mt-20"
      id="como-funciona"
    >
      <section className="info flex flex-row justify-between items-center gap-8">
        <h2 className="text-4xl font-bold w-130">
          Lo apuntas una vez. Del resto se encarga Recurrent.
        </h2>
        <p className="text-lg  text-fg-muted mt-4 w-90">
          Sin conectar tu banco ni dar datos de pago. Solo lo que tu decides
          añadir.
        </p>
      </section>
      <section className="steps-preview ">
        <div className="steps-numbers"></div>
        <div className="steps grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <article className="step step1 flex flex-col justify-center">
            <img
              src="/paso-1-anadir.svg"
              alt="Añadir suscripción"
              className="mx-auto mb-6"
            />
            <h3 className="text-xl font-bold">Añade tus suscripciones</h3>
            <p className="text-lg  text-fg-muted mt-2">
              Nombre, precio y cada cuánto se cobra. Mensual o anual, lo calcula
              todo igual.
            </p>
          </article>
          <article className="step step2 flex flex-col justify-center">
            <img
              src="/paso-2-aviso.svg"
              alt="Avisos suscripción"
              className="mx-auto mb-6"
            />
            <h3 className="text-xl font-bold">
              Recibe un aviso antes de cada cobro
            </h3>
            <p className="text-lg  text-fg-muted mt-2">
              Te enteras días antes de que se renueve, a tiempo de decidir si
              sigues o cancelas.
            </p>
          </article>
          <article className="step step3 flex flex-col justify-center">
            <img
              src="/paso-3-gasto.svg"
              alt="Controlar gasto"
              className="mx-auto mb-6"
            />
            <h3 className="text-xl font-bold">Mira cuánto gastas de verdad</h3>
            <p className="text-lg  text-fg-muted mt-2">
              El total al mes y al año, y qué servicio se lleva la mayor parte.
            </p>
          </article>
        </div>
      </section>
    </section>
  );
}
