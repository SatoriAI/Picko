<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { formatDateLong } from '$lib/utils/date';
	import { BUY_ME_A_COFFEE_URL, DEFAULT_CURRENCY } from '$lib/constants';
	import Button from '../Button.svelte';
	import Card from '../Card.svelte';
	import Confetti from './Confetti.svelte';
	import RibbonDivider from '../RibbonDivider.svelte';
	import WishlistDisplay from './WishlistDisplay.svelte';

	interface Props {
		/**
		 * Name of the person viewing this reveal (the giver).
		 */
		giverName: string;
		/**
		 * Name of the person to gift (the receiver).
		 */
		receiverName: string;
		/**
		 * Receiver's wishlist (comma-separated).
		 */
		receiverWishlist: string | null;
		/**
		 * Event name for the badge.
		 */
		eventName: string;
		/**
		 * Event date (optional).
		 */
		eventDate?: string | null;
		/**
		 * Max amount/budget (optional).
		 */
		maxAmount?: number | null;
		/**
		 * Currency (optional).
		 */
		currency?: string | null;
	}

	let {
		giverName,
		receiverName,
		receiverWishlist,
		eventName,
		eventDate = null,
		maxAmount = null,
		currency = null
	}: Props = $props();

	// Reveal animation state
	let isRevealed = $state(false);
	let isShaking = $state(false);
	let showConfetti = $state(false);

	function handleReveal() {
		// Not disabled while the box shakes: a disabled button fades and shows a "not allowed" cursor, which reads as
		// a refused click. A second click during the shake is ignored instead.
		if (isShaking) return;
		isShaking = true;

		setTimeout(() => {
			isShaking = false;
			isRevealed = true;
			showConfetti = true;

			// Hide confetti after animation
			setTimeout(() => {
				showConfetti = false;
			}, 4000);
		}, 800);
	}
</script>

