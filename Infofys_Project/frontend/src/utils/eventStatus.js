export const getEventStatus = (event) => {
  // normalize all dates to YYYY-MM-DD (local)
  console.log(event);
  const today = new Date().toISOString().split("T")[0];
  const start = event.eventStartDate;
  const end = event.eventEndDate;

  if (start > today) return "UPCOMING";
  if (start <= today && end >= today) return "ONGOING";
  return "COMPLETED";
};
