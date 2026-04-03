import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Caja negra — Análisis de valores frontera: límites entre exención, 15%, 20% y 25%
 * usando salarios mensuos enteros que evitan errores de punto flotante en annual = monthly*12.
 */
describe("Análisis de valores frontera (caja negra)", () => {
  it("frontera superior exención: 34,685 x 12 = 416,220 (impuesto anual 0)", () => {
    const result = calculateDgiiMonthlyRetention(34_685);
    expect(result.annualSalary).toBe(416_220);
    expect(result.annualTax).toBe(0);
    expect(result.monthlyRetention).toBe(0);
  });

  it("justo por encima de exención: 34,686 x 12 entra al 15%", () => {
    const result = calculateDgiiMonthlyRetention(34_686);
    expect(result.annualSalary).toBe(416_232);
    expect(result.annualTax).toBe(1.8);
    expect(result.monthlyRetention).toBe(0.15);
  });

  it("coincide con tabla DGII: 34,700 mensual → retención 2.25", () => {
    const result = calculateDgiiMonthlyRetention(34_700);
    expect(result.monthlyRetention).toBe(2.25);
  });

  it("frontera interna 15% / 20%: 52,027 (anual 624,324) permanece en 15%", () => {
    const result = calculateDgiiMonthlyRetention(52_027);
    expect(result.annualSalary).toBe(624_324);
    expect(result.bracketLabel).toContain("15%");
  });

  it("frontera interna 15% / 20%: 52,028 (anual 624,336) pasa al 20%", () => {
    const result = calculateDgiiMonthlyRetention(52_028);
    expect(result.bracketLabel).toContain("20%");
    expect(result.monthlyRetention).toBe(2601.45);
  });

  it("frontera interna 20% / 25%: 72,260 (anual 867,120) permanece en 20%", () => {
    const result = calculateDgiiMonthlyRetention(72_260);
    expect(result.bracketLabel).toContain("20%");
  });

  it("frontera interna 20% / 25%: 72,261 (anual 867,132) pasa al 25%", () => {
    const result = calculateDgiiMonthlyRetention(72_261);
    expect(result.bracketLabel).toContain("25%");
    expect(result.monthlyRetention).toBe(6648.19);
  });

  it("frontera inferior válida: salario mensual 0", () => {
    const result = calculateDgiiMonthlyRetention(0);
    expect(result.monthlyRetention).toBe(0);
    expect(result.annualTax).toBe(0);
  });
});
