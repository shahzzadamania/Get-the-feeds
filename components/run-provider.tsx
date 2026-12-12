"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  initialRun,
  restoreRun,
  STORAGE_KEY,
  type RunState,
} from "@/lib/demo-state";
type Store = {
  run: RunState;
  setRun: (update: RunState | ((state: RunState) => RunState)) => void;
  ready: boolean;
  storageError: boolean;
};
const Context = createContext<Store | null>(null);
export function RunProvider({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(initialRun);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      setRun(restoreRun(localStorage.getItem(STORAGE_KEY)));
    } catch {
      setStorageError(true);
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(run));
    } catch {
      setStorageError(true);
    }
  }, [run, ready]);
  return (
    <Context.Provider value={{ run, setRun, ready, storageError }}>
      {children}
    </Context.Provider>
  );
}
export function useRun() {
  const context = useContext(Context);
  if (!context) throw new Error("RunProvider missing");
  return context;
}
