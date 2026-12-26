import timetable from '../assets/data/timetable-december.json';
import { PrayerName, TrackerData } from './storage';
export const prayers: PrayerName[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
const offset = 330 * 60 * 1000;
export function sriLankaDate(now: number): string { return new Date(now + offset).toISOString().slice(0, 10); }
export function shiftDate(date: string, days: number): string { return new Date(Date.parse(date + 'T00:00:00Z') + days * 86400000).toISOString().slice(0, 10); }
export function formatDate(date: string): string {
  return new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
}
export function prayerTimestamp(date: string, time: string): number { return Date.parse(date + 'T' + time + ':00+05:30'); }
export function formatTime(time: string | null): string {
  if (!time) return '—';
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}
export function getTimes(zone: number, date: string, hanafi = false): Record<PrayerName, string> | null {
  if (date.slice(5, 7) !== '12') return null;
  const rows = (timetable.zones as Record<string, string[]>)[String(zone)];
  const row = rows?.[Number(date.slice(8, 10)) - 1];
  if (!row) return null;
  const fields = row.split(' ').map(v => v.slice(0, 2) + ':' + v.slice(2));
  if (fields.length !== 7 || fields.some(v => !/^([01]\d|2[0-3]):[0-5]\d$/.test(v))) return null;
  return { Fajr: fields[0], Dhuhr: fields[2], Asr: fields[hanafi ? 4 : 3], Maghrib: fields[5], Isha: fields[6] };
}
export function getNextPrayer(zone: number, now: number, hanafi: boolean): { name: PrayerName; time: string; timestamp: number; tomorrow: boolean } | null {
  const today = sriLankaDate(now);
  const times = getTimes(zone, today, hanafi);
  if (!times) return null;
  for (const name of prayers) {
    const timestamp = prayerTimestamp(today, times[name]);
    if (timestamp > now) return { name, time: times[name], timestamp, tomorrow: false };
  }
  const tomorrow = shiftDate(today, 1);
  const nextTimes = getTimes(zone, tomorrow, hanafi);
  return nextTimes ? { name: 'Fajr', time: nextTimes.Fajr, timestamp: prayerTimestamp(tomorrow, nextTimes.Fajr), tomorrow: true } : null;
}
export function countdown(timestamp: number, now: number): string {
  const seconds = Math.max(0, Math.floor((timestamp - now) / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(v => String(v).padStart(2, '0')).join(':');
}
export function getStats(data: TrackerData, today: string) {
  const entries = Object.entries(data.records).filter(([date]) => date <= today);
  const total = entries.reduce((sum, [, record]) => sum + prayers.filter(p => !!record[p]).length, 0);
  let streak = 0;
  let cursor = data.records[today]?.Fajr ? today : shiftDate(today, -1);
  while (data.records[cursor]?.Fajr && streak < 10000) { streak++; cursor = shiftDate(cursor, -1); }
  const elapsed = Math.max(0, Math.floor((Date.parse(today) - Date.parse(data.startedOn)) / 86400000));
  return { total, streak, week: Math.min(52, Math.floor(elapsed / 7) + 1) };
}
