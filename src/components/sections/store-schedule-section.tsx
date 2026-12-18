"use client";

import { useSyncExternalStore } from "react";
import { storeSchedules } from "@/data/store-schedule";

function subscribe(callback: () => void) {
  const timer = window.setInterval(callback, 60000);

  window.addEventListener("focus", callback);

  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", callback);
  };
}

function getCurrentMonth() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kuala_Lumpur",
    year: "numeric",
    month: "2-digit",
  }).format(new Date());
}

function getServerMonth() {
  return "";
}

export default function StoreScheduleSection() {
  const monthKey = useSyncExternalStore(
    subscribe,
    getCurrentMonth,
    getServerMonth
  );

  const monthLabel = monthKey
    ? new Intl.DateTimeFormat("en-GB", {
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kuala_Lumpur",
      }).format(new Date(`${monthKey}-01T00:00:00+08:00`))
    : "Current Month";

  const schedule = storeSchedules.find(
    (item) => item.month === monthKey
  );

  const isPending = !schedule || schedule.status === "pending";

  return (
    <section
      aria-labelledby="store-schedule-heading"
      className="bg-[#F5F9FD] px-5 py-12 md:py-16"
    >
      <div className="mx-auto max-w-[760px]">

        <h2
          id="store-schedule-heading"
          className="text-center text-[28px] font-bold text-black md:text-[36px]"
        >
          Monthly Off Day Notice
        </h2>

        <p className="mt-3 text-center text-neutral-600">
          Our scheduled off days are updated monthly.
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#DCE8F2] bg-white">

          <div className="flex items-center justify-center gap-3 border-b border-[#DCE8F2] bg-[#EAF5FF] px-5 py-5">

            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0876B5"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>

            <h3 className="text-xl font-bold text-black">
              {monthLabel}
            </h3>

          </div>

          {isPending ? (
            <div className="px-6 py-10 text-center">

              <svg
                aria-hidden="true"
                width="42"
                height="42"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0876B5"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mx-auto mb-4"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>

              <p className="text-lg font-bold text-black">
                Schedule Not Yet Updated
              </p>

              <p className="mt-2 text-sm leading-relaxed text-neutral-600 md:text-base">
                Stay tuned for our monthly off day announcement.
              </p>

            </div>
          ) : schedule.entries.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="font-semibold text-black">
                No scheduled off days this month.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-200 px-5">
              {[...schedule.entries]
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((entry) => (
                  <div
                    key={entry.date}
                    className="flex flex-wrap items-center gap-4 py-5"
                  >
                    <div className="min-w-[64px] rounded-lg bg-[#EDF5FF] p-3 text-center">
                      <p className="text-2xl font-bold text-black">
                        {entry.date.slice(8, 10)}
                      </p>
                      <p className="text-xs font-semibold text-[#0876B5]">
                        {new Intl.DateTimeFormat("en-GB", {
                          month: "short",
                          timeZone: "Asia/Kuala_Lumpur",
                        }).format(new Date(`${entry.date}T00:00:00+08:00`))}
                      </p>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-black">
                        {entry.type === "closed"
                          ? "Scheduled Off Day"
                          : "Special Opening Hours"}
                      </p>
                      {entry.hours && (
                        <p className="mt-1 text-sm text-neutral-600">
                          {entry.hours}
                        </p>
                      )}
                      {entry.note && (
                        <p className="mt-1 text-sm text-neutral-600">
                          {entry.note}
                        </p>
                      )}
                    </div>

                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      entry.type === "closed"
                        ? "bg-red-50 text-red-700"
                        : "bg-blue-50 text-blue-700"
                    }`}>
                      {entry.type === "closed" ? "Closed" : "Special Hours"}
                    </span>
                  </div>
                ))}
            </div>
          )}

          <div className="border-t border-[#DCE8F2] px-6 py-5">
            <p className="text-center text-sm leading-relaxed text-neutral-600">
              Off day notices will also be announced on Google
              and at our store entrance.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}