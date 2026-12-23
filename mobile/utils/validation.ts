// Server validation errors arrive as a list, so only show plain text messages
export function errorMessage(e: any, fallback: string): string {
  const detail = e?.response?.data?.detail;
  return typeof detail === 'string' ? detail : fallback;
}

export function isValidDate(value: string) {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}
