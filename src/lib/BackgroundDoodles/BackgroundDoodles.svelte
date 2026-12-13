<script lang="ts">
	import { Brackets, CodeXml, X } from '@lucide/svelte';
</script>

<div class="background-doodles" aria-hidden="true">
	<span class="doodle code"><CodeXml /></span>
	<span class="doodle brackets"><Brackets /></span>
	<span class="doodle cross"><X /></span>
	<span class="doodle dots"></span>
	<svg class="doodle wave" viewBox="0 0 150 45">
		<path d="M3 28c21-25 39 15 62-7 21-20 39 13 82-15" />
	</svg>
	<svg class="doodle loop" viewBox="0 0 80 80">
		<path
			d="M16 48c-9-19 3-38 21-37 22 1 35 25 23 43-9 14-31 17-43 4-9-10-5-27 8-32 14-6 28 6 24 20"
		/>
	</svg>
</div>

<style>
	.background-doodles {
		position: fixed;
		z-index: 0;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}

	.doodle {
		position: absolute;
		color: var(--color-mmbs-blue);
		opacity: 0.1;
		animation: backgroundFloat 12s ease-in-out infinite;
	}

	.doodle > :global(svg) {
		display: block;
		width: 100%;
		height: 100%;
	}

	.code {
		top: 47%;
		right: 2.5%;
		width: 29px;
		height: 29px;
		transform: rotate(8deg);
		animation-delay: -2s;
	}

	.brackets {
		bottom: 16%;
		left: 2%;
		width: 30px;
		height: 30px;
		transform: rotate(-7deg);
		color: var(--color-mmbs-red);
		animation-delay: -5s;
	}

	.cross {
		top: 73%;
		right: 4%;
		width: 30px;
		height: 30px;
		animation-delay: -7s;
	}

	.dots {
		top: 33%;
		right: 1%;
		width: 70px;
		height: 70px;
		background-image: radial-gradient(var(--color-mmbs-red) 1.5px, transparent 1.5px);
		background-size: 13px 13px;
		animation-delay: -4s;
	}

	.wave {
		top: 61%;
		left: 1%;
		width: 110px;
		overflow: visible;
		animation-delay: -6s;
	}

	.loop {
		top: 7%;
		right: 4%;
		width: 65px;
		color: var(--color-mmbs-red);
		animation-delay: -8s;
	}

	.wave path,
	.loop path {
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-width: 3px;
	}

	@keyframes backgroundFloat {
		0%,
		100% {
			translate: 0 0;
			rotate: 0deg;
		}

		50% {
			translate: 0 -10px;
			rotate: 3deg;
		}
	}

	@media (max-width: 600px) {
		.code,
		.brackets,
		.cross {
			display: none;
		}
	}
</style>
