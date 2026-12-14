"use client";

import { useEffect, useState } from "react";
import type { Day } from "@/data/content-types";
import { formatTime, toMinutes } from "@/lib/time";

export interface DayHours {
  day: Day;
  /** Un ou deux services ; vide si fermé. */
  slots: { opens: string; closes: string }[];
}

const ORDER: Day[] = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

function parisToday(): { day: Day; minutes: number } {
  const parts = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  return { day: get("weekday") as Day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

/** Tableau des horaires + statut « ouvert / fermé » calculé à l'heure de Marseille. */
export function Hours({ days, note }: { days: DayHours[]; note?: string }) {
  const [now, setNow] = useState<{ day: Day; minutes: number } | null>(null);

  useEffect(() => {
    setNow(parisToday());
    const t = window.setInterval(() => setNow(parisToday()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  const slotsOf = (d: Day) => days.find((x) => x.day === d)?.slots ?? [];
  const fmt = (slots: { opens: string; closes: string }[]) =>
    slots.map((s) => `${formatTime(s.opens)} – ${formatTime(s.closes)}`).join(" et ");

  let status: { open: boolean; text: string } | null = null;
  if (now) {
    const today = slotsOf(now.day);
    const current = today.find((s) => now.minutes >= toMinutes(s.opens) && now.minutes < toMinutes(s.closes));
    const laterToday = today.find((s) => now.minutes < toMinutes(s.opens));
    if (current) {
      status = { open: true, text: `Ouvert, jusqu'à ${formatTime(current.closes)}` };
    } else if (laterToday) {
      status = { open: false, text: `Fermé, ouvre à ${formatTime(laterToday.opens)}` };
    } else {
      // Prochain jour d'ouverture dans la semaine.
      const i = ORDER.indexOf(now.day);
      const next = [1, 2, 3, 4, 5, 6, 7].map((k) => ORDER[(i + k) % 7]!).find((d) => slotsOf(d).length > 0);
      const nextSlot = next && slotsOf(next)[0];
      status = {
        open: false,
        text: nextSlot
          ? `Fermé, ouvre ${next === ORDER[(i + 1) % 7] ? "demain" : next} à ${formatTime(nextSlot.opens)}`
          : "Fermé",
      };
    }
  }

  return (
    <>
      {note && <p className="hours__note">{note}</p>}
      {status ? (
        <p className="status" data-open={status.open} role="status">
          {status.text}
        </p>
      ) : (
        <p className="status">Horaires d&apos;ouverture</p>
      )}
      <table className="hours">
        <caption className="sr-only">Horaires d&apos;ouverture</caption>
        <tbody>
          {days.map(({ day }) => {
            const slots = slotsOf(day);
            return (
              <tr key={day} data-today={now?.day === day ? "true" : undefined}>
                <th scope="row">{day}</th>
                <td>{slots.length ? fmt(slots) : "Fermé"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
