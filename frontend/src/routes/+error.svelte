<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { page } from '$app/state';
	import { localizeHref } from '$lib/paraglide/runtime';
	import { PageLayout, ActionLink } from '$lib/components';

	const notFound = $derived(page.status === 404);
	const title = $derived(notFound ? m.error_not_found_title() : m.error_generic_title());
</script>

<svelte:head>
	<title>{title} | {m.app_name()}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<PageLayout>
	<!-- No card: the error sits on the page itself, like the reveal and the participant page. -->
	<section class="mx-auto max-w-md py-16 text-center sm:py-24">
		<p
			class="mb-2 font-display text-8xl leading-none font-medium text-cranberry italic sm:text-9xl dark:text-rose-400"
		>
			{page.status}
		</p>
		<h1 class="mb-3 font-display text-3xl font-semibold text-ink sm:text-4xl dark:text-white">
			{title}
		</h1>
		<p class="mb-8 text-ink/60 dark:text-slate-400">
			{notFound ? m.error_not_found_desc() : m.error_generic_desc()}
		</p>
		<!-- This language's homepage directly: following `/` client-side would skip the redirect and stay on `/`. -->
		<ActionLink href={localizeHref('/')} external={false}>{m.admin_back_home()}</ActionLink>
	</section>
</PageLayout>
