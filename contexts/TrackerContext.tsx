import { createContext, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { createTracker, loadTracker, PrayerName, saveTracker, TrackerData } from '../services/storage';
import { getTimes, prayerTimestamp, sriLankaDate } from '../services/prayerTimes';
export interface TrackerContextType {
  data: TrackerData; ready: boolean; error: string; now: number; message: string;
  markPrayer: (name: PrayerName, congregation?: boolean) => void;
  updateSettings: (patch: Partial<Pick<TrackerData, 'name' | 'zone' | 'hanafi'>>) => void;
  deleteRecords: () => void; retrySave: () => void; clearMessage: () => void;
}
export const TrackerContext = createContext<TrackerContextType | undefined>(undefined);
export function TrackerProvider({ children }: { children: ReactNode }) {
  const [now, setNow] = useState(Date.now());
  const [data, setData] = useState<TrackerData>(() => createTracker(sriLankaDate(Date.now())));
  const dataRef = useRef(data);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    loadTracker(sriLankaDate(Date.now())).then(value => {
      if (alive.current) { dataRef.current = value; setData(value); setReady(true); }
    }).catch(() => { if (alive.current) setError('Unable to read your local data. Nothing has been overwritten. Please reopen the app.'); });
    const timer = setInterval(() => setNow(Date.now()), 1000);
    const subscription = AppState.addEventListener('change', state => { if (state === 'active') setNow(Date.now()); });
    return () => { alive.current = false; clearInterval(timer); subscription.remove(); };
  }, []);
  const persist = useCallback((value: TrackerData) => {
    dataRef.current = value;
    setData(value);
    saveTracker(value).then(() => { if (alive.current) setError(''); }).catch(() => {
      if (alive.current) setError('Your latest changes could not be saved. Keep the app open and tap Retry.');
    });
  }, []);
  const markPrayer = useCallback((name: PrayerName, congregation = false) => {
    if (!ready) return;
    const current = dataRef.current;
    const timestamp = Date.now();
    const today = sriLankaDate(timestamp);
    const record = { ...(current.records[today] || {}) };
    if (!congregation && record[name]) {
      delete record[name];
      persist({ ...current, records: { ...current.records, [today]: record } });
      setMessage(`${name} unmarked.`); return;
    }
    const times = getTimes(current.zone, today, current.hanafi);
    if (!times) { setMessage('Times not available. New checkmarks are disabled until this date has a timetable.'); return; }
    if (prayerTimestamp(today, times[name]) > timestamp) { setMessage(`${name} has not started yet. You can mark it after ${times[name]} Sri Lanka time.`); return; }
    record[name] = congregation ? 'congregation' : 'prayed';
    persist({ ...current, records: { ...current.records, [today]: record } });
    setMessage(congregation ? `${name} recorded in congregation.` : `${name} recorded. May Allah accept your prayer.`);
  }, [ready, persist]);
  const updateSettings = useCallback((patch: Partial<Pick<TrackerData, 'name' | 'zone' | 'hanafi'>>) => {
    if (ready) persist({ ...dataRef.current, ...patch });
  }, [ready, persist]);
  const deleteRecords = useCallback(() => {
    if (!ready) return;
    persist(createTracker(sriLankaDate(Date.now())));
    setMessage('All personal data deleted from this app.');
  }, [ready, persist]);
  const retrySave = useCallback(() => { if (ready) persist(dataRef.current); }, [ready, persist]);
  const clearMessage = useCallback(() => setMessage(''), []);
  return <TrackerContext.Provider value={{ data, ready, error, now, message, markPrayer, updateSettings, deleteRecords, retrySave, clearMessage }}>{children}</TrackerContext.Provider>;
}
