const newYorkDay = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York' });

export const isToday = (time: Date | number) =>
  newYorkDay.format(time) === newYorkDay.format(Date.now());
