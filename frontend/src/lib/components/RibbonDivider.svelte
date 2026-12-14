<script lang="ts">
	interface Props {
		/** Tie a bow in the middle; leave it off where a run of bows would be too many, as above the footer. */
		bow?: boolean;
		class?: string;
	}

	let { bow = true, class: className = '' }: Props = $props();
</script>

<!-- A length of ribbon between sections, in place of a ruled line. Purely decorative. -->
<div
	class="flex items-center text-cranberry dark:text-rose-500 {className}"
	role="presentation"
	aria-hidden="true"
>
	<span class="ribbon h-1.5 flex-1 rounded-full bg-current"></span>
	{#if bow}
		<svg class="-mx-1 h-9 w-16 shrink-0 overflow-visible" viewBox="0 0 64 36" fill="none">
			<!-- Two loops, two tails and the knot that holds them. -->
			<path
				d="M32 14 C 22 0, 4 2, 8 14 C 4 26, 22 28, 32 14 Z M32 14 C 42 0, 60 2, 56 14 C 60 26, 42 28, 32 14 Z"
				stroke="currentColor"
				stroke-width="3.5"
				stroke-linejoin="round"
			/>
			<path
				d="M30 17 L 22 33 M34 17 L 42 33"
				stroke="currentColor"
				stroke-width="4"
				stroke-linecap="round"
			/>
			<rect x="27" y="9" width="10" height="11" rx="3" fill="currentColor" />
		</svg>
	{/if}
	<span class="ribbon h-1.5 flex-1 rounded-full bg-current"></span>
</div>

<style>
	/* A satin sheen: a lighter line along the ribbon's top edge. */
	.ribbon {
		box-shadow: inset 0 1.5px 0 rgb(255 255 255 / 0.3);
	}
</style>
