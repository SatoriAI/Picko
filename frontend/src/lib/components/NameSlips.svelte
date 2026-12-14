<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	// A pile of torn paper slips with a gift tag on top: what a draw looks like before Picko does it for you.
	// "Draw again" picks a new pair and nudges the slips, as if someone had stirred the hat.

	// Where each slip lies in the pile, in percent of the box, and its tilt in degrees. Hand-placed so the first
	// render is the same on the server and in the browser; only a click brings in randomness.
	const pile = [
		{ x: 2, y: 4, r: -8 },
		{ x: 58, y: 0, r: 6 },
		{ x: 0, y: 60, r: 5 },
		{ x: 60, y: 56, r: -7 },
		{ x: 20, y: 84, r: 3 },
		{ x: 56, y: 86, r: -3 }
	];

	// A translation may list fewer names than there are places in the pile, never more.
	const names = $derived(m.hero_demo_names().split(',').slice(0, pile.length));
	const canDraw = $derived(names.length >= 2);

	let nudges = $state(pile.map(() => ({ x: 0, y: 0, r: 0 })));
	let giver = $state(0);
	let receiver = $state(2);
	let draws = $state(0);

	function drawAgain() {
		const count = names.length;
		const nextGiver = Math.floor(Math.random() * count);
		let nextReceiver = Math.floor(Math.random() * (count - 1));
		if (nextReceiver >= nextGiver) nextReceiver += 1;
		giver = nextGiver;
		receiver = nextReceiver;
		nudges = pile.map(() => ({
			x: (Math.random() - 0.5) * 6,
			y: (Math.random() - 0.5) * 6,
			r: (Math.random() - 0.5) * 10
		}));
		draws += 1;
	}
</script>

<figure class="mx-auto w-full max-w-md" aria-label={m.hero_demo_label()}>
	<div class="relative aspect-[5/4] w-full" aria-hidden="true">
		{#each names as name, i (i)}
			{@const slip = pile[i]}
			<span
				class="slip absolute"
				style:left="{slip.x + nudges[i].x}%"
				style:top="{slip.y + nudges[i].y}%"
				style:rotate="{slip.r + nudges[i].r}deg"
			>
				<span
					class="slip-paper block bg-card py-1.5 pr-6 pl-4 font-hand text-2xl leading-none whitespace-nowrap text-ink sm:text-[1.7rem] dark:bg-slate-200"
				>
					{name}
				</span>
			</span>
		{/each}

		<!-- Re-created on every draw, so the tag drops onto the pile again. -->
		{#key draws}
			{#if canDraw && receiver < names.length}
				<div class="tag absolute top-[44%] left-1/2 w-max min-w-56">
					<svg
						class="absolute -top-14 left-1 h-16 w-24 overflow-visible text-kraft"
						viewBox="0 0 96 64"
						fill="none"
					>
						<path
							d="M22 62 C 14 40, 30 30, 20 14 S 40 -6, 70 4"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
						/>
					</svg>
					<div class="tag-card relative bg-[#e3c596] py-4 pr-5 pl-12 text-ink dark:bg-[#cfa96f]">
						<span
							class="absolute top-1/2 left-5 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-paper ring-2 ring-ink/20 dark:bg-slate-900"
						></span>
						<p class="font-hand text-2xl leading-none whitespace-nowrap">{names[giver]}</p>
						<!-- 80% is the least that keeps this small label at 4.5:1 on the darker dark-mode tag (70% gave 3.71). -->
						<p class="mt-1 text-[0.7rem] font-semibold tracking-[0.14em] uppercase opacity-80">
							{m.hero_demo_buys_for()}
						</p>
						<p
							class="mt-1 font-hand text-3xl leading-none whitespace-nowrap text-cranberry sm:text-4xl"
						>
							{names[receiver]}
						</p>
					</div>
				</div>
			{/if}
		{/key}
	</div>

	<figcaption class="mt-4 text-center">
		<!-- The pile above is hidden from screen readers; this line tells them the pair, and each new one. -->
		{#if canDraw && receiver < names.length}
			<p class="sr-only" aria-live="polite">
				{names[giver]}
				{m.hero_demo_buys_for()}
				{names[receiver]}
			</p>
		{/if}
		{#if canDraw}
			<button
				type="button"
				onclick={drawAgain}
				class="cursor-pointer font-hand text-2xl text-cranberry underline decoration-wavy decoration-1 underline-offset-4 hover:decoration-2 dark:text-rose-400"
			>
				<span aria-hidden="true">↻</span>
				{m.hero_demo_shuffle()}
			</button>
		{/if}
	</figcaption>
</figure>

<style>
	.slip {
		filter: drop-shadow(1px 2px 0 rgb(43 37 33 / 0.14));
		transition:
			left 0.5s cubic-bezier(0.3, 1.4, 0.5, 1),
			top 0.5s cubic-bezier(0.3, 1.4, 0.5, 1),
			rotate 0.5s cubic-bezier(0.3, 1.4, 0.5, 1);
	}

	/* The right edge is torn, the way a slip comes off a notebook page. */
	.slip-paper {
		clip-path: polygon(
			0 0,
			100% 0,
			96% 18%,
			100% 34%,
			95% 52%,
			99% 70%,
			95% 86%,
			100% 100%,
			0 100%
		);
	}

	.tag {
		translate: -50% -50%;
		rotate: -4deg;
		filter: drop-shadow(3px 4px 0 rgb(43 37 33 / 0.2));
		animation: tag-drop 0.45s cubic-bezier(0.3, 1.5, 0.5, 1) both;
	}

	/* A luggage-tag outline: square on the right, cut to a point on the left where the string goes through. */
	.tag-card {
		clip-path: polygon(13% 0, 100% 0, 100% 100%, 13% 100%, 0 50%);
	}

	@keyframes tag-drop {
		from {
			opacity: 0;
			transform: translateY(-18px) rotate(6deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.slip {
			transition: none;
		}

		.tag {
			animation: none;
		}
	}
</style>
