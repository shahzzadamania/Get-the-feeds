"use client";
import { useEffect, useState } from "react";
export function OfflineReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" ||
      !("serviceWorker" in navigator)
    )
      return;
    let active = true;
    const message = (event: MessageEvent) => {
      if (active && event.data === "REPLAY_CACHED") setReady(true);
    };
    navigator.serviceWorker.addEventListener("message", message);
    navigator.serviceWorker
      .register("/sw.js")
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => reg.active?.postMessage("CACHE_STATUS"))
      .catch(() => {});
    return () => {
      active = false;
      navigator.serviceWorker.removeEventListener("message", message);
    };
  }, []);
  return (
    <p className="offline-status" role="status">
      {ready
        ? "Ready for offline replay"
        : "Replay runs locally · connect once to cache refreshes"}
    </p>
  );
}
