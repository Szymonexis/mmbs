<script lang="ts">
	import { ArrowDown } from '@lucide/svelte';
	import { page } from '$app/state';
	import { t } from '$i18n';
	import { CtaPanel, PageMeta } from '$lib';
	import { RotatingIndex } from '$shared/rotating-index.svelte';
	import { tick, untrack } from 'svelte';
	import {
		getCompletePortfolioItems,
		PAGE_SIZE,
		ROTATOR_INTERVAL_MS,
		type PortfolioKey
	} from './model';
	import PortfolioEntry from './PortfolioEntry.svelte';
	import PortfolioPagination from './PortfolioPagination.svelte';
	import PortfolioShowcase from './PortfolioShowcase.svelte';

	const CASES_ID = 'portfolio-cases';

	const portfolioList = getCompletePortfolioItems();
	const rotator = new RotatingIndex(
		() => $t.portfolio.hero.rotator.words.length,
		ROTATOR_INTERVAL_MS
	);

	let currentPage = $state(1);
	let openedKey = $state<PortfolioKey | null>(null);

	const hero = $derived($t.portfolio.hero);
	const rotatorWord = $derived(hero.rotator.words[rotator.current]);
	const firstIndex = $derived((currentPage - 1) * PAGE_SIZE);

	function toggleProject(key: PortfolioKey) {
		openedKey = openedKey === key ? null : key;
	}

	async function goToPage(pageNumber: number) {
		currentPage = pageNumber;
		openedKey = null;

		await tick();
		const cases = document.getElementById(CASES_ID);

		cases?.focus({ preventScroll: true });
		cases?.scrollIntoView();
	}

	async function openLinkedProject(hash: string) {
		const linkedIndex = portfolioList.findIndex(({ key }) => key === hash.slice(1));

		if (linkedIndex === -1) {
			return;
		}

		const { key } = portfolioList[linkedIndex];

		currentPage = Math.floor(linkedIndex / PAGE_SIZE) + 1;
		openedKey = $t.portfolio.projects[key].description.length > 0 ? key : null;

		await tick();
		document.getElementById(key)?.scrollIntoView();
	}

	$effect(() => {
		const { hash } = page.url;

		untrack(() => openLinkedProject(hash));
	});
</script>

<PageMeta page="portfolio" />

<section class="hero section">
	<div>
		<p class="eyebrow">{hero.kicker}</p>
		<h1 class="display-title">{hero.title}<br /><em>{hero.emphasis}</em></h1>
		<p class="rotator">
			{hero.rotator.before}
			{#key rotator.current}<span>{rotatorWord}</span>{/key}{hero.rotator.after}
		</p>
		<p class="lead">{hero.lead}</p>
		<a class="button-outline" href="#{CASES_ID}">
			{hero.cta}
			<ArrowDown aria-hidden="true" />
		</a>
	</div>

	<PortfolioShowcase count={portfolioList.length} />
</section>

<section id={CASES_ID} class="cases section" tabindex="-1">
	{#each portfolioList as item, index (item.key)}
		<PortfolioEntry
			{item}
			{index}
			open={openedKey === item.key}
			hidden={index < firstIndex || index >= firstIndex + PAGE_SIZE}
			onToggle={() => toggleProject(item.key)}
		/>
	{/each}
</section>

{#if portfolioList.length > PAGE_SIZE}
	<PortfolioPagination {currentPage} totalItems={portfolioList.length} onPageChange={goToPage} />
{/if}

<CtaPanel copy={$t.portfolio.cta} />

<style>
	.hero {
		display: grid;
		min-height: 680px;
		grid-template-columns: 1.08fr 0.92fr;
		align-items: center;
		gap: 70px;
		padding: 60px 55px 105px;
	}

	.rotator {
		max-width: 620px;
		margin-top: 30px;
		color: var(--color-mmbs-blue);
		font-size: 20px;
		font-weight: 600;
		line-height: 1.5;
	}

	.rotator span {
		display: inline-block;
		color: var(--color-mmbs-red);
		animation: wordSwap 0.55s both;
	}

	.lead {
		max-width: 600px;
		margin: 14px 0 27px;
		font-size: 16px;
		line-height: 1.55;
	}

	.cases {
		display: flex;
		flex-direction: column;
		gap: 70px;
		padding-top: 55px;
		padding-bottom: 120px;
	}

	.cases:focus {
		outline: none;
	}

	@media (max-width: 1150px) {
		.rotator {
			min-height: 3em;
		}
	}

	@media (max-width: 900px) {
		.hero {
			grid-template-columns: 1fr;
			padding-top: 55px;
		}
	}

	@media (max-width: 600px) {
		.hero {
			gap: 30px;
			padding: 48px 0 100px;
		}

		.hero h1 {
			font-size: 37px;
		}

		.cases {
			gap: 45px;
			padding-top: 45px;
			padding-bottom: 80px;
		}
	}
</style>
