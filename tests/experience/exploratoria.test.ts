import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Basada en la experiencia — Sesión exploratoria (regresión): valores poco habituales que suelen romper redondeos o etiquetas.
 */
describe("Regresión tras exploración ad hoc (basada en la experiencia)", () => {
  it("salario mensual muy alto mantiene etiqueta del tramo máximo", () => {
    const r = calculateDgiiMonthlyRetention(250_000);
    expect(r.bracketLabel).toContain("25%");
    expect(Number.isFinite(r.monthlyRetention)).toBe(true);
  });

  it("centavos en el límite de exención no generan impuesto negativo", () => {
    const r = calculateDgiiMonthlyRetention(34_685);
    expect(r.annualTax).toBeGreaterThanOrEqual(0);
  });
});
