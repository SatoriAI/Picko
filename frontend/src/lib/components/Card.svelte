<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id?: string;
		class?: string;
		children: Snippet;
	}

	let { id, class: className = '', children }: Props = $props();
</script>

<div
	{id}
	class="rounded-2xl border-2 border-ink/80 bg-card p-6 shadow-[6px_6px_0_0_rgb(43_37_33/0.12)] transition-colors sm:p-8 dark:border-slate-600 dark:bg-slate-800 dark:shadow-[6px_6px_0_0_rgb(0_0_0/0.35)] {className}"
>
	{@render children()}
</div>
