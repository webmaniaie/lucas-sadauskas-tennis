import type { Service } from "@/config/coach.config";

type CalendarEvent = {
  service: Service;
  dateISO: string;
  time: string;
  location: string;
  summaryName: string;
  fileName: string;
};

export const downloadCalendarFile = ({
  service,
  dateISO,
  time,
  location,
  summaryName,
  fileName
}: CalendarEvent) => {
  const start = new Date(`${dateISO}T${time}:00`);
  const end = new Date(start);
  end.setMinutes(start.getMinutes() + parseDurationMinutes(service.duration));

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Premium Coach Template//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${crypto.randomUUID()}@premium-coach-template`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    `SUMMARY:${escapeText(`${service.name} with ${summaryName}`)}`,
    `LOCATION:${escapeText(location)}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
};

const parseDurationMinutes = (duration: string) => {
  const match = duration.match(/(\d+)/);
  if (!match) {
    return 90;
  }
  return duration.includes("day") ? Number(match[1]) * 8 * 60 : Number(match[1]);
};

const formatICSDate = (date: Date) =>
  date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

const escapeText = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
