export type StoreScheduleEntry = {
  date: string;
  type: "closed" | "special-hours";
  hours?: string;
  note?: string;
};

export type MonthlyStoreSchedule = {
  month: string;
  status: "pending" | "published";
  entries: StoreScheduleEntry[];
};

export const storeSchedules: MonthlyStoreSchedule[] = [
  {
    month: "2026-12",
    status: "published",
    entries: [
      {
        date: "2026-12-25",
        type: "closed",
      },
      {
        date: "2026-12-27",
        type: "special-hours",
        hours: "2:00 PM - 6:00 PM",
      },
    ],
  },
];