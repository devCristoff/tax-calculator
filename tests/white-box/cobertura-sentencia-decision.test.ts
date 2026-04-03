import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Caja blanca — Cobertura de sentencia y decisión sobre `tax-calculator.ts`:
 * cada prueba fuerza una rama distinta de `calculateAnnualTax` y la validación inicial.
 *
 * Ejecutar con: npx vitest run --coverage
 */
describe("Cobertura de sentencia y decisión (caja blanca)", () => {
  it("decisión: !isFinite(monthly) → lanza (rama throw)", () => {
    expect(() => calculateDgiiMonthlyRetention(Number.POSITIVE_INFINITY)).toThrow();
  });

  it("decisión: monthly < 0 → lanza", () => {
    expect(() => calculateDgiiMonthlyRetention(-0.01)).toThrow();
  });

  it("decisión: annualSalary <= exemptMax → retorno exento (sentencias de exención)", () => {
    const r = calculateDgiiMonthlyRetention(34_685);
    expect(r.annualTax).toBe(0);
  });

  it("decisión: exemptMax < annual <= firstMax → tramo 15%", () => {
    const r = calculateDgiiMonthlyRetention(34_700);
    expect(r.bracketLabel).toContain("15%");
  });

  it("decisión: firstMax < annual <= secondMax → tramo 20%", () => {
    const r = calculateDgiiMonthlyRetention(52_028);
    expect(r.bracketLabel).toContain("20%");
  });

  it("decisión: annual > secondMax → tramo 25%", () => {
    const r = calculateDgiiMonthlyRetention(72_261);
    expect(r.bracketLabel).toContain("25%");
  });

  it("sentencia: Math.max(annualTax,0) y redondeo a dos decimales en salida", () => {
    const r = calculateDgiiMonthlyRetention(0);
    expect(r.monthlySalary).toBe(0);
    expect(r.annualTax).toBe(0);
    expect(r.monthlyRetention).toBe(0);
  });
});
