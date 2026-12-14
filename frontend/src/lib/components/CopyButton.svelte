<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { tick } from 'svelte';
	import { getFormFieldClasses } from './formFieldClasses';
	import { createFeedbackState } from '$lib/utils/feedback.svelte';
	import Button from './Button.svelte';
	import { CheckIcon, CopyIcon } from './icons';

	interface Props {
		/** The text to copy to clipboard */
		text: string;
		/** Duration in ms to show success state */
		feedbackDuration?: number;
		/** Button size */
		size?: 'sm' | 'md' | 'lg';
		/** Custom label (defaults to "Copy" / "Copied") */
		label?: string;
		/** Custom copied label */
		copiedLabel?: string;
		/** `primary` when copying is the main thing the page asks for */
		variant?: 'outline' | 'primary';
		/** Classes for the wrapper, e.g. `sm:flex-1` to grow in a row */
		class?: string;
		/** Id of a read-only field already showing `text`: a failed copy selects it instead of adding another */
		fallbackFor?: string;
	}

	let {
		text,
		feedbackDuration = 2500,
		size = 'md',
		label,
		copiedLabel,
		variant = 'outline',
		class: className = '',
		fallbackFor
	}: Props = $props();

	const messageId = $props.id();

	const copied = createFeedbackState(feedbackDuration);

	// In-app browsers and non-HTTPS pages often refuse the clipboard. The link may be the only way back to an
	// assignment, so a refusal shows it in a field the reader can select and copy by hand.
	let failed = $state(false);
	let fallbackField = $state<HTMLInputElement>();

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(text);
			failed = false;
			copied.trigger();
		} catch (err) {
			console.error('Failed to copy:', err);
			failed = true;
			await tick();
			const field = fallbackFor
				? (document.getElementById(fallbackFor) as HTMLInputElement | null)
				: fallbackField;
			field?.focus();
			field?.select();
		}
	}

	let displayLabel = $derived(label ?? m.admin_copy_link());
	let displayCopiedLabel = $derived(copiedLabel ?? m.admin_copied());
</script>

<div class="flex flex-col gap-2 {className}">
	<!-- The green confirmation is drawn on the outline style; on the stamp the label and icon say it. -->
	<Button
		{variant}
		{size}
		onclick={handleCopy}
		class={copied.active && variant === 'outline'
			? 'border-pine bg-pine/10 text-pine dark:border-emerald-400 dark:text-emerald-400'
			: ''}
	>
		{#if copied.active}
			<CheckIcon class="h-4 w-4" />
		{:else}
			<CopyIcon class="h-4 w-4" />
		{/if}
		<span>{copied.active ? displayCopiedLabel : displayLabel}</span>
	</Button>

	<!-- self-stretch: the field takes the whole width even where the button is kept small and centred. -->
	{#if failed && fallbackFor}
		<p role="alert" class="self-stretch text-left text-sm text-red-600 dark:text-red-400">
			{m.copy_failed_field()}
		</p>
	{:else if failed}
		<div class="self-stretch text-left">
			<p id={messageId} role="alert" class="mb-1.5 text-sm text-red-600 dark:text-red-400">
				{m.copy_failed()}
			</p>
			<input
				bind:this={fallbackField}
				readonly
				value={text}
				aria-label={m.copy_fallback_label()}
				aria-describedby={messageId}
				onfocus={(e) => e.currentTarget.select()}
				class={getFormFieldClasses('min-w-0 font-mono text-sm')}
			/>
		</div>
	{/if}
</div>
