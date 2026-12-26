import { useCallback, useEffect, useState } from 'react';
import { useTracker } from './useTracker';
export function usePreferences() {
  const tracker = useTracker();
  const [name, setName] = useState(tracker.data.name);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => { setName(tracker.data.name); }, [tracker.data.name]);
  const saveName = useCallback(() => { tracker.updateSettings({ name: name.trim().slice(0, 60) }); setSaved(true); }, [name, tracker.updateSettings]);
  const editName = useCallback((value: string) => { setName(value); setSaved(false); }, []);
  const erase = useCallback(() => { tracker.deleteRecords(); setConfirmDelete(false); setSaved(false); }, [tracker.deleteRecords]);
  return { ...tracker, name, editName, saveName, saved, confirmDelete, setConfirmDelete, erase };
}
