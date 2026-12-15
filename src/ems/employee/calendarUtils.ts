const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export interface CalendarCell {
  date: Date;
  inMonth: boolean;
  ymd: string;
}

export function buildMonthGrid(year: number, monthIndex: number): CalendarCell[] {
  const first = new Date(year, monthIndex, 1);
  const pad = first.getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: CalendarCell[] = [];
  const prevLast = new Date(year, monthIndex, 0).getDate();
  for (let i = pad - 1; i >= 0; i--) {
    const date = new Date(year, monthIndex - 1, prevLast - i);
    cells.push({ date, inMonth: false, ymd: formatYmd(date) });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, monthIndex, d);
    cells.push({ date, inMonth: true, ymd: formatYmd(date) });
  }
  let nextDay = 1;
  while (cells.length % 7 !== 0) {
    const date = new Date(year, monthIndex + 1, nextDay++);
    cells.push({ date, inMonth: false, ymd: formatYmd(date) });
  }
  while (cells.length < 42) {
    const date = new Date(year, monthIndex + 1, nextDay++);
    cells.push({ date, inMonth: false, ymd: formatYmd(date) });
  }
  return cells;
}

export { DOW };