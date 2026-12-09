/** Date-only sample records share a UTC calendar, independent of the viewing device. */
function dayMillis(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const millis = Date.parse(value + "T00:00:00.000Z");
  return Number.isFinite(millis) && new Date(millis).toISOString().slice(0, 10) === value ? millis : null;
}

export function demoDayDistance(target: string, reference: string): number | null {
  const targetDay = dayMillis(target), referenceDay = dayMillis(reference);
  return targetDay === null || referenceDay === null ? null : (targetDay - referenceDay) / 86_400_000;
}

export function demoDateOffset(reference: string, offset: number): string {
  const referenceDay = dayMillis(reference);
  if (referenceDay === null || !Number.isSafeInteger(offset)) throw new RangeError("Use a valid sample calendar day and whole-day offset.");
  const result = new Date(referenceDay + offset * 86_400_000).toISOString().slice(0, 10);
  if (dayMillis(result) === null) throw new RangeError("The sample date is outside the supported calendar.");
  return result;
}
