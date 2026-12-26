import AsyncStorage from '@react-native-async-storage/async-storage';
export type PrayerName = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';
export type PrayerStatus = 'prayed' | 'congregation';
export interface TrackerData {
  version: 1;
  name: string;
  zone: number;
  hanafi: boolean;
  startedOn: string;
  records: Record<string, Partial<Record<PrayerName, PrayerStatus>>>;
}
const key = 'rijalul-fajr:tracker:v1';
let queue: Promise<void> = Promise.resolve();
export function createTracker(today: string): TrackerData {
  return { version: 1, name: '', zone: 1, hanafi: false, startedOn: today, records: {} };
}
export async function loadTracker(today: string): Promise<TrackerData> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return createTracker(today);
  const value = JSON.parse(raw) as TrackerData;
  if (value.version !== 1 || !value.records || typeof value.records !== 'object' || !Number.isInteger(value.zone) || value.zone < 1 || value.zone > 13) throw new Error('Your saved record could not be read. Nothing has been overwritten.');
  return value;
}
export function saveTracker(data: TrackerData): Promise<void> {
  const raw = JSON.stringify(data);
  const task = queue.catch(() => {}).then(() => AsyncStorage.setItem(key, raw));
  queue = task;
  return task;
}
