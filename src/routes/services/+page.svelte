<script lang="ts">
	import { ArrowDownRight, ExternalLink } from '@lucide/svelte';
	import { t } from '$i18n';
	import { PageMeta } from '$lib';
	import { padNumber } from '$shared/format';
	import { SERVICE_CARD_IMAGE_SRCS } from './model';

	let activeCardIndex: number | null = $state(null);

	function toggleCard(index: number) {
		activeCardIndex = activeCardIndex === index ? null : index;
	}
</script>

<PageMeta page="services" />

<section class="offer-intro section">
	<div>
		<p class="eyebrow">{$t.services.intro.kicker}</p>

		<h1 class="display-title offer-title">
			{$t.services.intro.title}<br />
			<em>{$t.services.intro.emphasis}</em>
		</h1>

		<p class="offer-lead">{$t.services.intro.lead}</p>
	</div>

	<div class="offer-art" aria-hidden="true">
		<span class="offer-loop loop-outer"></span>
		<span class="offer-loop loop-inner"></span>

		{#each Object.entries($t.services.intro.notes) as [key, label] (key)}
			<span class="offer-note note-{key}">{label}</span>
		{/each}

		<div class="offer-center">
			{$t.services.cards.length}
			<span>{$t.services.intro.areas}</span>
		</div>

		<ExternalLink />
	</div>
</section>

<section class="services-grid section">
	{#each $t.services.cards as { title, description }, i (i)}
		{@const number = padNumber(i + 1)}
		<article class={['service-card', activeCardIndex === i && 'active']}>
			<div class="service-front">
				<span class="service-number" aria-hidden="true">{number}</span>
				<img src={SERVICE_CARD_IMAGE_SRCS[i]} alt="" loading="lazy" decoding="async" />
				<h2>{title}</h2>
				<span class="service-hint" aria-hidden="true">
					{$t.services.hint}
					<ExternalLink />
				</span>
			</div>

			<div class="service-back">
				<span class="service-number" aria-hidden="true">{number}</span>
				<span class="service-back-number" aria-hidden="true">{number}</span>
				<p class="service-back-title" aria-hidden="true">{title}</p>
				<p class="service-description">{description}</p>
				<span class="service-signature" aria-hidden="true">{$t.services.cardSignature}</span>
			</div>

			<button
				type="button"
				class="service-toggle"
				aria-pressed={activeCardIndex === i}
				aria-label={$t.services.toggleDetails({ title })}
				onclick={() => toggleCard(i)}
			></button>
		</article>
	{/each}
</section>

<section class="process section">
	<div class="process-heading">
		<div>
			<span class="process-kicker">{$t.services.howItWorks.kicker}</span>
			<h2>{$t.services.howItWorks.title}</h2>
		</div>

		<p>{$t.services.howItWorks.lead}</p>
	</div>

	<ol class="process-grid">
		{#each $t.services.howItWorks.steps as { title, description }, i (i)}
			<li>
				<span aria-hidden="true">{i + 1}</span>

				<div>
					<h3>{title}</h3>
					<p>{description}</p>
				</div>

				<ArrowDownRight aria-hidden="true" />
			</li>
		{/each}
	</ol>
</section>

<style>
	.offer-intro {
		display: grid;
		min-height: 500px;
		grid-template-columns: 1.1fr 0.9fr;
		align-items: center;
		gap: 70px;
		padding: 70px 55px 65px;
	}

	.offer-title em::after {
		height: 11px;
		border: 0;
		border-radius: 0;
		background: url("data:image/svg+xml,%3Csvg width='500' height='11' viewBox='0 0 500 11' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 6C75 2 122 8 190 4.5C260 1 319 7 383 3.8C429 1.5 461 5 497 3' fill='none' stroke='%23C7263B' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
			0 0 / 100% 100% no-repeat;
	}

	.offer-lead {
		max-width: 590px;
		margin-top: 33px;
		font-size: 18px;
		line-height: 1.55;
	}

	.offer-art {
		position: relative;
		width: min(100%, 430px);
		aspect-ratio: 1;
		justify-self: center;
	}

	.offer-art::before {
		position: absolute;
		inset: 10%;
		transform: rotate(-5deg);
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 43% 57% 48% 52% / 58% 41% 59% 42%;
		background: radial-gradient(rgb(17 35 175 / 0.13) 1px, transparent 1px) 0 0 / 13px 13px;
		content: '';
		animation: blobBreathe 7s ease-in-out infinite;
	}

	.offer-loop {
		position: absolute;
		border: 2px dashed var(--color-mmbs-blue);
		border-radius: 50%;
		animation: orbitSpin 16s linear infinite;
	}

	.loop-outer {
		inset: 3%;
	}

	.loop-inner {
		inset: 18%;
		border-color: rgb(199 38 59 / 0.6);
		animation-direction: reverse;
		animation-duration: 11s;
	}

	.offer-note {
		position: absolute;
		z-index: 4;
		display: grid;
		min-width: 76px;
		min-height: 44px;
		place-items: center;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 4px;
		background: var(--color-paper);
		box-shadow: 4px 4px 0 rgb(199 38 59 / 0.85);
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: 11px;
		animation: floatChart 4.5s ease-in-out infinite;
	}

	.note-web {
		top: 8%;
		left: 4%;
		transform: rotate(-7deg);
	}

	.note-app {
		top: 15%;
		right: 0;
		transform: rotate(6deg);
		animation-delay: 0.7s;
	}

	.note-brand {
		right: 5%;
		bottom: 8%;
		transform: rotate(-4deg);
		animation-delay: 1.4s;
	}

	.offer-center {
		position: absolute;
		z-index: 3;
		inset: 29%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 7px;
		transform: rotate(3deg);
		border: 3px solid var(--color-mmbs-red);
		border-radius: 50%;
		background: var(--color-paper);
		box-shadow: 7px 8px 0 var(--color-mmbs-blue);
		color: var(--color-mmbs-red);
		font-family: var(--font-unbounded);
		font-size: 61px;
		animation: badgeRock 6s ease-in-out infinite;
	}

	.offer-center span {
		color: var(--color-mmbs-blue);
		font-family: var(--font-rethink);
		font-size: 11px;
		font-weight: 600;
		line-height: 1.15;
		text-transform: uppercase;
		white-space: pre-line;
	}

	.offer-art > :global(svg) {
		position: absolute;
		z-index: 5;
		bottom: 3%;
		left: 10%;
		width: 42px;
		height: 42px;
		color: var(--color-mmbs-red);
		animation: cursorMove 5s ease-in-out infinite;
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		place-items: stretch;
		gap: 25px;
		padding-bottom: 40px;
	}

	.service-card {
		position: relative;
		display: grid;
		aspect-ratio: 1;
		overflow: clip;
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 8px 13px 7px 11px;
		background: var(--color-card);
		box-shadow: 7px 8px 0 rgb(17 35 175 / 0.13);
		text-align: center;
		container-type: inline-size;
		transition:
			transform 0.25s ease,
			box-shadow 0.25s ease;
	}

	.service-card:has(.service-toggle:focus-visible) {
		outline: 3px solid var(--color-mmbs-red);
		outline-offset: 3px;
	}

	.service-number {
		position: absolute;
		top: 14px;
		left: 16px;
		color: var(--color-mmbs-red);
		font-family: var(--font-unbounded);
		font-size: 13px;
	}

	.service-front,
	.service-back {
		transition:
			opacity 0.28s ease,
			transform 0.28s ease;
	}

	.service-front {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 33px 24px 18px;
	}

	.service-front img {
		width: 78%;
		height: 71%;
		object-fit: contain;
		mix-blend-mode: multiply;
	}

	.service-front h2 {
		margin-top: auto;
		color: var(--color-mmbs-blue);
		font-size: 22px;
		font-weight: 600;
	}

	.service-hint {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		margin-top: 5px;
		color: #6b6d7a;
		font-size: 12px;
	}

	.service-hint > :global(svg) {
		width: 14px;
		height: 14px;
	}

	.service-back {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: clamp(24px, 11.4cqi, 44px);
		transform: rotateY(15deg) scale(0.97);
		background: var(--color-mmbs-blue);
		opacity: 0;
		color: white;
	}

	.service-back::after {
		position: absolute;
		bottom: 16px;
		left: 24px;
		width: 34%;
		height: 3px;
		background: var(--color-mmbs-red);
		content: '';
	}

	.service-back .service-number {
		color: white;
	}

	.service-back-number {
		margin-bottom: 15px;
		color: #ff8192;
		font-family: var(--font-unbounded);
		font-size: 13px;
	}

	.service-back-title {
		margin-bottom: 18px;
		font-size: clamp(20px, 6.7cqi, 26px);
		font-weight: 500;
		line-height: 1.2;
	}

	.service-description {
		max-width: 320px;
		font-size: clamp(14px, 4.4cqi, 17px);
		line-height: 1.45;
	}

	.service-signature {
		position: absolute;
		right: 17px;
		bottom: 14px;
		color: rgb(255 255 255 / 0.65);
		font-size: 11px;
		letter-spacing: 1px;
	}

	@container (max-width: 320px) {
		.service-back {
			padding-bottom: 38px;
		}

		.service-back-number {
			margin-bottom: 8px;
		}

		.service-back-title {
			margin-bottom: 10px;
		}

		.service-description {
			font-size: 13px;
			line-height: 1.4;
		}
	}

	.service-card:is(.active, :has(.service-toggle:focus-visible)) .service-front {
		transform: rotateY(-12deg) scale(0.97);
		opacity: 0;
	}

	.service-card:is(.active, :has(.service-toggle:focus-visible)) .service-back {
		transform: none;
		opacity: 1;
	}

	@media (hover: hover) {
		.service-card:hover {
			transform: translateY(-4px);
			box-shadow: 9px 12px 0 rgb(199 38 59 / 0.16);
		}

		.service-hint {
			visibility: hidden;
		}

		.service-card:hover .service-front {
			transform: rotateY(-12deg) scale(0.97);
			opacity: 0;
		}

		.service-card:hover .service-back {
			transform: none;
			opacity: 1;
		}
	}

	.service-toggle {
		position: absolute;
		inset: 0;
		outline: none;
	}

	.process {
		padding-top: 100px;
		padding-bottom: 105px;
	}

	.process-heading {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 50px;
		margin-bottom: 58px;
	}

	.process-kicker {
		color: var(--color-mmbs-red);
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 1.5px;
		text-transform: uppercase;
	}

	.process-heading h2 {
		position: relative;
		margin-top: 9px;
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: 42px;
	}

	.process-heading h2::after {
		position: absolute;
		right: 0;
		bottom: -10px;
		left: 0;
		height: 3px;
		transform: rotate(-1deg);
		border-radius: 50%;
		background: var(--color-mmbs-red);
		content: '';
	}

	.process-heading > p {
		max-width: 430px;
		margin-bottom: 3px;
		font-size: 17px;
		line-height: 1.5;
	}

	.process-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 22px;
	}

	.process-grid li {
		position: relative;
		display: grid;
		min-height: 155px;
		grid-template-columns: 57px 1fr;
		gap: 10px;
		align-items: center;
		padding: 22px 21px;
		border: 2px solid rgb(17 35 175 / 0.75);
		border-radius: 7px;
		background: var(--color-card);
		transition:
			transform 0.22s ease,
			border-color 0.22s ease,
			box-shadow 0.22s ease;
	}

	.process-grid li:hover {
		z-index: 2;
		transform: rotate(-1deg) translateY(-4px);
		border-color: var(--color-mmbs-red);
		box-shadow: 5px 6px 0 rgb(199 38 59 / 0.13);
	}

	.process-grid li:nth-child(even):hover {
		transform: rotate(1deg) translateY(-4px);
	}

	.process-grid li > span {
		color: var(--color-mmbs-red);
		font-family: var(--font-unbounded);
		font-size: 46px;
		line-height: 1;
	}

	.process-grid h3 {
		margin-bottom: 3px;
	}

	.process-grid p {
		line-height: 1.35;
	}

	.process-grid li > :global(svg) {
		position: absolute;
		right: 11px;
		bottom: 8px;
		width: 18px;
		height: 18px;
		color: rgb(17 35 175 / 0.35);
	}

	@media (max-width: 900px) {
		.offer-intro {
			grid-template-columns: 1fr;
			padding-top: 55px;
		}

		.offer-art {
			width: min(80%, 430px);
		}

		.services-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.process-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.process-heading {
			align-items: start;
			flex-direction: column;
		}
	}

	@media (max-width: 600px) {
		.offer-intro {
			gap: 35px;
			padding: 50px 0 55px;
		}

		.offer-title {
			font-size: 38px;
		}

		.offer-art {
			width: 105%;
		}

		.services-grid {
			grid-template-columns: minmax(0, 1fr);
		}

		.service-card {
			aspect-ratio: 1.05;
		}

		.process {
			padding-top: 70px;
		}

		.process-grid {
			grid-template-columns: 1fr;
			gap: 38px;
		}
	}
</style>
