const month = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const monthNumber = (yearMonth: string): number => {
  const date = new Date(`${yearMonth}-01`);
  return date.getUTCFullYear() * 12 + date.getUTCMonth();
};

const counted = (count: number, unit: string): readonly string[] =>
  count === 0 ? [] : [`${count} ${unit}${count === 1 ? '' : 's'}`];

const length = (from: string, to: string): string => {
  const months = monthNumber(to) - monthNumber(from) + 1;
  return [...counted(Math.floor(months / 12), 'yr'), ...counted(months % 12, 'mo')].join(
    ' ',
  );
};

export const period = (from: string, to?: string, today?: string): string => {
  const start = month.format(new Date(`${from}-01`));
  const end = to === undefined ? 'present' : month.format(new Date(`${to}-01`));
  const last = to ?? today;
  const range = `${start} to ${end}`;
  return last === undefined ? range : `${range} · ${length(from, last)}`;
};
