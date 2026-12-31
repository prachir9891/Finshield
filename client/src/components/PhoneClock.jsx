import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", hour12: false });

export function PhoneClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <time dateTime={now.toISOString()}>{clock.format(now)}</time>;
}
