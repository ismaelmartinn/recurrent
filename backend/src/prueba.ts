import { fechaDeCobro } from "./lib/fecha.js";

console.log(fechaDeCobro(new Date("2026-01-31"), "mensual", 2026, 2));
// Mensual del 31 ene 2026, pidiendo diciembre 2025 → null (aún no había empezado)
console.log(fechaDeCobro(new Date("2026-01-31"), "mensual", 2025, 12));

// Anual del 18 nov 2025, pidiendo noviembre 2026 → 2026-11-18
console.log(fechaDeCobro(new Date("2025-11-18"), "anual", 2026, 11));

// Anual del 18 nov 2025, pidiendo diciembre 2026 → null
console.log(fechaDeCobro(new Date("2025-11-18"), "anual", 2026, 12));
