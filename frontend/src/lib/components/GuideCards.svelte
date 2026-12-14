<script lang="ts">
	import { getLocale, localizeHref } from '$lib/paraglide/runtime';
	import { GUIDES, guideRoute, type GuideId } from '$lib/guides';

	interface Props {
		/** Shown under an h2, so each card's title is an h3. */
		ids: GuideId[];
	}

	let { ids }: Props = $props();

	const guides = $derived(GUIDES[getLocale()]);
</script>

<ul class="border-t border-ink/15 dark:border-slate-700">
	{#each ids as id (id)}
		<li class="border-b border-ink/15 dark:border-slate-700">
			<a
				href={localizeHref(guideRoute(id))}
				class="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-5"
			>
				<h3
					class="font-display text-lg font-medium text-ink decoration-cranberry decoration-2 underline-offset-4 group-hover:underline dark:text-white dark:decoration-rose-400"
				>
					{guides[id].title}
				</h3>
				<span
					class="row-span-2 text-xl text-cranberry transition-transform group-hover:translate-x-1 motion-reduce:transition-none dark:text-rose-400"
					aria-hidden="true">→</span
				>
				<p class="mt-1 text-sm leading-relaxed text-ink/65 dark:text-slate-400">
					{guides[id].summary}
				</p>
			</a>
		</li>
	{/each}
</ul>
