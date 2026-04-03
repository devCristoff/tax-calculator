import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

/**
 * Basada en la experiencia — Lista de comprobación contra filas de la tabla oficial
 * Retenciones 2022 (muestras extraídas del PDF de la DGII).
 */
const muestrasTablaOficial: Array<{ mensual: number; retencion: number }> = [
  { mensual: 34_700, retencion: 2.25 },
  { mensual: 37_300, retencion: 392.25 },
  { mensual: 39_900, retencion: 782.25 },
  { mensual: 42_500, retencion: 1172.25 },
  { mensual: 50_000, retencion: 2297.25 },
];

describe("Lista de comprobación DGII 2022 (basada en la experiencia)", () => {
  it.each(muestrasTablaOficial)(
    "fila checklist: RD$ $mensual → retención $retencion",
    ({ mensual, retencion }) => {
      const r = calculateDgiiMonthlyRetention(mensual);
      expect(r.monthlyRetention).toBe(retencion);
    },
  );
});
