export type JourneyPeriod = { start: string; end: string | null };

/** Years are equally spaced; months divide a year into twelve equal parts. */
export function yearPoint(date: string, inclusiveEnd = false): number {
  const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(date);
  if (!match) throw new Error(`Invalid timeline date: ${date}`);
  const year = Number(match[1]);
  if (!match[2]) return year;
  const month = Number(match[2]);
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const day = match[3] ? Number(match[3]) : 1;
  if (month < 1 || month > 12 || day < 1 || day > days) {
    throw new Error(`Invalid timeline date: ${date}`);
  }
  // An end month covers the whole named month (Nov–Apr = six months).
  // Year-only dates use year boundaries (2019–2024 = five year units).
  const part = match[3]
    ? (day - 1 + Number(inclusiveEnd)) / days
    : Number(inclusiveEnd);
  return year + (month - 1 + part) / 12;
}

export function periodRange(period: JourneyPeriod, today: string) {
  const start = yearPoint(period.start);
  const end = period.end ? yearPoint(period.end, true) : yearPoint(today);
  if (end < start) throw new Error("A timeline period ends before it starts");
  return { start, end, ongoing: period.end === null };
}

export function rangePosition(
  start: number,
  end: number,
  min: number,
  max: number,
  reversed: boolean,
) {
  if (max <= min || start < min || end > max || end < start) {
    throw new Error("Timeline range is outside its scale");
  }
  const width = ((end - start) / (max - min)) * 100;
  const left = ((reversed ? max - end : start - min) / (max - min)) * 100;
  return { left, width };
}

export function durationLabel(
  start: number,
  end: number,
  language: "nl" | "en",
) {
  const months = Math.floor((end - start) * 12 + 1e-8);
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  if (!months) return language === "nl" ? "< 1 maand" : "< 1 month";
  const parts: string[] = [];
  if (years)
    parts.push(
      language === "nl"
        ? `${years} jaar`
        : `${years} ${years === 1 ? "year" : "years"}`,
    );
  if (remainder)
    parts.push(language === "nl" ? `${remainder} mnd` : `${remainder} mo`);
  return parts.join(" · ");
}
