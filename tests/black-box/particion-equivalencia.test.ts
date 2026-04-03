import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Caja negra — Partición de equivalencia: una clase representativa por tramo impositivo
 * y una para entradas rechazadas.
 */
describe("Partición de equivalencia (caja negra)", () => {
  it("clase exenta: salario anual hasta RD$416,220.00", () => {
    const result = calculateDgiiMonthlyRetention(30_000);
    expect(result.annualTax).toBe(0);
    expect(result.monthlyRetention).toBe(0);
    expect(result.bracketLabel).toBe("Exento");
  });

  it("clase tramo 15%: excedente sobre RD$416,220.01", () => {
    const result = calculateDgiiMonthlyRetention(37_300);
    expect(result.monthlyRetention).toBe(392.25);
    expect(result.bracketLabel).toContain("15%");
  });

  it("clase tramo 20%: fijo RD$31,216.00 mas 20% sobre excedente de RD$624,329.01", () => {
    const result = calculateDgiiMonthlyRetention(60_000);
    expect(result.bracketLabel).toContain("20%");
    expect(result.annualTax).toBeGreaterThan(31_216);
  });

  it("clase tramo 25%: fijo RD$79,776.00 mas 25% sobre excedente de RD$867,123.01", () => {
    const result = calculateDgiiMonthlyRetention(100_000);
    expect(result.bracketLabel).toContain("25%");
    expect(result.annualTax).toBeGreaterThan(79_776);
  });

  it("clase invalida: entrada no finita o negativa (error)", () => {
    expect(() => calculateDgiiMonthlyRetention(-1)).toThrow();
    expect(() => calculateDgiiMonthlyRetention(Number.NaN)).toThrow();
  });
});
