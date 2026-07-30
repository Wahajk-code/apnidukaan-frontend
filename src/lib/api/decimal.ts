/**
 * Prisma `Decimal` fields (price, shippingFee, totals, ...) serialize as
 * strings over JSON, not numbers. Every API response that carries one of
 * these fields needs to run through here before it's treated as a number.
 */
export const toNumber = (value: string | number): number =>
  typeof value === "number" ? value : Number(value);

export const toNumberOrNull = (value: string | number | null): number | null =>
  value === null ? null : toNumber(value);
