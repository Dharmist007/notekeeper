import moment from "moment";

export const formatDateAndTime = (date: string, isHideSameYear = false) => {
  if (!date) return "";

  if (isHideSameYear && moment().isSame(date, "year"))
    return moment(new Date(date)).format("MMM DD - hh:mm A");

  return moment(new Date(date)).format("MMM DD, YYYY - hh:mm A");
};

export const formatDateMoment = (date: string) => {
  if (!date) return "";

  if (moment().isSame(date, "year"))
    return moment(new Date(date)).format("MMM DD");

  return moment(new Date(date)).format("MMM DD, YYYY");
};

export const formatDateWithYear = (date: string) => {
  if (!date) return "";

  return moment(new Date(date)).format("MMM DD, YYYY");
};

export const formatTime = (date: string) => {
  if (!date) return "";

  return moment(new Date(date)).format("hh:mm A");
};

export const formatDateWithTime = (date: string, time: string) => {
  if (!date) return "";

  // consider date from date and time from time
  // time format is 12:00 AM
  const dateObj = moment(date);
  // if time is not provided, return date
  if (!time) return dateObj.format("MMM DD, YYYY");
  const timeObj = moment(time, "hh:mm A");

  return dateObj.format("MMM DD, YYYY") + " " + timeObj.format("hh:mm A");
};
