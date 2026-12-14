<script lang="ts">
	import { onMount } from 'svelte';
	import { getLocale } from '$lib/paraglide/runtime';
	import { formatDateLong, formatDateTime } from '$lib/utils/date';

	interface Props {
		/** ISO timestamp */
		value: string;
	}

	let { value }: Props = $props();

	// The server cannot know the reader's time zone, so it renders the date alone and the browser adds the time.
	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});
</script>

<time datetime={value}>
	{mounted ? formatDateTime(value, getLocale()) : formatDateLong(value, getLocale())}
</time>
