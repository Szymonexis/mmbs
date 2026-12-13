<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { t } from '$i18n';
	import LocaleSwitcher from './LocaleSwitcher.svelte';
	import { HEADER_ITEMS } from './model';

	const NAV_ID = 'site-navigation';

	let isMenuOpen = $state(false);
	let header: HTMLElement;
	let menuButton: HTMLButtonElement;

	function closeMenu() {
		isMenuOpen = false;
	}

	function onWindowKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !isMenuOpen) {
			return;
		}

		closeMenu();
		menuButton.focus({ preventScroll: true });
	}

	function onFocusOut(event: FocusEvent) {
		if (event.relatedTarget instanceof Node && !header.contains(event.relatedTarget)) {
			closeMenu();
		}
	}

	afterNavigate(closeMenu);

	$effect(() => {
		if (!isMenuOpen) {
			return;
		}

		const root = document.documentElement;
		const mobileLayout = matchMedia('(max-width: 900px)');
		root.style.scrollbarGutter = innerWidth > root.clientWidth ? 'stable' : '';
		root.style.overflow = 'hidden';
		mobileLayout.addEventListener('change', closeMenu);

		return () => {
			root.style.overflow = '';
			root.style.scrollbarGutter = '';
			mobileLayout.removeEventListener('change', closeMenu);
		};
	});
</script>

<svelte:window onkeydown={onWindowKeydown} />

<header class="header" bind:this={header} onfocusout={onFocusOut}>
	<a class="logo" href={resolve('/')} aria-label={$t.header.homeLink}>
		<img src="/mmbs-logo.webp" alt="" width="96" height="50" />
	</a>

	<button
		bind:this={menuButton}
		type="button"
		class="menu-button"
		class:open={isMenuOpen}
		aria-controls={NAV_ID}
		aria-expanded={isMenuOpen}
		aria-label={isMenuOpen ? $t.header.closeMenu : $t.header.openMenu}
		onclick={() => (isMenuOpen = !isMenuOpen)}
	>
		<span></span>
		<span></span>
		<span></span>
	</button>

	<nav id={NAV_ID} class="nav" class:open={isMenuOpen}>
		{#each HEADER_ITEMS as { href, label, cta } (label)}
			{@const isActive = !cta && page.url.pathname === href}
			<a
				{href}
				class={cta ? 'contact-link' : 'nav-link'}
				class:active={isActive}
				aria-current={isActive ? 'page' : undefined}
				onclick={closeMenu}
			>
				{$t.header.nav[label]}
			</a>
		{/each}

		<LocaleSwitcher />
	</nav>
</header>

<style>
	.header {
		position: sticky;
		z-index: 50;
		top: 0;
		display: flex;
		height: var(--header-height);
		align-items: center;
		justify-content: space-between;
		padding: 0 max(24px, calc((100vw - 1235px) / 2));
	}

	.header::before {
		position: absolute;
		z-index: -1;
		inset: 0;
		background: rgb(252 253 247 / 0.96);
		box-shadow: 0 3px 8px rgb(0 0 0 / 0.16);
		backdrop-filter: blur(8px);
		content: '';
	}

	/* html's scroll-padding-top spans this sticky header, so focusing its controls would scroll the page. */
	.header :global(:is(a, button)) {
		scroll-margin-top: calc(-1 * (var(--header-height) + 16px));
	}

	.logo {
		width: 96px;
		flex-shrink: 0;
	}

	.logo img {
		display: block;
		width: 100%;
		height: auto;
	}

	.nav {
		display: flex;
		align-items: center;
		gap: 30px;
	}

	.nav-link {
		position: relative;
		padding: 8px 0;
	}

	.nav-link::after {
		position: absolute;
		right: -5px;
		bottom: -5px;
		left: -5px;
		height: 8px;
		transform: scaleX(0) rotate(-1deg);
		transform-origin: left center;
		border-top: 3px solid var(--color-mmbs-red);
		border-radius: 50%;
		background: linear-gradient(
			174deg,
			transparent 48%,
			rgb(199 38 59 / 0.65) 50%,
			rgb(199 38 59 / 0.65) 61%,
			transparent 63%
		);
		content: '';
		transition: transform 0.22s cubic-bezier(0.2, 0.75, 0.25, 1.15);
	}

	.nav-link:hover::after,
	.nav-link.active::after {
		transform: scaleX(1) rotate(-1deg);
	}

	.nav-link.active {
		color: var(--color-mmbs-blue);
	}

	.contact-link {
		padding: 12px 18px;
		border-radius: 6px;
		background: var(--color-mmbs-blue);
		color: white;
		font-weight: 600;
		transition: background-color 0.2s;
	}

	.contact-link:hover {
		background: var(--color-mmbs-red);
	}

	.menu-button {
		display: none;
	}

	@media (max-width: 900px) {
		.logo {
			position: relative;
			z-index: 1;
			width: 82px;
		}

		.menu-button {
			position: relative;
			z-index: 1;
			display: flex;
			width: 44px;
			height: 44px;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 5px;
		}

		.menu-button span {
			width: 24px;
			height: 2px;
			background: var(--color-mmbs-blue);
			transition:
				transform 0.2s ease,
				opacity 0.2s ease;
		}

		.menu-button.open span:nth-child(1) {
			transform: translateY(7px) rotate(45deg);
		}

		.menu-button.open span:nth-child(2) {
			opacity: 0;
		}

		.menu-button.open span:nth-child(3) {
			transform: translateY(-7px) rotate(-45deg);
		}

		.nav {
			position: fixed;
			inset: 0;
			display: none;
			height: 100dvh;
			flex-direction: column;
			justify-content: safe center;
			overflow-y: auto;
			overscroll-behavior: contain;
			padding-block: var(--header-height);
			background: var(--color-paper);
		}

		.nav.open {
			display: flex;
		}

		.nav-link,
		.contact-link {
			font-size: 20px;
		}
	}
</style>
