const dateTime = new Intl.DateTimeFormat("es-BO", {
  timeZone: "America/La_Paz",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export const formatDateTime = (date: Date) => dateTime.format(date);
export const formatSaleNumber = (number: number) => String(number).padStart(6, "0");
