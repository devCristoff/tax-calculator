"use client";

import { FormEvent, useMemo, useState } from "react";
import { calculateDgiiMonthlyRetention, TaxResult } from "@/lib/tax-calculator";

const currencyFormatter = new Intl.NumberFormat("es-DO", {
  style: "currency",
  currency: "DOP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function TaxCalculatorCard() {
  const [salaryInput, setSalaryInput] = useState("");
  const [result, setResult] = useState<TaxResult | null>(null);
  const [error, setError] = useState("");

  const parsedSalary = useMemo(() => Number(salaryInput), [salaryInput]);

  const handleCalculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!salaryInput.trim()) {
      setResult(null);
      setError("Ingresa un salario mensual para realizar el calculo.");
      return;
    }

    if (!Number.isFinite(parsedSalary) || parsedSalary < 0) {
      setResult(null);
      setError("El salario mensual debe ser un numero valido mayor o igual a cero.");
      return;
    }

    try {
      setResult(calculateDgiiMonthlyRetention(parsedSalary));
    } catch (calculationError) {
      setResult(null);
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "No fue posible calcular la retencion mensual."
      );
    }
  };

  const handleReset = () => {
    setSalaryInput("");
    setResult(null);
    setError("");
  };

  return (
    <section className="w-full max-w-xl rounded-3xl border border-white/40 bg-white/95 p-8 shadow-[0_20px_60px_-20px_rgba(8,15,52,0.45)] backdrop-blur-sm md:p-10">
      <header className="mb-8">
        <p className="mb-3 inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          DGII 2022
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Calcular Retencion Mensual</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Introduce tu salario mensual para estimar el impuesto sobre la renta segun la escala de la DGII
          (resolucion 2022).
        </p>
      </header>

      <form className="space-y-4" noValidate onSubmit={handleCalculate}>
        <label htmlFor="salary" className="block text-sm font-semibold text-slate-800">
          Salario mensual (RD$)
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm font-semibold text-slate-500">
            RD$
          </span>
          <input
            id="salary"
            name="salary"
            type="number"
            min="0"
            step="0.01"
            value={salaryInput}
            onChange={(event) => setSalaryInput(event.target.value)}
            className="h-12 w-full rounded-xl border border-slate-300 bg-white pr-4 pl-14 text-base text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            placeholder="Ejemplo: 37300"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "salary-error" : undefined}
          />
        </div>

        {error ? (
          <p id="salary-error" className="text-sm font-medium text-red-600">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-700 px-5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Calcular
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Limpiar
          </button>
        </div>
      </form>

      {result ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-left text-slate-700">
                <th className="px-4 py-3 font-semibold">Concepto</th>
                <th className="px-4 py-3 font-semibold">Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-200">
                <td className="px-4 py-3 font-medium text-slate-700">Salario mensual</td>
                <td className="px-4 py-3 text-slate-900">{currencyFormatter.format(result.monthlySalary)}</td>
              </tr>
              <tr className="border-t border-slate-200 bg-slate-50/50">
                <td className="px-4 py-3 font-medium text-slate-700">Salario anual</td>
                <td className="px-4 py-3 text-slate-900">{currencyFormatter.format(result.annualSalary)}</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="px-4 py-3 font-medium text-slate-700">Escala aplicada</td>
                <td className="px-4 py-3 text-slate-900">{result.bracketLabel}</td>
              </tr>
              <tr className="border-t border-slate-200 bg-slate-50/50">
                <td className="px-4 py-3 font-medium text-slate-700">Impuesto anual</td>
                <td className="px-4 py-3 text-slate-900">{currencyFormatter.format(result.annualTax)}</td>
              </tr>
              <tr className="border-t border-slate-200 bg-blue-50">
                <td className="px-4 py-3 font-semibold text-slate-800">Retencion mensual</td>
                <td className="px-4 py-3 text-base font-bold text-blue-800">
                  {currencyFormatter.format(result.monthlyRetention)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
