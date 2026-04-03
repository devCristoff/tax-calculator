import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TaxCalculatorCard } from "@/components/TaxCalculatorCard";

/**
 * Caja negra — Transición de estado: máquina de estados de la UI (vacío → error → resultado → limpio).
 */
describe("Transición de estado en la calculadora (caja negra)", () => {
  it("S0 vacío → enviar sin dato → S1 error; corregir → S2 con retención → limpiar → S0", async () => {
    const user = userEvent.setup();
    render(<TaxCalculatorCard />);

    expect(screen.queryByText(/Salario anual/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /calcular/i }));
    expect(await screen.findByText(/ingresa un salario mensual/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/salario mensual/i), "37300");
    await user.click(screen.getByRole("button", { name: /calcular/i }));

    expect(screen.getByText(/392\.25/)).toBeInTheDocument();
    expect(screen.queryByText(/ingresa un salario mensual/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /limpiar/i }));
    expect(screen.queryByText(/392\.25/)).not.toBeInTheDocument();
  });

  it("S0 → salario negativo → mensaje de validación al calcular", async () => {
    const user = userEvent.setup();
    render(<TaxCalculatorCard />);

    const input = screen.getByLabelText(/salario mensual/i);
    fireEvent.change(input, { target: { value: "-1" } });
    await waitFor(() => {
      expect(input).toHaveValue(-1);
    });
    await user.click(screen.getByRole("button", { name: /calcular/i }));

    expect(await screen.findByText(/numero valido mayor o igual a cero/i)).toBeInTheDocument();
  });
});
