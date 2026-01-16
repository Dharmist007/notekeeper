import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  addWeeks,
  addMonths,
  subWeeks,
  subMonths,
  format,
  addDays,
  subDays,
} from "date-fns";
import type { CalendarViewType } from "../types";
import { CalendarViewTypeEnum } from "@/types/common/scheduleTypes";

interface DateRange {
  start: Date;
  end: Date;
}

export const getDateRange = (date: Date, view: CalendarViewType): DateRange => {
  switch (view) {
    case CalendarViewTypeEnum.DAILY:
      return {
        start: date,
        end: date,
      };
    case CalendarViewTypeEnum.WEEKLY:
      return {
        start: startOfWeek(date, { weekStartsOn: 0 }),
        end: endOfWeek(date, { weekStartsOn: 0 }),
      };
    case CalendarViewTypeEnum.MONTHLY:
      return {
        start: startOfMonth(date),
        end: endOfMonth(date),
      };
  }
};

export const getNavigatedDate = (
  date: Date,
  view: CalendarViewType,
  direction: "next" | "prev"
): Date => {
  switch (view) {
    case CalendarViewTypeEnum.DAILY:
      return direction === "next" ? addDays(date, 1) : subDays(date, 1);
    case CalendarViewTypeEnum.WEEKLY:
      return direction === "next" ? addWeeks(date, 1) : subWeeks(date, 1);
    case CalendarViewTypeEnum.MONTHLY:
      return direction === "next" ? addMonths(date, 1) : subMonths(date, 1);
  }
};

export const getDaysInRange = (start: Date, end: Date): Date[] => {
  return eachDayOfInterval({ start, end });
};

export const formatDate = (
  date: Date,
  formatStr: string = "MM/dd/yyyy"
): string => {
  return format(date, formatStr);
};

export const formatDateRange = (
  start: Date,
  end: Date,
  view: CalendarViewType
) => {
  if (view === CalendarViewTypeEnum.DAILY) {
    return format(start, "MMMM do, yyyy");
  }

  if (format(start, "MMM yyyy") === format(end, "MMM yyyy")) {
    return `${format(start, "MMMM d")} – ${format(end, "d, yyyy")}`;
  }

  return `${format(start, "MMMM d, yyyy")} – ${format(end, "MMMM d, yyyy")}`;
};
