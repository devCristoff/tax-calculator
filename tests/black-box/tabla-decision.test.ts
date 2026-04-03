import { describe, expect, it } from "vitest";
import { calculateDgiiMonthlyRetention } from "@/lib/tax-calculator";

type DecisionRow = {
  reglaSalarioFinitoNoNegativo: boolean;
  reglaAnualExento: boolean;
  reglaAnualHasta624329: boolean;
  reglaAnualHasta867123: boolean;
  entradaMensual: number;
  esperadoExito: boolean;
  esperadoRetencionMensual?: number;
};

/**
 * Caja negra — Tabla de decisión: combinación de condiciones sobre el salario anual
 * derivado y validez de la entrada. Cada fila es un caso ejecutable.
 */
const tablaDecision: DecisionRow[] = [
  {
    reglaSalarioFinitoNoNegativo: false,
    reglaAnualExento: false,
    reglaAnualHasta624329: false,
    reglaAnualHasta867123: false,
    entradaMensual: -100,
    esperadoExito: false,
  },
  {
    reglaSalarioFinitoNoNegativo: true,
    reglaAnualExento: true,
    reglaAnualHasta624329: true,
    reglaAnualHasta867123: true,
    entradaMensual: 10_000,
    esperadoExito: true,
    esperadoRetencionMensual: 0,
  },
  {
    reglaSalarioFinitoNoNegativo: true,
    reglaAnualExento: false,
    reglaAnualHasta624329: true,
    reglaAnualHasta867123: true,
    entradaMensual: 37_300,
    esperadoExito: true,
    esperadoRetencionMensual: 392.25,
  },
  {
    reglaSalarioFinitoNoNegativo: true,
    reglaAnualExento: false,
    reglaAnualHasta624329: true,
    reglaAnualHasta867123: true,
    entradaMensual: 50_000,
    esperadoExito: true,
    esperadoRetencionMensual: 2297.25,
  },
  {
    reglaSalarioFinitoNoNegativo: true,
    reglaAnualExento: false,
    reglaAnualHasta624329: false,
    reglaAnualHasta867123: false,
    entradaMensual: 100_000,
    esperadoExito: true,
    esperadoRetencionMensual: 13582.94,
  },
];

describe("Prueba de tabla de decisión (caja negra)", () => {
  it.each(tablaDecision)(
    "fila decisión: mensual $entradaMensual → éxito=$esperadoExito",
    (fila) => {
      if (!fila.esperadoExito) {
        expect(() => calculateDgiiMonthlyRetention(fila.entradaMensual)).toThrow();
        return;
      }
      const resultado = calculateDgiiMonthlyRetention(fila.entradaMensual);
      expect(resultado.monthlyRetention).toBe(fila.esperadoRetencionMensual);
    },
  );
});
