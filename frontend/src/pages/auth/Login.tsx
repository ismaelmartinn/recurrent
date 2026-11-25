import { useUserActions } from "../../store";
import { useNavigate } from "react-router";
import { Link } from "react-router";
export default function Login() {
  let navigate = useNavigate();
  const { setUser } = useUserActions();
  async function handleLogin(event: any) {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    const data = { email: email, password: password };
    try {
      const response = await fetch("http://localhost:3000/auth/login/", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (response.status == 200) {
        setUser(result);
        navigate("/");
      }
    } catch (error) {
      console.error("Error:", error);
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
          <h2 className=" text-3xl mb-2 font-semibold">Inicia sesión</h2>
          <p className="text-fg-muted mb-8">
            ¿Aún no tienes cuenta?{" "}
            <Link to="/auth/register" className="text-fg font-semibold">
              Crea una
            </Link>
          </p>
          <form onSubmit={handleLogin} className="gap-4 flex flex-col">
            <fieldset>
              <label htmlFor="email" className="text-sm text-fg">
                Email
              </label>
              <input className="input" type="email" name="email" id="email" />
            </fieldset>
            <fieldset>
              <label htmlFor="password" className="text-sm text-fg">
                Password
              </label>
              <input
                className="input"
                type="password"
                name="password"
                id="password"
              />
            </fieldset>
            <button type="submit" className="btn btn--brand">
              Iniciar sesión
            </button>
            <div className="separador flex flex-row items-center gap-2 text-fg-muted">
              <div className="linea w-full h-px bg-black/30"></div>
              <p>o</p>
              <div className="linea w-full h-px bg-black/30"></div>
            </div>
            <button type="submit" className="btn btn--outline">
              Entrar con la cuenta demo
            </button>
            <p className="note text-fg-muted text-center text-sm">
              La cuenta demo es pública y se reinicia cada dia.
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
