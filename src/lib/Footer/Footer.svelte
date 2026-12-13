<script lang="ts">
	import { t } from '$i18n';
	import TechnologiesCarousel from '../TechnologiesCarousel/TechnologiesCarousel.svelte';
	import { SOCIAL_MEDIA_LINKS } from './model';
</script>

<footer>
	<TechnologiesCarousel />

	<div class="footer">
		<img class="logo" src="/mmbs-logo.webp" alt="" width="120" height="62" loading="lazy" />

		<p class="company">
			{$t.footer.mmbsBrandInfo}<br />
			{$t.footer.innovioName}<br />
			{$t.footer.nip}
		</p>

		<p class="address">
			{$t.footer.regon}<br />
			{$t.footer.addressLine1}<br />
			{$t.footer.addressLine2}
		</p>

		<ul class="social">
			{#each SOCIAL_MEDIA_LINKS as { href, src, alt } (href)}
				<li>
					<a {href} target="_blank" rel="external noopener noreferrer">
						<img {src} {alt} width="25" height="25" loading="lazy" />
					</a>
				</li>
			{/each}
		</ul>
	</div>
</footer>

<style>
	.footer {
		position: relative;
		display: grid;
		grid-template-columns: 145px 1fr 1fr auto;
		gap: 30px;
		align-items: center;
		padding: 26px max(24px, calc((100vw - 1280px) / 2));
		/* Keeps the social links clear of the reCAPTCHA badge fixed to the bottom-right corner. */
		padding-right: max(96px, calc((100vw - 1280px) / 2));
		background: var(--color-mmbs-blue);
		color: white;
		font-size: 12px;
	}

	.logo {
		width: 120px;
		height: auto;
		filter: brightness(0) invert(1);
	}

	p {
		line-height: 1.4;
	}

	.social {
		display: flex;
		gap: 10px;
	}

	.social a {
		display: block;
	}

	.social img {
		display: block;
		width: 25px;
		height: 25px;
		filter: brightness(0) invert(1);
	}

	.footer :focus-visible {
		outline-color: white;
	}

	@media (max-width: 900px) {
		.footer {
			grid-template-columns: 120px 1fr auto;
			row-gap: 10px;
			padding-right: 24px;
		}

		.logo {
			grid-row: span 2;
		}

		.company,
		.address {
			grid-column: 2;
		}

		.social {
			grid-row: 1 / span 2;
			grid-column: 3;
			align-self: start;
		}
	}

	@media (max-width: 600px) {
		.footer {
			grid-template-columns: 100px 1fr;
		}

		.logo {
			width: 100px;
		}

		.social {
			grid-row: auto;
			grid-column: 1 / -1;
			margin-top: 20px;
		}
	}
</style>
