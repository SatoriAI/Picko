<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { getLocale } from '$lib/paraglide/runtime';
	import { localizedPage } from '$lib/seo';
	import { GUIDE_IDS } from '$lib/guides';
	import caveatLatin from '@fontsource/caveat/files/caveat-latin-600-normal.woff2?url';
	import { ApiError, fetchJson } from '$lib/api/client';
	import {
		PageLayout,
		SeoHead,
		GuideCards,
		NameSlips,
		RibbonDivider,
		Card,
		Input,
		Select,
		FormLabel,
		FormError,
		Button
	} from '$lib/components';

	let eventName = $state('');
	let maxAmount = $state('');
	let currency = $state<'PLN' | 'USD' | 'EUR'>('PLN');
	let eventDate = $state('');
	let registrationDeadline = $state('');
	let isSubmitting = $state(false);

	// Form validation errors
	let errors = $state<{
		eventName?: string;
		maxAmount?: string;
		registrationDeadline?: string;
		form?: string;
	}>({});

	// Currency options for select
	const currencyOptions: Array<{ value: 'PLN' | 'USD' | 'EUR'; label: string }> = [
		{ value: 'PLN', label: 'PLN' },
		{ value: 'USD', label: 'USD' },
		{ value: 'EUR', label: 'EUR' }
	];

	// The form sits below "How it works", out of sight on a phone's first screen: bring it into view and put the
	// cursor in its first field, so the next keystroke names the event.
	function startCreating() {
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		document
			.getElementById('create')
			?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
		document.getElementById('eventName')?.focus({ preventScroll: true });
	}

	function validateForm(): boolean {
		const newErrors: typeof errors = {};

		// Validate event name
		if (!eventName.trim()) {
			newErrors.eventName = m.validation_event_name_required();
		}

		// Validate max amount (if provided)
		const maxAmountRaw = String(maxAmount ?? '');
		const maxAmountValue = maxAmountRaw.trim() ? Number(maxAmountRaw) : null;
		if (maxAmountValue !== null && (!Number.isFinite(maxAmountValue) || maxAmountValue <= 0)) {
			newErrors.maxAmount = m.validation_max_amount_invalid();
		}

		// Validate deadline
		if (!registrationDeadline) {
			newErrors.registrationDeadline = m.validation_deadline_required();
		} else {
			const deadlineDate = new Date(registrationDeadline);
			if (deadlineDate <= new Date()) {
				newErrors.registrationDeadline = m.validation_deadline_future();
			}
		}

		errors = newErrors;
		return Object.keys(newErrors).length === 0;
	}

	async function handleSubmit() {
		if (!validateForm()) {
			return;
		}

		const maxAmountRaw = String(maxAmount ?? '');
		const maxAmountValue = maxAmountRaw.trim() ? Number(maxAmountRaw) : null;

		isSubmitting = true;
		errors = {};

		try {
			const created = await fetchJson<{ view_token: string }>('/api/event', {
				method: 'POST',
				body: JSON.stringify({
					name: eventName.trim(),
					max_amount: maxAmountValue,
					date: eventDate || null,
					currency: maxAmountValue === null ? null : currency,
					registration_deadline: new Date(registrationDeadline).toISOString()
				})
			});

			// The organizer starts on the event page: it holds the invite link, and from there they can join too.
			await goto(resolve(`/event/${created.view_token}`), { state: { created: true } });
		} catch (err) {
			console.error('Create event request failed', err);
			// Only a rejected payload means a field needs fixing; anything else is ours or the network's.
			errors = {
				form:
					err instanceof ApiError && err.status === 422 ? m.validation_error() : m.create_failed()
			};
		} finally {
			isSubmitting = false;
		}
	}

	// Search engines get one URL per language for the homepage; `/` redirects visitors to theirs.
	const structuredData = [
		// Google takes the site name it shows in results from this; without it a new domain shows as "picko.world".
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: m.app_name(),
			alternateName: page.url.host,
			url: `${page.url.origin}/`
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: m.app_name(),
			url: localizedPage(page.url.origin, '/', getLocale()),
			description: m.seo_description(),
			inLanguage: getLocale(),
			applicationCategory: 'LifestyleApplication',
			operatingSystem: 'Any',
			isAccessibleForFree: true,
			offers: { '@type': 'Offer', price: '0', priceCurrency: getLocale() === 'pl' ? 'PLN' : 'USD' }
		}
	];

	const steps = [
		{ step: 1, title: () => m.step1_title(), desc: () => m.step1_desc() },
		{ step: 2, title: () => m.step2_title(), desc: () => m.step2_desc() },
		{ step: 3, title: () => m.step3_title(), desc: () => m.step3_desc() }
	];

	// Answered from what the backend does; change these when the draw or registration rules change.
	const faqs = [
		{ id: 'free', question: () => m.faq_free_q(), answer: () => m.faq_free_a() },
		{ id: 'account', question: () => m.faq_account_q(), answer: () => m.faq_account_a() },
		{ id: 'draw', question: () => m.faq_draw_q(), answer: () => m.faq_draw_a() },
		{ id: 'budget', question: () => m.faq_budget_q(), answer: () => m.faq_budget_a() },
		{ id: 'results', question: () => m.faq_results_q(), answer: () => m.faq_results_a() },
		{ id: 'late', question: () => m.faq_late_q(), answer: () => m.faq_late_a() }
	];
