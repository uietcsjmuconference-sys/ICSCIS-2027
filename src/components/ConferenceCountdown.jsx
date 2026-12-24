import { useEffect, useState } from "react";

const conferenceStart = new Date("2027-04-16T00:00:00+05:30").getTime();

const getCountdown = () => {
  const remaining = Math.max(conferenceStart - Date.now(), 0);

  return {
    days: Math.floor(remaining / (1000 * 60 * 60 * 24)),
    hours: Math.floor((remaining / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((remaining / (1000 * 60)) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
  };
};

export default function ConferenceCountdown() {
  const [timeLeft, setTimeLeft] = useState(getCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getCountdown());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const units = [
    ["days", "DAYS"],
    ["hours", "HOURS"],
    ["minutes", "MINUTES"],
    ["seconds", "SECONDS"],
  ];

  return (
    <section className="conference-countdown px-3 py-7 text-white sm:px-6 sm:py-9">
      <div className="mx-auto max-w-6xl text-center">
        <div className="conference-countdown__timezone inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide sm:text-sm">
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          IST (ASIA/KOLKATA)
        </div>

        <h2 className="conference-countdown__heading mt-4 text-2xl font-bold sm:text-3xl md:text-4xl">
          The Conference Begins In
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {units.map(([key, label]) => (
            <div
              key={key}
              className="conference-countdown__unit flex min-h-28 flex-col items-center justify-center rounded-xl border px-2 py-4 sm:min-h-32"
            >
              <span className="conference-countdown__value text-4xl font-bold leading-none sm:text-5xl">
                {String(timeLeft[key]).padStart(2, "0")}
              </span>
              <span className="conference-countdown__label mt-3 text-xs font-bold tracking-[0.12em] sm:text-sm">
                {label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm font-semibold sm:text-base">
          16th April 2027 • School of Engineering and Technology (UIET),
          Chhatrapati Shahu Ji Maharaj University, Kanpur
        </p>
      </div>
    </section>
  );
}
