<script lang="ts">
	import { resolve } from '$app/paths';
	import { t } from '$i18n';
	import { ArrowLeft } from '@lucide/svelte';
	import PageMeta from '../PageMeta/PageMeta.svelte';
</script>

<PageMeta page="404" />

<section class="not-found section">
	<div class="copy">
		<p class="eyebrow">{$t['404'].kicker}</p>
		<h1 class="display-title">{$t['404'].title}</h1>
		<p class="message">{$t['404'].message}</p>
		<a class="button-primary" href={resolve('/')}>
			<ArrowLeft />
			{$t['404'].cta}
		</a>
	</div>

	<div class="code" aria-hidden="true">404</div>
</section>

<style>
	.not-found {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 55px;
		padding: 90px 0 120px;
	}

	.copy {
		animation: heroReveal 0.75s both;
	}

	.message {
		max-width: 520px;
		margin: 23px 0 30px;
		font-size: 18px;
		line-height: 1.55;
	}

	.code {
		position: relative;
		margin-right: 4%;
		padding-bottom: 26px;
		rotate: -4deg;
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: clamp(96px, 15vw, 210px);
		font-weight: 500;
		line-height: 1;
		text-shadow: 7px 8px 0 var(--color-mmbs-red);
		animation: heroReveal 0.75s 0.16s both;
	}

	.code::after {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		height: 18px;
		background: var(--scribble-underline) center / 100% 100% no-repeat;
		content: '';
	}

	@media (max-width: 900px) {
		.not-found {
			grid-template-columns: 1fr;
			gap: 30px;
			padding: 55px 0 90px;
		}

		.code {
			order: -1;
			justify-self: start;
		}
	}
</style>
