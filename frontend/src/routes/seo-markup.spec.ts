import { describe, expect, it, vi } from 'vitest';
import { render } from 'svelte/server';
import { overwriteGetLocale, type Locale } from '$lib/paraglide/runtime';
import LanguageSwitcher from '$lib/components/LanguageSwitcher.svelte';
import Home from './+page.svelte';

// The markup crawlers read, rendered on the server. $app/state is SvelteKit's, so the page URL is supplied here.
const url = vi.hoisted(() => ({ current: new URL('https://picko.example/') }));
vi.mock('$app/state', () => ({
	page: {
		get url() {
			return url.current;
		}
	}
}));

function renderAt(path: string, locale: Locale, component: typeof Home) {
	url.current = new URL(path, 'https://picko.example');
	overwriteGetLocale(() => locale);
	const { head, body } = render(component);
	return head + body;
}

function structuredData(html: string): Array<Record<string, unknown>> {
	return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(
		(match) => [JSON.parse(match[1])].flat()
	);
}

describe('language switcher', () => {
	it.each([
		['/pl', 'pl', { en: '/en', pl: '/pl' }],
		[
			'/en/secret-santa-at-work',
			'en',
			{ en: '/en/secret-santa-at-work', pl: '/pl/mikolajki-w-pracy' }
		]
	] as const)('on %s links to the page in each language', (path, locale, hrefs) => {
		const html = renderAt(path, locale, LanguageSwitcher);
		for (const [code, href] of Object.entries(hrefs)) {
			expect(html).toContain(`href="${href}" hreflang="${code}"`);
		}
	});
});

describe('homepage structured data', () => {
	it.each([
		['/pl', 'pl', 'PLN'],
		['/en', 'en', 'USD']
	] as const)('on %s (%s) names the site and prices the app in %s', (path, locale, currency) => {
		const nodes = structuredData(renderAt(path, locale, Home));
		expect(nodes.find((node) => node['@type'] === 'WebSite')).toMatchObject({
			name: 'Picko',
			url: 'https://picko.example/'
		});
		expect(nodes.find((node) => node['@type'] === 'WebApplication')).toMatchObject({
			offers: { price: '0', priceCurrency: currency }
		});
	});
});
