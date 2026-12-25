const timeZone = 'America/New_York';
const newYorkDay = new Intl.DateTimeFormat('en-US', { timeZone });
const newYorkTime = new Intl.DateTimeFormat('en-US', {
  timeZone,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export const isToday = (time: Date | number) =>
  newYorkDay.format(time) === newYorkDay.format(Date.now());

export function isMarketHours(time: Date) {
  const clock = newYorkTime.format(time);
  return clock >= '09:30' && clock < '16:00';
}
