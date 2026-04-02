export interface TaxResult {
  monthlySalary: number;
  annualSalary: number;
  annualTax: number;
  monthlyRetention: number;
  bracketLabel: string;
}

const BRACKETS = {
  exemptMax: 416220.0,
  firstMin: 416220.01,
  firstMax: 624329.0,
  secondMin: 624329.01,
  secondMax: 867123.0,
  thirdMin: 867123.01,
} as const;

const FIXED_TAX = {
  secondBracket: 31216.0,
  thirdBracket: 79776.0,
} as const;

function roundToTwo(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function calculateAnnualTax(annualSalary: number): { annualTax: number; bracketLabel: string } {
  if (annualSalary <= BRACKETS.exemptMax) {
    return {
      annualTax: 0,
      bracketLabel: "Exento",
    };
  }

  if (annualSalary <= BRACKETS.firstMax) {
    return {
      annualTax: (annualSalary - BRACKETS.firstMin) * 0.15,
      bracketLabel: "15% del excedente de RD$416,220.01",
    };
  }

  if (annualSalary <= BRACKETS.secondMax) {
    return {
      annualTax: FIXED_TAX.secondBracket + (annualSalary - BRACKETS.secondMin) * 0.2,
      bracketLabel: "RD$31,216.00 mas 20% del excedente de RD$624,329.01",
    };
  }

  return {
    annualTax: FIXED_TAX.thirdBracket + (annualSalary - BRACKETS.thirdMin) * 0.25,
    bracketLabel: "RD$79,776.00 mas 25% del excedente de RD$867,123.01",
  };
}

export function calculateDgiiMonthlyRetention(monthlySalary: number): TaxResult {
  if (!Number.isFinite(monthlySalary) || monthlySalary < 0) {
    throw new Error("El salario mensual debe ser un numero mayor o igual a cero.");
  }

  const annualSalary = monthlySalary * 12;
  const annualCalculation = calculateAnnualTax(annualSalary);
  const annualTax = roundToTwo(Math.max(annualCalculation.annualTax, 0));
  const monthlyRetention = roundToTwo(annualTax / 12);

  return {
    monthlySalary: roundToTwo(monthlySalary),
    annualSalary: roundToTwo(annualSalary),
    annualTax,
    monthlyRetention,
    bracketLabel: annualCalculation.bracketLabel,
  };
}
