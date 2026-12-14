/**
 * The classes that make a button: shared by `Button` and by links that have to look like one, such as a call to
 * action that navigates.
 */

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

const baseClasses =
	'cursor-pointer font-semibold transition-all inline-flex items-center justify-center gap-2 motion-reduce:transition-none';

const sizeClasses: Record<ButtonSize, string> = {
	sm: 'rounded-lg px-3 py-2 text-sm',
	md: 'rounded-xl px-6 py-3.5 text-base',
	lg: 'rounded-xl px-8 py-4 text-lg'
};

const variantClasses: Record<ButtonVariant, string> = {
	// Pressed into the paper like a stamp: a flat colour with a hard shadow that the button sinks into on click.
	primary:
		'border-2 border-ink bg-cranberry text-white shadow-[4px_4px_0_0_var(--color-ink)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-none dark:border-rose-300 dark:bg-rose-700 dark:shadow-[4px_4px_0_0_rgb(0_0_0/0.6)] dark:hover:shadow-[6px_6px_0_0_rgb(0_0_0/0.6)]',
	secondary:
		'border-2 border-ink/20 bg-card text-ink hover:border-ink/60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-400',
	outline:
		'border-2 border-ink bg-card text-ink hover:bg-paper active:translate-y-px dark:border-slate-400 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
	// The outline button once its action worked, e.g. "Copied": its own colours, never layered over outline's,
	// because two utilities for one property resolve by stylesheet order rather than class order.
	success:
		'border-2 border-pine bg-pine/10 text-pine dark:border-emerald-400 dark:bg-emerald-400/10 dark:text-emerald-400',
	ghost:
		'text-ink/70 hover:bg-ink/5 hover:text-ink dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-200'
};

const disabledClasses =
	'cursor-not-allowed opacity-60 hover:translate-x-0 hover:translate-y-0 hover:shadow-none active:translate-x-0 active:translate-y-0';

interface Options {
	variant?: ButtonVariant;
	size?: ButtonSize;
	/** Fill the width of the container. Defaults to true for the two variants a form ends on. */
	block?: boolean;
	disabled?: boolean;
	class?: string;
}

export function getButtonClasses({
	variant = 'primary',
	size = 'md',
	block = variant === 'primary' || variant === 'secondary',
	disabled = false,
	class: className = ''
}: Options = {}): string {
	return [
		baseClasses,
		sizeClasses[size],
		variantClasses[variant],
		block ? 'w-full' : '',
		disabled ? disabledClasses : '',
		className
	]
		.filter(Boolean)
		.join(' ');
}
