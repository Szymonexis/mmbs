<script lang="ts">
	import { ChevronDown, ExternalLink, Minus } from '@lucide/svelte';
	import { t } from '$i18n';
	import { CONTACT_EMAIL } from '$shared/contact';
	import { padNumber } from '$shared/format';
	import CtaPanel from '../CtaPanel/CtaPanel.svelte';
	import { WHY_POINT_ICONS } from './model';

	let openIndex = $state<number | null>(0);

	const hero = $derived($t.faq.hero);
	const why = $derived($t.faq.why);

	function toggleItem(index: number) {
		openIndex = openIndex === index ? null : index;
	}
</script>

<section class="hero section">
	<div>
		<p class="eyebrow">{hero.kicker}</p>
		<h1 class="display-title">{hero.title}<br /><em>{hero.emphasis}</em></h1>
		<p class="lead">{hero.lead}</p>
	</div>

	<div class="illustration">
		<span class="red-ring" aria-hidden="true"></span>
		<p class="why-core">
			<small>{why.kicker}</small>
			<strong>{why.title}</strong>
			<span>{why.lead}</span>
		</p>
		<ul class="why-points">
			{#each why.points as point, index (index)}
				{@const Icon = WHY_POINT_ICONS[index]}
				<li>
					<Icon aria-hidden="true" />
					<b>{point.title}</b>
					<span>{point.description}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="questions section">
	<div class="side">
		<span class="counter">{$t.faq.counter({ count: padNumber($t.faq.items.length) })}</span>
		<h2>{$t.faq.title}</h2>
		<p>{$t.faq.lead}</p>
		<a href="mailto:{CONTACT_EMAIL}">
			{CONTACT_EMAIL}
			<ExternalLink aria-hidden="true" />
		</a>
	</div>

	<div class="accordion">
		{#each $t.faq.items as item, index (index)}
			{@const open = openIndex === index}
			<div class={['item', open && 'open']}>
				<h3>
					<button
						type="button"
						id="faq-question-{index}"
						aria-expanded={open}
						aria-controls="faq-answer-{index}"
						onclick={() => toggleItem(index)}
					>
						<span class="number" aria-hidden="true">{padNumber(index + 1)}</span>
						<strong>{item.question}</strong>
						<span class="toggle-icon" aria-hidden="true">
							{#if open}
								<Minus />
							{:else}
								<ChevronDown />
							{/if}
						</span>
					</button>
				</h3>
				<div
					id="faq-answer-{index}"
					class="answer"
					role="region"
					aria-labelledby="faq-question-{index}"
					inert={!open}
				>
					<p>{@html item.answer}</p>
				</div>
			</div>
		{/each}
	</div>
</section>

<CtaPanel copy={$t.faq.contact} />

<style>
	.hero {
		display: grid;
		min-height: 560px;
		grid-template-columns: 1.05fr 0.95fr;
		align-items: center;
		gap: 70px;
		padding: 60px 55px;
	}

	.hero h1 {
		font-size: clamp(40px, 4.2vw, 62px);
	}

	.lead {
		max-width: 610px;
		margin-top: 31px;
		font-size: 18px;
		line-height: 1.55;
	}

	.illustration {
		position: relative;
		width: min(100%, 520px);
		aspect-ratio: 1.18;
		justify-self: center;
		isolation: isolate;
		container-type: inline-size;
	}

	.red-ring {
		position: absolute;
		z-index: 1;
		inset: 9% 7% 8% 11%;
		transform: rotate(5deg);
		border: 4px solid var(--color-mmbs-red);
		border-radius: 47% 53% 42% 58% / 56% 43% 57% 44%;
		animation: blobBreathe 7s ease-in-out infinite;
	}

	.why-core {
		position: absolute;
		z-index: 3;
		top: 27%;
		left: 27%;
		display: flex;
		width: 48%;
		aspect-ratio: 1;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		transform: rotate(-3deg);
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 46% 54% 43% 57% / 56% 42% 58% 44%;
		background: var(--color-paper);
		box-shadow: 8px 9px 0 var(--color-mmbs-red);
		color: var(--color-mmbs-blue);
		text-align: center;
		animation: badgeRock 6s ease-in-out infinite;
	}

	.why-core small {
		color: var(--color-mmbs-red);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 1.4px;
		text-transform: uppercase;
	}

	.why-core strong {
		margin: 5px 0 9px;
		font-family: var(--font-unbounded);
		font-size: clamp(26px, 3.2vw, 43px);
		font-weight: 400;
	}

	.why-core span {
		font-size: 13px;
		font-weight: 500;
		line-height: 1.3;
		white-space: pre-line;
	}

	.why-points {
		position: absolute;
		inset: 0;
	}

	.why-points li {
		position: absolute;
		z-index: 4;
		display: grid;
		min-width: 145px;
		grid-template-columns: 32px auto;
		grid-template-rows: auto auto;
		align-items: center;
		padding: 9px 12px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 5px;
		background: var(--color-card);
		box-shadow: 4px 5px 0 rgb(17 35 175 / 0.14);
		animation: floatChart 4.8s ease-in-out infinite;
	}

	.why-points li :global(svg) {
		grid-row: 1 / 3;
		width: 22px;
		height: 22px;
		color: var(--color-mmbs-red);
	}

	.why-points b {
		color: var(--color-mmbs-blue);
		font-size: 15px;
		font-weight: 600;
		line-height: 1.15;
	}

	.why-points span {
		color: #656777;
		font-size: 13px;
		line-height: 1.2;
	}

	.why-points li:nth-child(1) {
		top: 4%;
		left: 2%;
		transform: rotate(-4deg);
	}

	.why-points li:nth-child(2) {
		top: 10%;
		right: -2%;
		transform: rotate(4deg);
		animation-delay: 0.6s;
	}

	.why-points li:nth-child(3) {
		bottom: 4%;
		left: 0;
		transform: rotate(3deg);
		animation-delay: 1.2s;
	}

	.why-points li:nth-child(4) {
		right: 0;
		bottom: 2%;
		transform: rotate(-4deg);
		animation-delay: 1.8s;
	}

	.questions {
		display: grid;
		grid-template-columns: 0.63fr 1.37fr;
		gap: 75px;
		padding-top: 75px;
		padding-bottom: 120px;
	}

	.side {
		position: sticky;
		top: calc(var(--header-height) + 34px);
		align-self: start;
		padding: 28px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 7px 12px 8px 10px;
		box-shadow: 7px 8px 0 rgb(199 38 59 / 0.14);
	}

	.counter {
		color: var(--color-mmbs-red);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1.4px;
	}

	.side h2 {
		margin-top: 13px;
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: 29px;
		font-weight: 400;
		line-height: 1.2;
	}

	.side p {
		margin: 20px 0 24px;
		line-height: 1.5;
	}

	.side a {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		border-bottom: 2px solid var(--color-mmbs-red);
		color: var(--color-mmbs-blue);
		font-weight: 600;
	}

	.side a :global(svg) {
		width: 17px;
		height: 17px;
		color: var(--color-mmbs-red);
	}

	.accordion {
		display: flex;
		flex-direction: column;
		gap: 13px;
	}

	.item {
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 7px 11px 7px 10px;
		background: var(--color-card);
		transition:
			border-color 0.22s ease,
			box-shadow 0.22s ease,
			transform 0.22s ease;
	}

	.item.open {
		transform: rotate(-0.25deg);
		border-color: var(--color-mmbs-red);
		box-shadow: 6px 7px 0 rgb(199 38 59 / 0.13);
	}

	.item button {
		display: grid;
		width: 100%;
		grid-template-columns: 47px 1fr 36px;
		align-items: center;
		gap: 13px;
		padding: 20px 21px;
		border-radius: 5px;
		color: var(--color-mmbs-blue);
		text-align: left;
	}

	.item button:focus-visible {
		outline-offset: -7px;
	}

	.number {
		color: var(--color-mmbs-red);
		font-family: var(--font-unbounded);
		font-size: 12px;
	}

	.item strong {
		font-size: 18px;
		font-weight: 600;
	}

	.toggle-icon {
		display: grid;
		width: 34px;
		height: 34px;
		place-items: center;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 50%;
		color: var(--color-mmbs-red);
		transition:
			transform 0.25s ease,
			background-color 0.25s ease;
	}

	.toggle-icon :global(svg) {
		width: 20px;
		height: 20px;
	}

	.item.open .toggle-icon {
		transform: rotate(4deg);
		background: rgb(199 38 59 / 0.08);
	}

	.answer {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.35s ease;
	}

	.answer p {
		min-height: 0;
		overflow: hidden;
		padding: 0 70px 0 81px;
		line-height: 1.55;
		opacity: 0;
		transition:
			padding 0.35s ease,
			opacity 0.25s ease;
	}

	.answer p :global(b) {
		color: var(--color-mmbs-blue);
		font-weight: 600;
	}

	.item.open .answer {
		grid-template-rows: 1fr;
	}

	.item.open .answer p {
		padding-bottom: 24px;
		opacity: 1;
	}

	@media (max-width: 900px) {
		.hero {
			grid-template-columns: 1fr;
			padding-top: 55px;
		}

		.illustration {
			width: min(78%, 520px);
		}

		.questions {
			grid-template-columns: 1fr;
			gap: 40px;
		}

		.side {
			position: static;
		}
	}

	@media (max-width: 600px) {
		.hero {
			gap: 30px;
			padding: 48px 0 40px;
		}

		.hero h1 {
			font-size: 38px;
		}

		.illustration {
			/* Bleeds past the section edges without pushing the right-hand points off-screen. */
			width: calc(96% + 30px);
		}

		.questions {
			padding-top: 50px;
			padding-bottom: 80px;
		}

		.item button {
			grid-template-columns: 34px 1fr 31px;
			gap: 7px;
			padding: 17px 14px;
		}

		.item strong {
			font-size: 15px;
		}

		.answer p {
			padding-right: 20px;
			padding-left: 55px;
		}
	}

	@container (max-width: 355px) {
		.why-core span {
			font-size: 11px;
		}

		.why-points li {
			min-width: 0;
			grid-template-columns: 26px auto;
			padding: 6px 9px;
		}

		.why-points b {
			font-size: 13px;
		}

		.why-points span {
			font-size: 11px;
		}
	}
</style>
