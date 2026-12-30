import { useSyncExternalStore } from "react";
import { PROFILE } from "../data/content";

const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: PROFILE.timezone,
});

const subscribe = (cb) => {
  const id = setInterval(cb, 10_000);
  return () => clearInterval(id);
};
const snapshot = () => fmt.format(new Date());

/** Live local time in Chennai, e.g. "14:32". */
export const useClock = () => useSyncExternalStore(subscribe, snapshot, () => "");
