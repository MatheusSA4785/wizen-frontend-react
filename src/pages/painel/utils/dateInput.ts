/**
 * Reúne funções utilitárias e normalizações usadas pelo domínio de date Input.
 *
 * @remarks
 * Contratos principais: `MAX_BUDGET_VALIDITY_DAYS`, `budgetValidityBounds`, `isBudgetValidityAllowed`, `toBudgetValidityIso`.
 */
const DAY_MS = 24 * 60 * 60 * 1000;
export const MAX_BUDGET_VALIDITY_DAYS = 365;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function toLocalDateTimeInput(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function ceilToNextMinute(date: Date): Date {
  const value = new Date(date);
  value.setSeconds(0, 0);
  value.setMinutes(value.getMinutes() + 1);
  return value;
}

export function budgetValidityBounds(now = new Date()) {
  const min = ceilToNextMinute(now);
  const max = new Date(now.getTime() + MAX_BUDGET_VALIDITY_DAYS * DAY_MS);
  max.setSeconds(0, 0);
  return {
    min: toLocalDateTimeInput(min),
    max: toLocalDateTimeInput(max),
  };
}

export function isBudgetValidityAllowed(
  value: string,
  now = new Date(),
): boolean {
  if (!value) return true;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return false;
  const max = new Date(now.getTime() + MAX_BUDGET_VALIDITY_DAYS * DAY_MS);
  return parsed.getTime() > now.getTime() && parsed.getTime() <= max.getTime();
}

export function toBudgetValidityIso(
  value: string,
  now = new Date(),
): string | null {
  if (!value) return null;
  if (!isBudgetValidityAllowed(value, now)) {
    throw new RangeError(
      `A validade do orçamento deve estar no futuro e no máximo ${MAX_BUDGET_VALIDITY_DAYS} dias à frente.`,
    );
  }
  return new Date(value).toISOString();
}
