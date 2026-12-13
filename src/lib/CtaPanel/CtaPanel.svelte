<script lang="ts">
	import { ExternalLink } from '@lucide/svelte';
	import { resolve } from '$app/paths';

	let { copy }: { copy: { kicker: string; title: string; button: string } } = $props();
</script>

<section class="cta-panel section">
	<div>
		<span class="kicker">{copy.kicker}</span>
		<h2 class="title">{copy.title}</h2>
	</div>
	<a class="button-primary" href={resolve('/#contactUs')}>
		{copy.button}
		<ExternalLink aria-hidden="true" />
	</a>
</section>

<style>
	.cta-panel {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 35px;
		margin-bottom: 100px;
		padding: 37px 42px;
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 8px;
		box-shadow: 8px 9px 0 var(--color-mmbs-red);
	}

	.button-primary {
		flex-shrink: 0;
	}

	.kicker {
		color: var(--color-mmbs-red);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1.4px;
		text-transform: uppercase;
	}

	.title {
		margin: 8px 0 0;
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: clamp(25px, 2.7vw, 39px);
		font-weight: 400;
	}

	@media (max-width: 600px) {
		.cta-panel {
			align-items: flex-start;
			flex-direction: column;
			margin-bottom: 75px;
			padding: 29px 25px;
		}
	}
</style>
