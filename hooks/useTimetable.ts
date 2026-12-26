import { useMemo, useState } from 'react';
import { useTracker } from './useTracker';
import { formatDate, formatTime, getTimes, prayers } from '../services/prayerTimes';
export function useTimetable() {
  const { data, today } = useTracker();
  const [day, setDay] = useState(today.slice(5, 7) === '12' ? Number(today.slice(8, 10)) : 1);
  const date = `${today.slice(0, 4)}-12-${String(day).padStart(2, '0')}`;
  const rows = useMemo(() => { const times = getTimes(data.zone, date, data.hanafi); return prayers.map(name => ({ name, time: formatTime(times?.[name] || null) })); }, [data.zone, date, data.hanafi]);
  return { date, day, setDay, rows, dateLabel: formatDate(date), zone: data.zone, hanafi: data.hanafi };
}
