// Value in today's pesos, assuming constant annual inflation and no interest.
export function purchasingPower(amount: number, rate: number, years: number) {
  return amount / (1 + rate / 100) ** years;
}
