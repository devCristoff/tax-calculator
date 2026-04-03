import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Prueba de aceptación — Criterio de negocio acordado con el documento DGII:
 * la retención mensual debe coincidir con la tabla oficial para escenarios típicos de nómina.
 */
describe("Criterio de aceptación: tabla oficial DGII 2022", () => {
  it("AC-01 El empleado con salario 37,300 RD$ debe tener retención 392.25 RD$", () => {
    const r = calculateDgiiMonthlyRetention(37_300);
    expect(r.monthlyRetention).toBe(392.25);
  });

  it("AC-02 El empleado exento no debe registrar impuesto anual", () => {
    const r = calculateDgiiMonthlyRetention(34_685);
    expect(r.bracketLabel).toBe("Exento");
    expect(r.annualTax).toBe(0);
  });
});
