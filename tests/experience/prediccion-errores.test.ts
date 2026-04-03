import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Basada en la experiencia — Predicción de errores: fallos típicos por datos extremos o mal formados.
 */
describe("Predicción de errores (basada en la experiencia)", () => {
  it("predicción: NaN del usuario provoca error explícito", () => {
    expect(() => calculateDgiiMonthlyRetention(Number.NaN)).toThrow(/numero mayor o igual a cero/i);
  });

  it("predicción: Infinity no debe producir resultados silenciosos", () => {
    expect(() => calculateDgiiMonthlyRetention(Number.NEGATIVE_INFINITY)).toThrow();
  });

  it("predicción: salario con muchos decimales debe redondearse de forma estable", () => {
    const r = calculateDgiiMonthlyRetention(37_300.126);
    expect(r.monthlySalary).toBe(37_300.13);
    expect(r.monthlyRetention).toBe(392.27);
  });
});
