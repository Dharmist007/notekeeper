export enum CalendarViewTypeEnum {
  DAILY = "daily",
  WEEKLY = "weekly",
  MONTHLY = "monthly",
}

export type CalendarViewType =
  | CalendarViewTypeEnum.DAILY
  | CalendarViewTypeEnum.WEEKLY
  | CalendarViewTypeEnum.MONTHLY;
