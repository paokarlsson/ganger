/** Håller ett värde inom ett spann. Låg förut i fyra handskrivna former. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Ett decimaltal på svenska, med decimalkomma: 3.24 → "3,2". */
export function decimal(value: number, digits = 1): string {
  return value.toFixed(digits).replace('.', ',');
}

/** Sekunder på svenska: 3.24 → "3,2 s". Hårt mellanslag så att enheten inte hamnar på egen rad. */
export function seconds(value: number): string {
  return `${decimal(value)} s`;
}
