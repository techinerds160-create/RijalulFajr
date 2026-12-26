import { useContext, useMemo } from 'react';
import { TrackerContext } from '../contexts/TrackerContext';
import { getNextPrayer, getStats, getTimes, prayers, sriLankaDate } from '../services/prayerTimes';
export function useTracker() {
  const context = useContext(TrackerContext);
  if (!context) throw new Error('useTracker must be used within TrackerProvider');
  const today = sriLankaDate(context.now);
  const times = useMemo(() => getTimes(context.data.zone, today, context.data.hanafi), [context.data.zone, today, context.data.hanafi]);
  const next = getNextPrayer(context.data.zone, context.now, context.data.hanafi);
  const record = context.data.records[today] || {};
  const completed = prayers.filter(p => !!record[p]).length;
  const stats = useMemo(() => getStats(context.data, today), [context.data, today]);
  return { ...context, today, times, next, record, completed, stats };
}
