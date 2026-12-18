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
    status: "pending",
    entries: [],
  },
];