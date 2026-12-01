import { Link } from "react-router";
import { useRef } from "react";
export default function HeaderDashboard() {
  const createSubscriptionRef = useRef<HTMLDivElement>(null);
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <nav className="flex flex-row gap-10">
            <div className="header__brand">
              <img
                src="/logo-horizontal.svg"
                alt="Recurrent Logo"
                className="h-8"
              />
            </div>
            <ul className="flex flex-row gap-8">
              <li className="text-fg-muted hover:text-fg duration-500 transition-all ease-in-out hover:font-semibold">
                <Link to="/">resumen</Link>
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
            <button popoverTarget="modal-new-subscription">
              Añadir suscripción
            </button>
          </div>
        </div>
      </header>
      <div
        className="popup-suscripcion"
        id="modal-new-subscription"
        ref={createSubscriptionRef}
        popover="auto"
      ></div>
    </>
  );
}
