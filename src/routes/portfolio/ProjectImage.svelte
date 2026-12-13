<script lang="ts">
	import { t } from '$i18n';
	import { padNumber } from '$shared/format';
	import type { PortfolioItem } from './model';
	import { getOgImage } from './portfolio.remote';

	let {
		item,
		index,
		class: className
	}: { item: PortfolioItem; index?: number; class?: string } = $props();

	let broken = $state(false);

	const project = $derived($t.portfolio.projects[item.key]);
</script>

{#snippet poster()}
	<div aria-hidden="true" class={['poster', className]}>
		<div class="poster-layer">
			<div class="poster-copy">
				{#if index !== undefined}
					<small>MMBS / {padNumber(index + 1)}</small>
				{/if}
				<strong>{project.title}</strong>
				<span>{project.tags[0]}</span>
			</div>
		</div>
	</div>
{/snippet}

{#snippet image(src: string | undefined)}
	{#if src && !broken}
		<img
			{src}
			alt=""
			class={className}
			style:object-position={item.imagePosition}
			loading="lazy"
			onerror={() => (broken = true)}
		/>
	{:else}
		{@render poster()}
	{/if}
{/snippet}

{#if item.ogImageReplacement}
	{@render image(item.ogImageReplacement)}
{:else}
	<svelte:boundary>
		{#snippet pending()}
			<div aria-hidden="true" class={['animate-pulse select-none', className]}></div>
		{/snippet}

		{#snippet failed()}
			{@render poster()}
		{/snippet}

		{@render image((await getOgImage(item.url))?.url)}
	</svelte:boundary>
{/if}

<style>
	.poster {
		position: relative;
	}

	.poster-layer {
		position: absolute;
		inset: 0;
		container-type: size;
		background-image: radial-gradient(rgb(17 35 175 / 0.2) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
	}

	.poster-copy {
		display: none;
	}

	@container (min-height: 260px) {
		.poster-copy {
			display: flex;
			height: 100%;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			padding: 35px;
			color: var(--color-mmbs-blue);
			text-align: center;
		}
	}

	small {
		margin-bottom: 25px;
		font-weight: 700;
		letter-spacing: 1.4px;
	}

	strong {
		font-family: var(--font-unbounded);
		font-size: clamp(34px, 4vw, 60px);
		font-weight: 400;
		line-height: 1.05;
		overflow-wrap: anywhere;
		text-wrap: balance;
	}

	span {
		margin-top: 24px;
		padding: 5px 10px;
		border: 1px solid currentColor;
		border-radius: 99px;
		font-size: 11px;
	}
</style>
