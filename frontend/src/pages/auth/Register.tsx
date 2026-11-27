import { useUserActions } from "../../store";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { useState } from "react";
import { CircleExclamationPoint } from "lucide-react";
export default function REgister() {
  const [error, setError] = useState("");
  let navigate = useNavigate();
  const { setUser } = useUserActions();
  async function handleLogin(event: any) {
    event.preventDefault();
    const name = event.target.name.value;
    const username = event.target.username.value;
    const email = event.target.email.value;
    const password = event.target.password.value;
    const data = {
      username: username,
      name: name,
      email: email,
      password: password,
    };
    try {
      const response = await fetch("http://localhost:3000/auth/register/", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) {
        switch (response.status) {
          case 400:
            setError(result.error);

            break;
          case 401:
            setError("Email o contraseña incorrectos.");
            break;
          case 429:
            setError("Demasiados intentos. Espera unos minutos.");
            break;
          default:
            setError("Algo ha fallado en el servidor. Inténtalo de nuevo.");
            break;
        }
        return;
      }

      if (response.status == 201) {
        setUser(result);
        navigate("/");
      }
    } catch (error) {
      console.error("Error:", error);
      setError("No se pudo conectar con el servidor.");
    }
  }

  return (
    <section className="grid grid-cols-2 min-h-dvh">
      <article className="form-section flex flex-col bg-surface">
        <header className="header__login p-4">
          <Link to="/">
            <img
              src="/logo-horizontal.svg"
              alt="Recurrent Logo"
              className="h-8"
            />
          </Link>
        </header>
        <div className="form w-120 mx-auto my-auto p-8 h-140">
          <h2 className=" text-3xl mb-2 font-semibold">Crea tu cuenta</h2>
          <p className="text-fg-muted mb-8">
            ¿Ya tienes una?{" "}
            <Link to="/auth/login" className="text-fg font-semibold">
              Inicia sesión
            </Link>
          </p>
          {error && (
            <div
              role="alert"
              className="rounded-lg flex gap-2 bg-danger/10 text-danger py-4 px-4 mb-5"
            >
              <CircleExclamationPoint />
              {error}
            </div>
          )}
          <form onSubmit={handleLogin} className="gap-4 flex flex-col">
            <fieldset>
              <label htmlFor="name" className="text-sm text-fg">
                Nombre (opcional)
              </label>
              <input className="input" type="text" name="name" id="name" />
            </fieldset>
            <fieldset>
              <label htmlFor="username" className="text-sm text-fg">
                Nombre de usuario
              </label>
              <input
                className="input"
                type="text"
                name="username"
                id="username"
                required
              />
            </fieldset>
            <fieldset>
              <label htmlFor="email" className="text-sm text-fg">
                Email
              </label>
              <input
                required
                className="input"
                type="email"
                name="email"
                id="email"
                autoComplete="email"
              />
            </fieldset>
            <fieldset>
              <label htmlFor="password" className="text-sm text-fg">
                Contraseña
              </label>
              <input
                className="input"
                type="password"
                name="password"
                id="password"
                required
              />
            </fieldset>
            <fieldset className="flex flex-row gap-2 items-baseline">
              <input
                type="checkbox"
                name="edad"
                id="edad"
                className="accent-primary size-4"
                required
              />
              <p className="text-fg-muted">
                Tengo 14 años o mas y acepto las{" "}
                <Link to="/" className="text-fg underline">
                  condiciones de uso{" "}
                </Link>{" "}
                y{" "}
                <Link to="/" className="text-fg underline">
                  la política de privacidad
                </Link>
              </p>
            </fieldset>

            <button type="submit" className="btn btn--brand">
              Crear cuenta
            </button>
            <p className="note text-fg-muted text-center text-sm">
              Gratis. Sin datos de pago ni conexión con tu banco.
            </p>
          </form>
        </div>
        <footer className="flex flex-row justify-around py-6">
          <p className="text-fg-muted text-sm">
            Proyecto de portfolio · Úsalo bajo tu responsabilidad
          </p>
          <p className="text-fg-muted text-sm">
            <Link
              to="privacidad"
              className="hover:text-fg duration-500 ease-in-out"
            >
              Privacidad
            </Link>{" "}
            ·{" "}
            <Link
              to="privacidad"
              className="hover:text-fg duration-500 ease-in-out"
            >
              Condiciones
            </Link>
          </p>
        </footer>
      </article>
      <article className="img-section mx-auto my-auto h-140">
        <img
          src="/recurrent-hero-card.svg"
          alt="Resumen de gasto mensual en Recurrent"
          className="w-full max-w-lg justify-self-end"
        />
        <h3>Nada se renueva sin que lo sepas</h3>
        <p>
          Tus suscripciones, sus fechas de cobro y lo que suman al mes y al año,
          eun un solo sitio.
        </p>
      </article>
    </section>
  );
}
