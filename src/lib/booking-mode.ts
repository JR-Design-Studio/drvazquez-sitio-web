/**
 * AGENDA_PRUEBA=1 books without paying, to try the whole flow on this computer.
 * It never works in a production build, so nobody can book for free online.
 */
export const isTestBooking = () =>
  process.env.NODE_ENV !== "production" && process.env.AGENDA_PRUEBA === "1";
