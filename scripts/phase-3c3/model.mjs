export const balance = 1_000_000,
  initial = 100_000,
  count = balance / initial;
export function compare(rate) {
  if (rate !== 25 && rate !== 50) throw new RangeError('Unsupported change');
  const price = (initial * (100 + rate)) / 100;
  // Both permitted prices divide the balance exactly in thirds of a basket.
  const thirds = (balance * 3) / price;
  const equivalentThirds = thirds * initial;
  return {
    price,
    thirds,
    whole: Math.floor(thirds / 3),
    fraction: thirds % 3,
    equivalent: Math.floor((equivalentThirds + 1) / 3),
    approximate: equivalentThirds % 3 !== 0,
  };
}
export const pesos = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + ' COP';
