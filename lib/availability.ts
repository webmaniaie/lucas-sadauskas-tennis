import type { CoachConfig, Sport } from "@/config/coach.config";
import { sportCopy } from "@/lib/sport-copy";
import { pad } from "@/lib/utils";

export type TimeSlot = {
  time: string;
  taken: boolean;
};

export const toISODate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const addMonths = (date: Date, offset: number) =>
  new Date(date.getFullYear(), date.getMonth() + offset, 1);

export const buildMonthDays = (visibleMonth: Date) => {
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - startOffset);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return {
      date,
      iso: toISODate(date),
      inMonth: date.getMonth() === month
    };
  });
};

export const isBookableDay = (date: Date, schedule: CoachConfig["schedule"]) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dateOnly = new Date(date);
  dateOnly.setHours(0, 0, 0, 0);
  const horizon = new Date(today);
  horizon.setDate(today.getDate() + 75);

  return (
    dateOnly >= today &&
    dateOnly <= horizon &&
    schedule.workDays.includes(dateOnly.getDay())
  );
};

export const getTimeSlots = (dateISO: string, schedule: CoachConfig["schedule"]): TimeSlot[] => {
  const start = timeToMinutes(schedule.hours.start);
  const end = timeToMinutes(schedule.hours.end);
  const slots: TimeSlot[] = [];

  for (let minutes = start; minutes + schedule.slotMinutes <= end; minutes += schedule.slotMinutes) {
    const time = minutesToTime(minutes);
    slots.push({
      time,
      taken: seededHash(`${dateISO}-${time}`) % 6 === 0 || seededHash(`${time}-${dateISO}`) % 11 === 0
    });
  }

  return slots;
};

export const getFirstAvailableDate = (schedule: CoachConfig["schedule"]) => {
  const cursor = new Date();
  for (let index = 0; index < 21; index += 1) {
    const date = new Date(cursor);
    date.setDate(cursor.getDate() + index);
    if (isBookableDay(date, schedule)) {
      const iso = toISODate(date);
      const slot = getTimeSlots(iso, schedule).find((item) => !item.taken);
      if (slot) {
        return { dateISO: iso, time: slot.time };
      }
    }
  }

  return { dateISO: toISODate(cursor), time: schedule.hours.start };
};

export const bookingNumber = (dateISO: string, serviceId: string, sport: Sport) => {
  const date = new Date(`${dateISO}T12:00:00`);
  const prefix = `${date.getFullYear().toString().slice(2)}${pad(date.getMonth() + 1)}`;
  return `${sportCopy[sport].bookingPrefix}-${prefix}-${pad(
    seededHash(`${dateISO}-${serviceId}`) % 10000
  ).padStart(4, "0")}`;
};

const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const minutesToTime = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

const seededHash = (input: string) => {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return Math.abs(hash >>> 0);
};
