const relativeTimeFormat = new Intl.RelativeTimeFormat("en", {
  numeric: "auto",
});

const absoluteDateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

const RELATIVE_UNITS = [
  ["year", 60 * 60 * 24 * 365],
  ["month", 60 * 60 * 24 * 30],
  ["day", 60 * 60 * 24],
  ["hour", 60 * 60],
  ["minute", 60],
  ["second", 1],
];

export const formatRelativeDate = (epochSeconds, now = Date.now()) => {
  const diffSeconds = (epochSeconds * 1000 - now) / 1000;

  for (const [unit, secondsPerUnit] of RELATIVE_UNITS) {
    if (Math.abs(diffSeconds) >= secondsPerUnit || unit === "second") {
      return relativeTimeFormat.format(
        Math.trunc(diffSeconds / secondsPerUnit),
        unit,
      );
    }
  }
};

export const formatAbsoluteDate = (epochSeconds) =>
  absoluteDateFormat.format(new Date(epochSeconds * 1000));

export const toIsoString = (epochSeconds) =>
  new Date(epochSeconds * 1000).toISOString();
