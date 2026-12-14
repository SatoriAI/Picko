import { beforeAll, describe, expect, it } from 'vitest';
import { formatDateTime } from './date';

// The output follows the reader's time zone, so the test pins one. Node picks up a change to TZ at runtime, and the
// function returned here puts the original back once the file's tests are done.
beforeAll(() => {
	const originalTimeZone = process.env.TZ;
	process.env.TZ = 'Europe/Warsaw';
	return () => {
		// Assigning undefined would store the string "undefined", an invalid zone that falls back to UTC.
		if (originalTimeZone === undefined) delete process.env.TZ;
		else process.env.TZ = originalTimeZone;
	};
});

describe('formatDateTime', () => {
	const deadline = '2026-12-17T17:30:00Z';

	it('gives the date, the local time and the time zone in English', () => {
		const text = formatDateTime(deadline, 'en');
		expect(text).toContain('December 17, 2026');
		expect(text).toContain('6:30');
		expect(text).toMatch(/PM/);
		expect(text).toMatch(/GMT\+1|CET/);
	});

	it('uses Polish month names and a 24-hour clock in Polish', () => {
		const text = formatDateTime(deadline, 'pl');
		expect(text).toContain('17 grudnia 2026');
		expect(text).toContain('18:30');
		expect(text).toMatch(/GMT\+1|CET/);
	});

	it('returns nothing for a value that is not a date', () => {
		expect(formatDateTime('not a date', 'en')).toBe('');
	});
});
