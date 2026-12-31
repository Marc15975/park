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

const isoDay = new Intl.DateTimeFormat("en-CA", { timeZone: "America/La_Paz" });

/** Fecha de hoy en La Paz como AAAA-MM-DD. */
export const todayInLaPaz = (now = new Date()) => isoDay.format(now);

/** AAAA-MM-DD a DD/MM/AAAA, sin pasar por zonas horarias. */
export const formatDay = (day: string) => day.split("-").reverse().join("/");
