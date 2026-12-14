<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getButtonClasses, type ButtonSize, type ButtonVariant } from './buttonClasses';

	interface Props {
		type?: 'button' | 'submit';
		variant?: ButtonVariant;
		size?: ButtonSize;
		/** Fill the container's width; by default primary and secondary do. */
		block?: boolean;
		onclick?: () => void;
		disabled?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		type = 'button',
		variant = 'primary',
		size = 'md',
		block,
		onclick,
		disabled = false,
		class: className = '',
		children
	}: Props = $props();

	let computedClasses = $derived(
		getButtonClasses({ variant, size, block, disabled, class: className })
	);
</script>

<button {type} {onclick} {disabled} class={computedClasses}>
	{@render children()}
</button>
