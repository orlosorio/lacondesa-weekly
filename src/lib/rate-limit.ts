// Per-instance protection. Contact and business requests share an allowance,
// while openings have a separate window. Failed deliveries release their slot.
function createLimit(maximum: number, windowMs: number) {
  const slots = new Map<string, Set<{ expires: number }>>();
  return (request: Request) => {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "unknown";
    const now = Date.now();
    for (const [address, entries] of slots) {
      for (const entry of entries) {
        if (entry.expires <= now) entries.delete(entry);
      }
      if (!entries.size) slots.delete(address);
    }

    const entries = slots.get(ip) ?? new Set<{ expires: number }>();
    if (entries.size >= maximum) return null;
    const slot = { expires: now + windowMs };
    entries.add(slot);
    slots.set(ip, entries);
    return () => {
      entries.delete(slot);
      if (!entries.size && slots.get(ip) === entries) slots.delete(ip);
    };
  };
}

export const reserveContact = createLimit(3, 60 * 60 * 1000);
export const reserveOpening = createLimit(1, 10 * 60 * 1000);
