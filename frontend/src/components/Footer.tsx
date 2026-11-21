import { Link } from "react-router";

const enlacesProducto = [
  { texto: "Características", href: "/#caracteristicas" },
  { texto: "Cómo funciona", href: "/#funciona" },
];

const enlacesLegal = [{ texto: "Privacidad", href: "/privacidad" }];

const claseEnlace = "text-fg-muted transition-colors hover:text-fg";

export default function Footer() {
  return (
    <footer className="border-t border-border py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <img src="/logo-horizontal.svg" alt="Recurrent" className="w-36" />
          <p className="max-w-xs text-pretty text-fg-muted">
            Controla todas tus suscripciones en un solo sitio. Un proyecto de
            portfolio de{" "}
            <a
              href="https://ismartin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-fg"
            >
              Ismael Martín
            </a>
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Producto</h3>
          <ul className="flex flex-col gap-3">
            {enlacesProducto.map((enlace) => (
              <li key={enlace.texto}>
                <a href={enlace.href} className={claseEnlace}>
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Legal</h3>
          <ul className="flex flex-col gap-3">
            {enlacesLegal.map((enlace) => (
              <li key={enlace.texto}>
                <Link to={enlace.href} className={claseEnlace}>
                  {enlace.texto}
                </Link>
              </li>
            ))}
            <li>
              <a href="mailto:recurrent@ismartin.com" className={claseEnlace}>
                recurrent@ismartin.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
