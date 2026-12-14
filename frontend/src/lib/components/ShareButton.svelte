<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { onMount } from 'svelte';
	import Button from './Button.svelte';

	interface Props {
		url: string;
		title: string;
	}

	let { url, title }: Props = $props();

	// Mostly phones have a share sheet; elsewhere the copy button beside this one does the job.
	let canShare = $state(false);
	onMount(() => {
		canShare = typeof navigator.share === 'function';
	});

	async function handleShare() {
		try {
			await navigator.share({ title, url });
		} catch (err) {
			// Closing the share sheet rejects too, and that is not a failure.
			if (!(err instanceof DOMException && err.name === 'AbortError')) {
				console.error('Share failed', err);
			}
		}
	}
</script>

{#if canShare}
	<Button variant="outline" onclick={handleShare}>{m.share_button()}</Button>
{/if}
