<script lang="ts">
	import { getLocale, setLocale, type Locale } from '$lib/paraglide/runtime';

	const locales: Array<{ code: Locale; flag: string; label: string }> = [
		{ code: 'en', flag: '🇬🇧', label: 'English' },
		{ code: 'pl', flag: '🇵🇱', label: 'Polski' }
	];

	let currentLocale = $derived(getLocale());
</script>

<div
	class="flex items-center gap-1 rounded-xl border border-ink/15 bg-card p-1 transition-colors dark:border-slate-700 dark:bg-slate-800"
>
	{#each locales as { code, flag, label } (code)}
		<button
			type="button"
			class="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all {currentLocale ===
			code
				? 'bg-ink text-paper dark:bg-slate-200 dark:text-slate-900'
				: 'text-ink/60 hover:bg-paper hover:text-ink dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-200'}"
			onclick={() => setLocale(code)}
		>
			<span>{flag}</span>
			<span class="hidden sm:inline">{label}</span>
		</button>
	{/each}
</div>
