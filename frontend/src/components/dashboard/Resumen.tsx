export default function Resumen() {
  return (
    <section
      id="resumen"
      className="scroll-mt-14 py-20 mx-auto flex max-w-7xl  justify-between px-6 flex-col"
    >
      <h1 className="font-bol text-fg text-3xl mb-2">Resumen</h1>
      <div className="card ">
        <div className="dinero flex flex-row items-center justify-around p-4">
          <div className="cobros  p-2 w-60">
            <p className="text-fg-muted text-sm mb-2">Cobros de noviembre</p>
            <span className="font-bold text-3xl">89,86 €</span>
          </div>
          <div className="linea flex h-18 w-px bg-fg-muted mx-2"></div>
          <div className="cobrado p-2 w-60">
            <p className="text-fg-muted text-sm mb-2">Ya cobrado</p>
            <span className="font-bold text-3xl">14,98 €</span>
          </div>
          <div className="linea flex h-18 w-px bg-fg-muted mx-2"></div>
          <div className="pendiente p-2 w-60">
            <p className="text-fg-muted text-sm mb-2">Pendiente</p>
            <span className="font-bold text-3xl text-green-600">74, 88 €</span>
          </div>
          <div className="linea flex h-18 w-px bg-fg-muted mx-2"></div>
          <div className="anual p-2 w-60">
            <p className="text-fg-muted text-sm mb-2">Gasto anual</p>
            <span className="font-bold text-3xl ">541,42 €</span>
          </div>
        </div>
      </div>
    </section>
  );
}
