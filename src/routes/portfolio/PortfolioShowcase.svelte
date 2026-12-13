<script lang="ts">
	import { MousePointer2 } from '@lucide/svelte';
	import { t } from '$i18n';
	import { padNumber } from '$shared/format';
	import { getShowcaseItems } from './model';
	import ProjectImage from './ProjectImage.svelte';

	let { count }: { count: number } = $props();

	const showcaseItems = getShowcaseItems();
</script>

<div class="showcase" aria-hidden="true">
	<span class="orbit"><i></i></span>

	{#each showcaseItems as { key, item } (key)}
		<div class={['card', key]}>
			<ProjectImage {item} class="showcase-image" />
			<b>{$t.portfolio.projects[key].title}</b>
			<span>{$t.portfolio.showcase[key]}</span>
		</div>
	{/each}

	<div class="count">
		<strong>{padNumber(count)}</strong>
		<span>{$t.portfolio.showcase.count({ count })}</span>
	</div>

	<MousePointer2 class="cursor" />
</div>

<style>
	.showcase {
		position: relative;
		width: min(100%, 540px);
		aspect-ratio: 1.08;
		justify-self: center;
		perspective: 1200px;
	}

	.orbit {
		position: absolute;
		inset: 4%;
		border: 2px dashed rgb(17 35 175 / 0.4);
		border-radius: 50%;
		animation: orbitSpin 19s linear infinite;
	}

	.orbit i {
		position: absolute;
		top: 14%;
		left: 4%;
		width: 14px;
		height: 14px;
		border: 2px solid var(--color-mmbs-red);
		border-radius: 50%;
		background: var(--color-paper);
	}

	.card {
		position: absolute;
		z-index: 3;
		overflow: hidden;
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 7px;
		background: var(--color-card);
		box-shadow: 8px 9px 0 rgb(17 35 175 / 0.14);
	}

	.card :global(.showcase-image) {
		display: block;
		width: 100%;
		height: calc(100% - 42px);
		object-fit: cover;
	}

	.card :global(.showcase-image.animate-pulse) {
		background: #e6e7df;
	}

	.card b,
	.card span {
		position: absolute;
		left: 11px;
		text-transform: uppercase;
	}

	.card b {
		bottom: 25px;
		color: var(--color-mmbs-blue);
		font-size: 12px;
	}

	.card span {
		bottom: 7px;
		color: var(--color-mmbs-red);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.8px;
	}

	.hyzo {
		top: 5%;
		left: 0;
		width: 67%;
		height: 55%;
		transform: rotate(-5deg);
		animation: showcaseHyzo 7s ease-in-out infinite;
	}

	.oddamButelki {
		right: 0;
		bottom: 6%;
		width: 59%;
		height: 48%;
		transform: rotate(5deg);
		animation: showcaseBottles 6.5s 0.5s ease-in-out infinite;
	}

	.ngxMetaPixel {
		bottom: 2%;
		left: 4%;
		width: 43%;
		height: 34%;
		transform: rotate(-2deg);
		animation: showcaseNgx 6s 1s ease-in-out infinite;
	}

	.count {
		position: absolute;
		z-index: 7;
		top: 6%;
		right: 1%;
		display: flex;
		width: 146px;
		height: 146px;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 3px;
		padding: 14px;
		transform: rotate(8deg);
		border: 3px solid var(--color-mmbs-red);
		border-radius: 50%;
		background: var(--color-paper);
		box-shadow: 5px 6px 0 var(--color-mmbs-blue);
		animation: badgeRock 5s ease-in-out infinite;
	}

	.count strong {
		color: var(--color-mmbs-red);
		font-family: var(--font-unbounded);
		font-size: 35px;
		font-weight: 400;
	}

	.count span {
		width: 100%;
		color: var(--color-mmbs-blue);
		font-size: 11px;
		font-weight: 700;
		line-height: 1.3;
		text-align: center;
		text-transform: uppercase;
		white-space: pre-line;
	}

	.showcase :global(.cursor) {
		position: absolute;
		z-index: 8;
		top: 49%;
		left: 51%;
		width: 38px;
		height: 38px;
		color: var(--color-mmbs-red);
		filter: drop-shadow(3px 3px 0 rgb(17 35 175 / 0.17));
		animation: cursorMove 4.8s ease-in-out infinite;
	}

	@media (max-width: 900px) {
		.showcase {
			width: min(75%, 540px);
		}
	}

	@media (max-width: 600px) {
		.showcase {
			width: 110%;
		}
	}

	@keyframes showcaseHyzo {
		0%,
		100% {
			transform: translateY(0) rotate(-5deg);
		}

		50% {
			transform: translateY(-11px) rotate(-2deg);
		}
	}

	@keyframes showcaseBottles {
		0%,
		100% {
			transform: translateY(0) rotate(5deg);
		}

		50% {
			transform: translateY(10px) rotate(2deg);
		}
	}

	@keyframes showcaseNgx {
		0%,
		100% {
			transform: translateX(0) rotate(-2deg);
		}

		50% {
			transform: translateX(-8px) rotate(1deg);
		}
	}
</style>
