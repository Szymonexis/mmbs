<script lang="ts">
	import { LOGOS } from './model';
</script>

<div class="tech-strip">
	<div class="tech-track">
		{#each [false, true] as isDuplicate (isDuplicate)}
			<ul class="tech-group" aria-hidden={isDuplicate || undefined}>
				{#each LOGOS as { href, src, alt } (href)}
					<li>
						<a
							{href}
							target="_blank"
							rel="external noopener noreferrer"
							tabindex={isDuplicate ? -1 : undefined}
						>
							<img {src} {alt} width="54" height="54" loading="lazy" />
						</a>
					</li>
				{/each}
			</ul>
		{/each}
	</div>
</div>

<style>
	.tech-strip {
		position: relative;
		overflow: hidden;
		padding: 22px 0;
		border-top: 1px solid #d1d1d1;
		background: var(--color-paper);
	}

	.tech-strip::before,
	.tech-strip::after {
		position: absolute;
		z-index: 2;
		top: 0;
		bottom: 0;
		width: min(10vw, 130px);
		pointer-events: none;
		content: '';
	}

	.tech-strip::before {
		left: 0;
		background: linear-gradient(90deg, var(--color-paper), transparent);
	}

	.tech-strip::after {
		right: 0;
		background: linear-gradient(-90deg, var(--color-paper), transparent);
	}

	.tech-track {
		display: flex;
		width: max-content;
		animation: technologyCarousel 39s linear infinite;
	}

	.tech-strip:hover .tech-track,
	.tech-strip:focus-within .tech-track {
		animation-play-state: paused;
	}

	.tech-group {
		display: flex;
		align-items: center;
		gap: 48px;
		padding-right: 48px;
	}

	.tech-group a {
		display: block;
	}

	.tech-group img {
		display: block;
		width: 54px;
		height: 54px;
		object-fit: contain;
		filter: saturate(0.9);
	}

	@keyframes technologyCarousel {
		to {
			transform: translateX(-50%);
		}
	}

	@media (max-width: 600px) {
		.tech-group {
			gap: 34px;
			padding-right: 34px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.tech-strip::before,
		.tech-strip::after {
			display: none;
		}

		.tech-track {
			width: auto;
			justify-content: center;
		}

		.tech-group {
			flex-wrap: wrap;
			justify-content: center;
			row-gap: 20px;
			padding: 0 24px;
		}

		.tech-group[aria-hidden] {
			display: none;
		}
	}
</style>
