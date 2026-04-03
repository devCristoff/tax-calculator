import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Prueba de sistema — La función pública reproduce la escala anual 2022 (exención y tramos progresivos)
 * verificada contra valores de la tabla de retenciones oficiales.
 */
describe("Conformidad con escala y tabla DGII 2022 (sistema)", () => {
  it("salario bajo umbral de exención anual no genera retención", () => {
    const r = calculateDgiiMonthlyRetention(34_685);
    expect(r.annualSalary).toBe(416_220);
    expect(r.annualTax).toBe(0);
  });

  it("muestra representativa alineada con tabla oficial para tramo 15%", () => {
    const r = calculateDgiiMonthlyRetention(47_000);
    expect(r.monthlyRetention).toBe(1847.25);
  });
});
