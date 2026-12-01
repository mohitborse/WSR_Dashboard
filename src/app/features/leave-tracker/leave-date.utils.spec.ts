import { workingDaysInMonth, workingDaysInRange } from './leave-date.utils';

describe('leave date utilities', () => {
  it('excludes Saturday and Sunday from a leave range', () => {
    expect(workingDaysInRange('2026-11-06', '2026-11-10')).toEqual([
      '2026-11-06',
      '2026-11-09',
      '2026-11-10',
    ]);
  });

  it('returns no dates for a weekend-only range', () => {
    expect(workingDaysInRange('2026-11-07', '2026-11-08')).toEqual([]);
  });

  it('returns only weekdays for a month', () => {
    const dates = workingDaysInMonth(new Date(2026, 10, 1));

    expect(dates.length).toBe(21);
    expect(dates.every((date) => date.getDay() !== 0 && date.getDay() !== 6)).toBeTrue();
  });
});
