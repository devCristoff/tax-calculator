import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TaxCalculatorCard } from "@/components/TaxCalculatorCard";

/**
 * Caja negra — Caso de uso: actor Asalariado calcula retención mensual DGII 2022 desde la pantalla principal.
 */
describe("Caso de uso: calcular retención mensual (caja negra)", () => {
  it("CU-01 El asalariado ingresa salario mensual oficial y obtiene impuesto anual y retención mensual", async () => {
    const user = userEvent.setup();
    render(<TaxCalculatorCard />);

    await user.type(screen.getByLabelText(/salario mensual/i), "39900");
    await user.click(screen.getByRole("button", { name: /calcular/i }));

    const tabla = await screen.findByRole("table");
    expect(tabla).toBeInTheDocument();
    expect(screen.getByText(/RD\$782\.25/)).toBeInTheDocument();
    expect(within(tabla).getByText(/impuesto anual/i)).toBeInTheDocument();
  });
});
