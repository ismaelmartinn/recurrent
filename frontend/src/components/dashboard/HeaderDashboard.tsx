import { Link } from "react-router";
import { useRef } from "react";
import { Plus, X } from "lucide-react";
export default function HeaderDashboard() {
  const createSubscriptionRef = useRef<HTMLDivElement>(null);

  function handleAddSubscription(e: any) {
    e.preventDefault();
  }
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <nav className="flex flex-row gap-10">
            <div className="header__brand">
              <Link to="/">
                <img
                  src="/logo-horizontal.svg"
                  alt="Recurrent Logo"
                  className="h-8"
                />
              </Link>
            </div>
            <ul className="flex flex-row gap-8">
              <li className="text-fg-muted hover:text-fg duration-500 transition-all ease-in-out hover:font-semibold">
                <Link to="/">Resumen</Link>
              </li>
              <li className="text-fg-muted hover:text-fg duration-500 transition-all ease-in-out hover:font-semibold">
                <a href="/#funciona">Suscripciones</a>
              </li>
              <li className="text-fg-muted hover:text-fg duration-500 transition-all ease-in-out hover:font-semibold">
                <a href="/#caracteristicas">Estadísticas</a>
              </li>
            </ul>
          </nav>
          <div className="btn_actions">
            <button
              popoverTarget="modal-new-subscription"
              className="btn btn--brand"
            >
              <Plus />
              Añadir suscripción
            </button>
          </div>
        </div>
      </header>
      <div
        className="popup-suscripcion mx-auto p-4 my-auto backdrop:bg-black/45 rounded-lg w-140"
        id="modal-new-subscription"
        ref={createSubscriptionRef}
        popover="auto"
      >
        <header className="flex justify-between">
          <h3 className="font-bold text-xl text-fg">Añadir suscripción</h3>
          <button
            type="button"
            className="cursor-pointer hover:text-fg duration-500 ease-in-out"
            popoverTarget="modal-new-subscription"
            popoverTargetAction="hide"
          >
            <X className="text-fg-muted" />
          </button>
        </header>

        <p className="text-fg-muted">
          Apúntala una vez y Recurrent hace las cuentas.
        </p>
        <form
          onSubmit={handleAddSubscription}
          className="mt-4 flex flex-col gap-6"
        >
          <fieldset className="flex flex-col gap-1">
            <label htmlFor="servicio">Servicio</label>
            <input
              className="input"
              type="text"
              name="servicio"
              id="servicio"
              required
              placeholder="Netflix"
            />
          </fieldset>
          <fieldset className="flex flex-row gap-4">
            <div className="precio flex flex-col gap-1 w-80">
              <label htmlFor="precio">Servicio</label>
              <input
                className="input"
                type="number"
                name="precio"
                id="precio"
                required
                placeholder="13,99"
              />
            </div>
            <fieldset className="tipo-cobro ">
              <legend>Se cobra</legend>
              <div className="flex gap-1 p-1 rounded-lg bg-zinc-300 w-40">
                <label className="flex-1 text-center rounded-md has-checked:bg-white has-checked:shadow-sm has-checked:font-semibold py-1.5 cursor-pointer">
                  Mensual
                  <input
                    type="radio"
                    name="tipo"
                    value="mensual"
                    className="sr-only"
                    defaultChecked
                  />
                </label>
                <label className="flex-1 text-center rounded-md has-checked:bg-white has-checked:shadow-sm has-checked:font-semibold py-1.5 cursor-pointer">
                  Anual
                  <input
                    type="radio"
                    name="tipo"
                    value="anual"
                    className="sr-only "
                  />
                </label>
              </div>
            </fieldset>
          </fieldset>

          <fieldset className="categoria">
            <legend>Categoría</legend>
            <div className="flex gap-1 p-1 rounded-lg bg-zinc-300 w-40">
              <label className="flex-1 text-center rounded-md has-checked:bg-white has-checked:shadow-sm has-checked:font-semibold py-1.5 cursor-pointer">
                Mensual
                <input
                  type="radio"
                  name="categoria"
                  value="Straming"
                  className="sr-only"
                  defaultChecked
                />
              </label>
              <label className="flex-1 text-center rounded-md has-checked:bg-white has-checked:shadow-sm has-checked:font-semibold py-1.5 cursor-pointer">
                Anual
                <input
                  type="radio"
                  name="categoria"
                  value="Musica"
                  className="sr-only "
                />
              </label>
            </div>
          </fieldset>
        </form>
      </div>
    </>
  );
}
