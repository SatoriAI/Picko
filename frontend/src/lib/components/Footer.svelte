<script lang="ts">
	import { GitHubIcon } from './icons';
	import RibbonDivider from './RibbonDivider.svelte';
	import * as m from '$lib/paraglide/messages';
	import { BUY_ME_A_COFFEE_URL } from '$lib/constants';
</script>

<footer class="px-4 pb-8 transition-colors sm:px-6">
	<RibbonDivider bow={false} class="mx-auto mb-8 max-w-5xl" />
	<div
		class="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left"
	>
		<p class="text-sm text-ink/60 dark:text-slate-400">
			{m.footer_copyright({ year: String(new Date().getFullYear()), name: 'Dawid Hanrahan' })}
		</p>
		<div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
			<a
				href={BUY_ME_A_COFFEE_URL}
				target="_blank"
				rel="noopener noreferrer"
				class="text-sm font-medium text-ink/60 transition-colors hover:text-cranberry dark:text-slate-400"
			>
				<span aria-hidden="true">☕</span>
				{m.footer_coffee()}
			</a>
			<a
				href="https://dawidhanrahan.com"
				target="_blank"
				rel="noopener noreferrer"
				class="text-sm font-medium text-ink/60 transition-colors hover:text-cranberry dark:text-slate-400"
			>
				dawidhanrahan.com
			</a>
			<a
				href="https://github.com/dawidhanrahan"
				target="_blank"
				rel="noopener noreferrer"
				class="text-ink/60 transition-colors hover:text-cranberry dark:text-slate-400"
				aria-label="GitHub"
			>
				<GitHubIcon />
			</a>
		</div>
	</div>
</footer>
