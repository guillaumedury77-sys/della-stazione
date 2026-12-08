/** "16:30" -> "16h30", "23:00" -> "23h", "24:00" -> "minuit" */
export function formatTime(t: string): string {
  const [h, m] = t.split(":");
  if (Number(h) >= 24) return "minuit";
  return m === "00" ? `${Number(h)}h` : `${Number(h)}h${m}`;
}

/** "16:30" -> 990 */
export const toMinutes = (t: string): number => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};
