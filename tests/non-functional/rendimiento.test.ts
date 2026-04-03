import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Prueba no funcional — Rendimiento: el cálculo puro debe completarse en tiempo acotado (sin E/S).
 */
describe("Rendimiento del cálculo (no funcional)", () => {
  it("1000 cálculos consecutivos terminan por debajo de un umbral razonable", () => {
    const inicio = performance.now();
    for (let i = 0; i < 1000; i += 1) {
      calculateDgiiMonthlyRetention(35_000 + (i % 500));
    }
    const fin = performance.now();
    expect(fin - inicio).toBeLessThan(250);
  });
});
