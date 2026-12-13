<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { Locale, currentLocale } from '$i18n';
	import { BackgroundDoodles, Footer, Header } from '$lib';
	import {
		readValueFromLocalStorage,
		LocalStorageKey,
		setValueInLocalStorage
	} from '$shared/browser/local-storage';
	import { onMount, tick } from 'svelte';
	import '../app.css';
	import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';

	injectSpeedInsights();
	injectAnalytics();

	let { children } = $props();

	const isFullscreenGame = $derived(page.route.id === '/cgol' && page.data.unlocked === true);

	// SvelteKit records the scroll position right after jumping to a hash and restores it a
	// moment later, so the site-wide smooth scroll would be rolled back to where it started.
	onNavigate(({ to }) => {
		if (!to?.url.hash) {
			return;
		}

		document.documentElement.style.scrollBehavior = 'auto';

		return () => {
			document.documentElement.style.scrollBehavior = '';
		};
	});

	function loadLocale() {
		const storedLocale = readValueFromLocalStorage(LocalStorageKey.LOCALE) as Locale | null;
		const userLanguage = Object.values(Locale).find((locale) => {
			return locale.split('-')[0] === navigator.language.split('-')[0];
		});

		const locale = storedLocale ?? userLanguage ?? $currentLocale;

		if (locale !== $currentLocale) {
			currentLocale.set(locale);
			// The browser jumped to the hash target in the prerendered English layout.
			tick().then(scrollToHashTarget);
		}

		return currentLocale.subscribe((value) => {
			setValueInLocalStorage(LocalStorageKey.LOCALE, value);
		});
	}

	function scrollToHashTarget() {
		if (location.hash) {
			document
				.getElementById(decodeURIComponent(location.hash.slice(1)))
				?.scrollIntoView({ behavior: 'instant' });
		}
	}

	onMount(loadLocale);

	$effect(() => {
		document.documentElement.lang = $currentLocale;
	});
</script>

{#if isFullscreenGame}
	{@render children()}
{:else}
	<div class="app">
		<BackgroundDoodles />
		<Header />
		<main id="main-content">
			{@render children()}
		</main>
		<Footer />
	</div>
{/if}

<style>
	.app {
		display: flex;
		min-height: 100dvh;
		flex-direction: column;
		overflow-x: clip;
	}

	/* No z-index: a stacking context here would keep the easter egg's fixed fade-out under the header. */
	main {
		position: relative;
		flex-grow: 1;
	}
</style>
