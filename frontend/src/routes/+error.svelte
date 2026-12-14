<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { page } from '$app/state';
	import { localizeHref } from '$lib/paraglide/runtime';
	import { PageLayout, Card, ActionLink } from '$lib/components';

	const notFound = $derived(page.status === 404);
	const title = $derived(notFound ? m.error_not_found_title() : m.error_generic_title());
</script>

<svelte:head>
	<title>{title} | {m.app_name()}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<PageLayout>
	<section class="py-12 sm:py-16">
		<Card class="mx-auto max-w-md text-center">
			<p class="mb-2 font-display text-6xl font-medium text-cranberry italic dark:text-rose-400">
				{page.status}
			</p>
			<h1 class="mb-3 font-display text-2xl font-semibold text-ink dark:text-white">
				{title}
			</h1>
			<p class="mb-6 text-ink/60 dark:text-slate-400">
				{notFound ? m.error_not_found_desc() : m.error_generic_desc()}
			</p>
			<!-- This language's homepage directly: following `/` client-side would skip the redirect and stay on `/`. -->
			<ActionLink href={localizeHref('/')} external={false}>{m.admin_back_home()}</ActionLink>
		</Card>
	</section>
</PageLayout>
