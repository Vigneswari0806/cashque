// Display-only helper. Later, amounts will arrive from the database as strings.
export function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}
// Dates are stored as "YYYY-MM-DD" text. Parsing them as UTC and printing as UTC
// stops a date from shifting to the previous/next day in some timezones.
export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Today's date in the user's LOCAL timezone as "YYYY-MM-DD"
export function todayISO() {
  return new Date().toLocaleDateString("en-CA");
}

// Dates are stored as "YYYY-MM-DD" text. Parsing them as UTC and printing as UTC
// stops a date from shifting to the previous/next day in some timezones.
export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Today's date in the user's LOCAL timezone as "YYYY-MM-DD"
export function todayISO() {
  return new Date().toLocaleDateString("en-CA");
}