</script>

<SeoHead route="/" title={m.seo_title()} description={m.seo_description()} {structuredData} />

<svelte:head>
	<!-- The name slips in the hero are set in Caveat; found only through the CSS, it arrived after first paint and moved
	     the whole drawing (Lighthouse CLS 0.083 on /pl). -->
	<link rel="preload" href={caveatLatin} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<PageLayout>
	<!-- Hero: the pitch on the left, a draw you can play with on the right. -->
	<section
		class="mx-auto grid max-w-5xl items-center gap-10 pt-10 pb-16 sm:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-6"
	>
		<div>
			<!-- The kicker sits inside the h1, so the heading search engines weigh most names what the page is for. -->
			<h1
				class="mb-6 font-display text-5xl leading-[1.02] font-semibold tracking-tight text-ink sm:text-6xl lg:text-7xl dark:text-white"
			>
				<span
					class="mb-3 block -rotate-2 font-hand text-2xl leading-normal font-semibold tracking-normal text-pine sm:text-3xl dark:text-emerald-400"
				>
					{m.hero_kicker()}
				</span>
				{m.hero_title_start()}
				<em class="font-medium text-cranberry dark:text-rose-400">{m.hero_title_em()}</em>
			</h1>
			<p class="mb-8 max-w-lg text-lg leading-relaxed text-ink/75 dark:text-slate-300">
				{m.hero_description()}
			</p>
			<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
				<div class="sm:w-auto">
					<Button size="lg" onclick={startCreating}>{m.hero_cta()}</Button>
				</div>
				<p class="max-w-56 text-sm leading-snug text-ink/60 dark:text-slate-400">
					{m.hero_fine_print()}
				</p>
			</div>
		</div>
		<NameSlips />
	</section>

	<!-- How it works beside the form itself, written out like a tag to fill in; on wide screens the steps sit level with the tag's middle. -->
	<RibbonDivider class="mx-auto max-w-5xl" />
	<section class="py-14">
		<div class="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_420px] lg:items-center lg:gap-16">
			<div>
				<h2 class="mb-8 font-display text-3xl font-semibold text-ink lg:text-4xl dark:text-white">
					{m.how_it_works_title()}
				</h2>
				<ol class="flex flex-col">
					{#each steps as s (s.step)}
						<li
							class="grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-ink/10 py-6 first:pt-0 last:border-b-0 dark:border-slate-700"
						>
							<span
								class="font-display text-5xl leading-none font-medium text-cranberry italic dark:text-rose-400"
								aria-hidden="true">{s.step}</span
							>
							<div>
								<h3 class="mb-1.5 font-display text-xl font-semibold text-ink dark:text-white">
									{s.title()}
								</h3>
								<p class="leading-relaxed text-ink/70 dark:text-slate-400">{s.desc()}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>

			<!-- scroll-mt keeps the tag's string clear of the sticky header when the hero button scrolls here. -->
			<div id="create" class="relative mt-6 scroll-mt-32 lg:mt-0">
				<!-- The string the tag hangs from. -->
				<span
					class="absolute -top-6 left-1/2 h-10 w-0.5 -translate-x-1/2 bg-kraft"
					aria-hidden="true"
				></span>
				<Card class="relative pt-10 sm:pt-12">
					<span
						class="absolute top-3 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-ink/70 bg-paper dark:border-slate-500 dark:bg-slate-900"
						aria-hidden="true"
					></span>
					<h2 class="mb-6 text-center font-display text-2xl font-semibold text-ink dark:text-white">
						{m.form_title()}
					</h2>

					<!-- Form-level error -->
					{#if errors.form}
						<div
							class="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400"
						>
							{errors.form}
						</div>
					{/if}

					<form
						onsubmit={(e) => {
							e.preventDefault();
							handleSubmit();
						}}
					>
						<div class="mb-4">
							<FormLabel for="eventName">{m.label_event_name()}</FormLabel>
							<Input
								id="eventName"
								bind:value={eventName}
								placeholder={m.placeholder_event_name()}
								error={!!errors.eventName}
							/>
							<FormError message={errors.eventName} />
						</div>

						<div class="mb-4">
							<FormLabel for="maxAmount" optional={m.label_max_amount_optional()}>
								{m.label_max_amount()}
							</FormLabel>
							<div class="flex">
								<Input
									type="number"
									id="maxAmount"
									bind:value={maxAmount}
									placeholder={m.placeholder_max_amount()}
									min="1"
									error={!!errors.maxAmount}
									class="no-number-spin rounded-r-none border-r-0"
								/>
								<Select
									id="currency"
									bind:value={currency}
									options={currencyOptions}
									aria-label="Currency"
									class="w-[120px] rounded-l-none border-l-0"
								/>
							</div>
							<FormError message={errors.maxAmount} />
						</div>

						<div class="mb-4">
							<FormLabel for="eventDate" optional={m.label_date_optional()}>
								{m.label_date()}
							</FormLabel>
							<Input type="date" id="eventDate" bind:value={eventDate} />
						</div>

						<div class="mb-4">
							<FormLabel for="registrationDeadline">{m.label_deadline()}</FormLabel>
							<Input
								type="datetime-local"
								id="registrationDeadline"
								bind:value={registrationDeadline}
								error={!!errors.registrationDeadline}
							/>
							{#if errors.registrationDeadline}
								<FormError message={errors.registrationDeadline} />
							{:else}
								<span class="mt-1.5 block text-xs text-slate-500 dark:text-slate-400">
									{m.label_deadline_hint()}
								</span>
							{/if}
						</div>

						<Button type="submit" disabled={isSubmitting}>
							{isSubmitting ? m.creating() : m.button_create()}
						</Button>
					</form>
				</Card>
			</div>
		</div>
	</section>

	<!-- Answers stay in the HTML while collapsed, so search engines read them all. -->
	<RibbonDivider class="mx-auto max-w-5xl" />
	<section
		class="mx-auto grid max-w-5xl gap-8 py-14 lg:grid-cols-[1fr_2fr] lg:gap-16"
		aria-labelledby="faq-title"
	>
		<h2
			id="faq-title"
			class="font-display text-3xl font-semibold text-ink lg:text-4xl dark:text-white"
		>
			{m.faq_title()}
		</h2>
		<div class="border-t border-ink/15 dark:border-slate-700">
			{#each faqs as faq (faq.id)}
				<details class="group border-b border-ink/15 dark:border-slate-700">
					<summary
						class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden"
					>
						<h3 class="font-display text-lg font-medium text-ink dark:text-white">
							{faq.question()}
						</h3>
						<span
							class="shrink-0 font-display text-2xl leading-none text-cranberry transition-transform group-open:rotate-45 motion-reduce:transition-none dark:text-rose-400"
							aria-hidden="true">+</span
						>
					</summary>
					<p class="max-w-prose pb-6 leading-relaxed text-ink/75 dark:text-slate-300">
						{faq.answer()}
					</p>
				</details>
			{/each}
		</div>
	</section>

	<RibbonDivider class="mx-auto max-w-5xl" />
	<section
		class="mx-auto grid max-w-5xl gap-8 pt-14 lg:grid-cols-[1fr_2fr] lg:gap-16"
		aria-labelledby="guides-title"
	>
		<div>
			<h2
				id="guides-title"
				class="mb-3 font-display text-3xl font-semibold text-ink lg:text-4xl dark:text-white"
			>
				{m.guides_title()}
			</h2>
			<p class="text-ink/70 dark:text-slate-400">{m.guides_intro()}</p>
		</div>
		<GuideCards ids={GUIDE_IDS} />
	</section>
</PageLayout>

<style>
	/* Remove number input arrows (spinners) for max amount. */
	:global(input.no-number-spin::-webkit-outer-spin-button),
	:global(input.no-number-spin::-webkit-inner-spin-button) {
		-webkit-appearance: none;
		margin: 0;
	}

	:global(input.no-number-spin) {
		appearance: textfield;
		-moz-appearance: textfield;
	}
</style>
