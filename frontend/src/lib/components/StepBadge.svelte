<script lang="ts">
	interface Props {
		step: number;
	}

	let { step }: Props = $props();
</script>

<!-- A numeral set in the heading's serif, the way the homepage numbers its steps. -->
<span
	class="w-6 shrink-0 font-display text-3xl leading-none font-medium text-cranberry italic dark:text-rose-400"
	aria-hidden="true">{step}</span
>
