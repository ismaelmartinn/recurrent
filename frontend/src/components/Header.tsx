import { Link } from "react-router";
import { useUserActions, useUser, useUserLoading } from "../store";
import { useNavigate } from "react-router";
import { LayoutGrid, RotateCcw, Settings, LogOut } from "lucide-react";
import { useRef } from "react";

export default function Header() {
  const { logout } = useUserActions();
  let navigate = useNavigate();
  const loading = useUserLoading();
  const user = useUser();
  const menuRef = useRef<HTMLDivElement>(null);

  if (loading) return null;
  // if (!user) return navigate("/auth/login"); añadir a la ruta dashboard
  async function handleLogout() {
    menuRef.current?.hidePopover();
    await logout();
    navigate("/");
  }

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
                <Link to="/">Inicio</Link>
              </li>
              <li className="text-fg-muted hover:text-fg duration-500 transition-all ease-in-out hover:font-semibold">
                <a href="/#funciona">Cómo funciona</a>
              </li>
              <li className="text-fg-muted hover:text-fg duration-500 transition-all ease-in-out hover:font-semibold">
                <a href="/#caracteristicas">Características</a>
              </li>
            </ul>
          </nav>
          <div className="header__acount flex gap-4  items-center">
            <a
              href="https://github.com/ismaelmartinn/recurrent"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver el código en GitHub"
              className="text-neutral-500 hover:text-neutral-900 duration-500 transition-all ease-in-out"
            >
              <svg
                viewBox="0 0 16 16"
                className="size-5"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.840 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.950 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z"
                />
              </svg>
            </a>
            {!user && (
              <div className="flex gap-4">
                <Link to="/auth/login" className="btn btn--outline">
                  Iniciar sesión
                </Link>
                <Link to="/auth/register" className="btn btn--brand">
                  Crear cuenta
                </Link>
              </div>
            )}
            {user && (
              <div className="flex gap-4">
                <Link to="/dashboard" className="btn btn--brand">
                  Mi panel
                </Link>
                <button
                  className="btn btn--outline flex max-w-45"
                  popoverTarget="menu-cuenta"
                >
                  <div className="user_img bg-black w-6 h-6 rounded-full"></div>
                  <span className="min-w-0 truncate">{user.username}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* popup de cuenta */}
      <div
        id="menu-cuenta"
        ref={menuRef}
        popover="auto"
        className="card fixed left-auto bottom-auto p-4  m-0 top-14 right-36"
      >
        <div className="user_info flex flex-row items-center justify-center gap-4">
          <div className="user_info_email bg-black w-9 h-9 rounded-full"></div>
          <div className="user_name">
            <p className="font-semibold">{user?.username}</p>
            <span className="text-fg-muted text-sm">{user?.email}</span>
          </div>
        </div>
        <div className="h-px w-full bg-black/30 my-2"></div>
        <Link
          to="/dashboard"
          className="flex flex-row gap-2 hover:text-fg p-2 text-fg-muted duration-500 ease-in-out"
        >
          <LayoutGrid className="size-6" />
          Mi panel
        </Link>
        <Link
          to="/dashboard"
          className="flex flex-row gap-2 hover:text-fg p-2 text-fg-muted duration-500 ease-in-out  justify-between"
        >
          <div className="link_text flex flex-row gap-2">
            <RotateCcw className="size-6" />
            Mis suscripciones
          </div>
          <div className="badge badge--neutral">{user?.numSuscripciones}</div>
        </Link>
        {!user?.isDemo && (
          <Link
            to="/dashboard"
            className="flex flex-row gap-2 hover:text-fg p-2 text-fg-muted duration-500 ease-in-out"
          >
            <Settings className="size-6" />
            Ajustes de la cuenta
          </Link>
        )}

        <div className="h-px w-full bg-black/30 my-2"></div>
        <button
          onClick={handleLogout}
          className="flex flex-row gap-2 hover:text-red-600 p-2 text-danger duration-500 ease-in-out cursor-pointer"
        >
          <LogOut className="size-6" />
          Cerrar sesión
        </button>
      </div>
    </>
  );
}
