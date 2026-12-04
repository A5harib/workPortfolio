"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function subscribe(onChange) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

const getSnapshot = () => format.format(new Date());
const getServerSnapshot = () => "--:--";

// Local time in Lahore, so a visitor in another zone knows when I'll see a message.
export function LahoreClock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <span className="tabular-nums">{time}</span>;
}