<div class="flex flex-col items-center">
	<!-- The event's name, written on like the homepage's kicker. -->
	<p
		class="mb-12 -rotate-2 text-center font-hand text-2xl text-pine sm:text-3xl dark:text-emerald-400"
	>
		{eventName}
	</p>

	<!-- Main reveal area -->
	<div class="relative w-full max-w-md">
		<Confetti show={showConfetti} />

		{#if !isRevealed}
			<!-- Pre-reveal: Gift box -->
			<div class="flex flex-col items-center">
				<!-- A box wrapped in cranberry paper and tied with kraft ribbon. -->
				<div
					class="gift-box relative mb-10 h-44 w-44 rounded-lg border-2 border-ink bg-cranberry shadow-[6px_6px_0_0_var(--color-ink)] dark:border-rose-300 dark:bg-rose-700 dark:shadow-[6px_6px_0_0_rgb(0_0_0/0.6)] {isShaking
						? 'animate-shake'
						: 'animate-float'}"
					aria-hidden="true"
				>
					<span class="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[#e3c596]"></span>
					<span class="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-[#e3c596]"></span>
					<!-- The bow: two loops and a knot, sitting on the lid. -->
					<span
						class="absolute -top-7 left-1/2 h-9 w-12 -translate-x-[95%] -rotate-12 rounded-[50%] border-[5px] border-[#e3c596]"
					></span>
					<span
						class="absolute -top-7 left-1/2 h-9 w-12 -translate-x-[5%] rotate-12 rounded-[50%] border-[5px] border-[#e3c596]"
					></span>
					<span
						class="absolute -top-2 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-kraft ring-2 ring-ink/30"
					></span>
				</div>

				<!-- Greeting -->
				<h1
					class="mb-3 text-center font-display text-3xl font-semibold text-ink sm:text-4xl dark:text-white"
				>
					{m.join_greeting({ name: giverName })}
				</h1>
				<p class="mb-8 text-center text-ink/70 dark:text-slate-400">
					{m.join_ready_question()}
				</p>

				<Button size="lg" block={false} onclick={handleReveal}>
					{m.join_reveal_button()}
				</Button>
			</div>
		{:else}
			<!-- Post-reveal: Show assignment -->
			<div class="flex flex-col items-center">
				<!-- The big reveal card -->
				<Card class="w-full animate-scale-in p-8 text-center">
					<p class="mb-2 text-sm tracking-wide text-ink/60 uppercase dark:text-slate-400">
						{m.join_you_are_gifting()}
					</p>
					<h2
						class="mb-4 font-hand text-5xl leading-tight font-semibold break-words text-cranberry sm:text-6xl dark:text-rose-400"
					>
						{receiverName}
					</h2>

					<RibbonDivider class="my-6" />

					<!-- Event details -->
					<div class="space-y-3 text-sm">
						{#if eventDate}
							<div class="flex items-center justify-center gap-2 text-ink/75 dark:text-slate-300">
								<span>📅</span>
								<span>
									{m.join_event_date()}:
									<strong>{formatDateLong(eventDate, getLocale())}</strong>
								</span>
							</div>
						{/if}
						{#if maxAmount}
							<div class="flex items-center justify-center gap-2 text-ink/75 dark:text-slate-300">
								<span>💰</span>
								<span>
									{m.join_budget()}:
									<strong>{maxAmount} {currency ?? DEFAULT_CURRENCY}</strong>
								</span>
							</div>
						{/if}
					</div>

					<!-- Wishlist -->
					{#if receiverWishlist}
						<div class="mt-6">
							<WishlistDisplay wishlist={receiverWishlist} />
						</div>
					{/if}
				</Card>

				<!-- Secret reminder -->
				<p class="mt-6 flex items-center gap-2 text-center text-sm text-ink/60 dark:text-slate-400">
					<span aria-hidden="true">🤫</span>
					{m.join_keep_secret()}
				</p>

				<!-- Asked only once the box is open: the person has what they came for, so it reads as thanks, not a toll. -->
				<p class="mt-3 max-w-sm text-center text-xs text-ink/60 dark:text-slate-400">
					{m.reveal_coffee_lead()}
					<!-- One unbreakable unit, so the cup never wraps onto a line of its own. -->
					<span class="whitespace-nowrap">
						<a
							href={BUY_ME_A_COFFEE_URL}
							target="_blank"
							rel="noopener noreferrer"
							class="underline decoration-ink/30 underline-offset-2 transition-colors hover:text-cranberry dark:decoration-slate-600"
							>{m.reveal_coffee_link()}</a
						>
						<span aria-hidden="true">☕</span>
					</span>
				</p>
			</div>
		{/if}
	</div>
</div>

<style>
	/* Floating animation for the gift box */
	@keyframes float {
		0%,
		100% {
			transform: translateY(0px);
		}
		50% {
			transform: translateY(-10px);
		}
	}

	.animate-float {
		animation: float 3s ease-in-out infinite;
	}

	@media (prefers-reduced-motion: reduce) {
		.animate-float,
		.animate-shake {
			animation: none;
		}
	}

	/* Shake animation */
	@keyframes shake {
		0%,
		100% {
			transform: translateX(0) rotate(0deg);
		}
		10%,
		30%,
		50%,
		70%,
		90% {
			transform: translateX(-5px) rotate(-2deg);
		}
		20%,
		40%,
		60%,
		80% {
			transform: translateX(5px) rotate(2deg);
		}
	}

	.animate-shake {
		animation: shake 0.8s ease-in-out;
	}

	/* Scale in for the card */
	@keyframes scale-in {
		0% {
			transform: scale(0.8);
			opacity: 0;
		}
		100% {
			transform: scale(1);
			opacity: 1;
		}
	}

	:global(.animate-scale-in) {
		animation: scale-in 0.4s ease-out 0.2s forwards;
		opacity: 0;
	}
</style>
