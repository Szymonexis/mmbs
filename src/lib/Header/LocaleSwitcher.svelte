<script lang="ts">
	import { currentLocale, Locale, LOCALES_MAP, t } from '$i18n';
	import { ChevronDown, Languages } from '@lucide/svelte';

	const LIST_ID = 'locale-list';

	let isOpen = $state(false);
	let container: HTMLDivElement;
	let trigger: HTMLButtonElement;

	function close() {
		isOpen = false;
		trigger.focus();
	}

	function choose(locale: Locale) {
		currentLocale.set(locale);
		close();
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !isOpen) {
			return;
		}

		event.stopPropagation();
		close();
	}

	function onWindowClick(event: MouseEvent) {
		if (!container.contains(event.target as Node)) {
			isOpen = false;
		}
	}

	function onFocusOut(event: FocusEvent) {
		if (event.relatedTarget instanceof Node && !container.contains(event.relatedTarget)) {
			isOpen = false;
		}
	}
</script>

<svelte:window onclick={onWindowClick} />

<div class="locale-switcher" bind:this={container} onfocusout={onFocusOut}>
	<button
		bind:this={trigger}
		type="button"
		class="language"
		aria-controls={LIST_ID}
		aria-expanded={isOpen}
		onclick={() => (isOpen = !isOpen)}
		onkeydown={onKeydown}
	>
		<Languages />
		<span class="sr-only">{$t.header.changeLanguage}</span>
		<span>{LOCALES_MAP[$currentLocale].label}</span>
		<ChevronDown />
	</button>

	{#if isOpen}
		<ul id={LIST_ID} class="locale-list">
			{#each Object.values(Locale) as locale (locale)}
				<li>
					<button
						type="button"
						class="locale-option"
						lang={locale}
						aria-current={$currentLocale === locale ? 'true' : undefined}
						onclick={() => choose(locale)}
						onkeydown={onKeydown}
					>
						<img src={LOCALES_MAP[locale].flag} alt="" width="24" height="16" />
						{LOCALES_MAP[locale].label}
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.locale-switcher {
		position: relative;
	}

	.language {
		display: flex;
		min-width: 130px;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 8px 12px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 6px;
		color: var(--color-mmbs-blue);
	}

	.language :global(svg) {
		width: 18px;
		height: 18px;
		flex-shrink: 0;
	}

	.language :global(svg:last-child) {
		width: 16px;
		margin-left: auto;
		transition: rotate 0.2s ease;
	}

	.language[aria-expanded='true'] :global(svg:last-child) {
		rotate: 180deg;
	}

	.locale-list {
		position: absolute;
		z-index: 1;
		top: calc(100% + 6px);
		right: 0;
		min-width: 100%;
		overflow: hidden;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 6px;
		background: var(--color-paper);
		box-shadow: 4px 4px 0 var(--color-mmbs-red);
	}

	.locale-option {
		display: flex;
		width: 100%;
		align-items: center;
		gap: 10px;
		padding: 9px 12px;
		color: var(--color-mmbs-blue);
		white-space: nowrap;
		outline-offset: -4px;
	}

	.locale-option:hover,
	.locale-option[aria-current='true'] {
		background: var(--color-mmbs-blue);
		color: white;
	}

	.locale-option img {
		width: 24px;
		height: 16px;
		border-radius: 2px;
		object-fit: cover;
		box-shadow: 0 0 0 1px rgb(0 0 0 / 0.12);
	}

	@media (max-width: 900px) {
		.language,
		.locale-option {
			font-size: 20px;
		}
	}
</style>
