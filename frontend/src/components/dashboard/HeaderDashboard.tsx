import { Link } from "react-router";
import { useRef } from "react";
import { Plus, X, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import { es } from "react-day-picker/locale";
import "react-day-picker/style.css";

export default function HeaderDashboard() {
  const createSubscriptionRef = useRef<HTMLDivElement>(null);
  const calendarioRef = useRef<HTMLDivElement>(null);

  async function handleAddSubscription(e: any) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);

    const body = {
      name: datos.get("servicio"),
      precio: Number(datos.get("precio")),
      tipo: datos.get("tipo"),
      categoria: datos.get("categoria"),
      fechaInicio: datos.get("fechaInicio"),
      descripcion: datos.get("descripcion"),
    };
    const res = await fetch("http://localhost:3000/api/subscriptions", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      createSubscriptionRef.current?.hidePopover();
    }
    return res.json();
  }
  async function getCategorias() {
    const res = await fetch(
      "http://localhost:3000/api/subscriptions/categorias",
      {
        credentials: "include",
      },
    );
    const categorias = await res.json();
    return categorias;
  }
  const [precio, setPrecio] = useState<string>("");
  const [tipo, setTipo] = useState<"mensual" | "anual">("mensual");

  const [categorias, setCategorias] = useState<string[]>([]);

  const [fecha, setFecha] = useState<Date>(new Date());
  const fechaTexto = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;
  useEffect(() => {
    getCategorias().then(setCategorias);
  }, []);

  const precioNumero = Number(precio);
  const alMes = tipo === "mensual" ? precioNumero : precioNumero / 12;
  const alAno = tipo === "mensual" ? precioNumero * 12 : precioNumero;

  const euros = (n: number) =>
    n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });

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
              <label htmlFor="precio">Precio</label>
              <input
                className="input"
                type="number"
                name="precio"
                id="precio"
                required
                placeholder="13,99"
                onChange={(e) => setPrecio(e.target.value)}
                step="0.01"
                min="0.01"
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
                    onChange={(e) =>
                      setTipo(e.target.value as "mensual" | "anual")
                    }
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
                    onChange={(e) =>
                      setTipo(e.target.value as "mensual" | "anual")
                    }
                  />
                </label>
              </div>
            </fieldset>
          </fieldset>

          <fieldset className="categoria">
            <label htmlFor="categoria">Categoría</label>
            <select name="categoria" id="categoria" className="input">
              <option value="null" disabled>
                -- Selecciona una categoría --
              </option>
              {categorias.map((categoria) => {
                return (
                  <option
                    key={categoria}
                    className="text-sm text-center border rounded-full has-checked:shadow-sm has-checked:font-semibold has-checked:bg-black has-checked:text-inverse-fg py-1  px-3 cursor-pointer"
                    value={categoria}
                  >
                    {categoria}
                  </option>
                );
              })}
            </select>
          </fieldset>
          <div className="relative flex flex-col gap-1">
            <label htmlFor="fecha">Fecha del primer cobro</label>

            <button
              type="button"
              popoverTarget="calendario-fecha"
              id="fecha"
              className="input flex items-center justify-between [anchor-name:--fecha]"
            >
              {fecha.toLocaleDateString("es-ES")}
              <Calendar className="size-4 text-fg-muted" />
            </button>

            {/* Lo que se envía con el formulario */}
            <input type="hidden" name="fechaInicio" value={fechaTexto} />

            <div
              id="calendario-fecha"
              popover="auto"
              ref={calendarioRef}
              className="m-0 mt-2 inset-auto rounded-lg border border-border bg-bg p-3 shadow-lg [position-anchor:--fecha] [position-area:bottom_span-right] [position-try-fallbacks:flip-block]"
            >
              <DayPicker
                mode="single"
                required
                locale={es}
                selected={fecha}
                defaultMonth={fecha}
                onSelect={(dia) => {
                  setFecha(dia);
                  calendarioRef.current?.hidePopover();
                }}
              />
            </div>

            <p className="text-sm text-fg-muted">
              Con ella calculamos cuándo se renueva. Si no la sabes, deja la de
              hoy.
            </p>
          </div>
          <fieldset className="descripcion">
            <label htmlFor="descripcion">Descripción (opcional)</label>
            <textarea
              name="descripcion"
              id="descripcion"
              className="input h-30"
              placeholder="Plan familia, cuenta compartida..."
            ></textarea>
          </fieldset>
          {precioNumero > 0 && (
            <p className="text-sm text-fg-muted">
              Te cuesta{" "}
              <strong className="text-fg">{euros(alMes)} al mes</strong> ·{" "}
              {euros(alAno)} al año
            </p>
          )}
          <div className="cta flex flex-row gap-2 justify-end">
            <button
              type="button"
              className="cursor-pointer hover:text-fg duration-500 ease-in-out btn btn--outline"
              popoverTarget="modal-new-subscription"
              popoverTargetAction="hide"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="cursor-pointer hover:text-fg duration-500 ease-in-out btn btn--brand"
            >
              Añadir suscripción
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
