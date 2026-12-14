<script lang="ts">
	import '@fontsource-variable/outfit';
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/fraunces/wght-italic.css';
	import '@fontsource/caveat/600.css';
	import outfitLatin from '@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2?url';
	import frauncesLatin from '@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2?url';
	import './layout.css';
	import { browser } from '$app/environment';
	import { darkMode } from '$lib/stores/theme';

	let { children } = $props();

	$effect(() => {
		if (!browser) return;
		document.documentElement.classList.toggle('dark', $darkMode);
		// The browser bar matches the header: paper or slate-900, as set first in app.html.
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute('content', $darkMode ? '#0f172a' : '#f6f0e4');
	});
</script>

<svelte:head>
	<!-- Every page draws its text in Outfit, so fetch it with the HTML rather than after the CSS is parsed. Polish
	     pages also need the latin-ext file, which the browser discovers through unicode-range. -->
	<link rel="preload" href={outfitLatin} as="font" type="font/woff2" crossorigin="anonymous" />
	<!-- The header wordmark, and on the homepage the h1, are set in Fraunces: fetch it early too, so they don't
	     first paint in Georgia and jump. -->
	<link rel="preload" href={frauncesLatin} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{@render children()}
