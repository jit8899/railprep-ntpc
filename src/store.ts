import { readRemote, writeRemote } from "./storage";
import { useState, useEffect, useRef } from "react";
import { initial, type Data } from "./course";
export const local = () =>
  typeof window !== "undefined" && document.documentElement.dataset.host !== "google";
const key = "railprep-graduate-1";
export function useStudy() {
  const [data, set] = useState<Data>(initial),
    [status, report] = useState("loading");
  const state = useRef(data),
    version = useRef(0),
    pending = useRef(false),
    busy = useRef(false);
  async function load() {
    if (pending.current || busy.current) return;
    busy.current = true;
    try {
      if (local()) {
        const value = localStorage.getItem(key);
        if (value) {
          set((state.current = JSON.parse(value)));
        }
      } else {
        const result = await readRemote();
        if (pending.current) return;
        version.current = result.version;
        if (result.data) set((state.current = result.data));
      }
      report("ok");
    } catch {
      report(local() ? "temporary" : "failed");
    } finally {
      busy.current = false;
      if (pending.current) void save();
    }
  }
  async function save() {
    if (busy.current) return;
    busy.current = true;
    report("saving");
    try {
      while (pending.current) {
        const snapshot = state.current;
        if (local()) localStorage.setItem(key, JSON.stringify(snapshot));
        else {
          const result = await writeRemote({ version: version.current, data: snapshot });
          if (result.conflict) {
            report("conflict");
            return;
          }
          version.current = result.version;
        }
        if (state.current === snapshot) pending.current = false;
      }
      report("ok");
    } catch {
      report(local() ? "temporary" : "error");
    } finally {
      busy.current = false;
    }
  }
  function change(p: Partial<Data>) {
    state.current = { ...state.current, ...p };
    set(state.current);
    pending.current = true;
    void save();
  }
  useEffect(() => {
    void load();
    const wake = () => {
      if (document.visibilityState === "visible" && !pending.current) void load();
    };
    const leave = (event: BeforeUnloadEvent) => {
      if (pending.current) {
        event.preventDefault();
        event.returnValue = true;
      }
    };
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("beforeunload", leave);
    return () => {
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("beforeunload", leave);
    };
  }, []);
  return { data, change, status, retry: () => (pending.current ? save() : load()) };
}
