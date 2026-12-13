<script lang="ts">
	import { ExternalLink } from '@lucide/svelte';
	import { t } from '$i18n';

	const motion = $derived($t.home.hero.motion);
</script>

{#snippet windowBar()}
	<div class="window-bar"><i></i><i></i><i></i></div>
{/snippet}

<div class="hero-motion" aria-hidden="true">
	<div class="orbit orbit-one"><span></span></div>
	<div class="orbit orbit-two"><span></span></div>

	<div class="card browser">
		{@render windowBar()}
		<div class="wireframe">
			<span class="wire-nav"></span>
			<span class="wire-hero"></span>
			<span class="wire-copy one"></span>
			<span class="wire-copy two"></span>
			<span class="wire-button"></span>
		</div>
	</div>

	<div class="card code">
		{@render windowBar()}
		<code>
			<span>&lt;{motion.codeTag}&gt;</span>
			<b>{motion.code}</b>
			<span>&lt;/{motion.codeTag}&gt;</span>
		</code>
	</div>

	<div class="chart">
		<span></span>
		<span></span>
		<span></span>
		<span></span>
		<svg viewBox="0 0 150 80">
			<path d="M7 68C29 60 30 48 53 52s29-21 49-18 27-18 41-24" />
		</svg>
	</div>

	<div class="cursor">
		<svg viewBox="0 0 48 58"><path d="m7 5 32 30-17 2-8 14L7 5Z" /></svg>
	</div>

	<div class="badge">
		<span>{motion.badge}</span>
		<ExternalLink />
	</div>

	<div class="label label-design">{motion.design}</div>
	<div class="label label-develop">{motion.develop}</div>
	<div class="label label-launch">{motion.launch}</div>

	<div class="scribble">
		<svg viewBox="0 0 170 54"><path d="M4 37c24-29 48 13 72-8 25-21 44 12 90-21" /></svg>
	</div>
</div>

<style>
	.hero-motion {
		position: relative;
		width: 100%;
		max-width: 650px;
		aspect-ratio: 1.1;
		justify-self: center;
		color: var(--color-mmbs-blue);
		perspective: 1200px;
	}

	.hero-motion::before {
		position: absolute;
		inset: 9% 7% 10% 5%;
		transform: rotate(-3deg);
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 46% 54% 41% 59% / 56% 39% 61% 44%;
		background: rgb(252 253 247 / 0.76);
		box-shadow: 12px 13px 0 rgb(17 35 175 / 0.08);
		content: '';
		animation: blobBreathe 7s ease-in-out infinite;
	}

	.orbit {
		position: absolute;
		z-index: 1;
		border: 2px dashed rgb(17 35 175 / 0.35);
		border-radius: 50%;
		animation: orbitSpin 18s linear infinite;
	}

	.orbit span {
		position: absolute;
		width: 13px;
		height: 13px;
		border: 2px solid var(--color-mmbs-red);
		border-radius: 50%;
		background: var(--color-paper);
	}

	.orbit-one {
		inset: 5%;
	}

	.orbit-one span {
		top: 9%;
		left: 9%;
	}

	.orbit-two {
		inset: 19%;
		animation-direction: reverse;
		animation-duration: 13s;
	}

	.orbit-two span {
		right: -7px;
		bottom: 35%;
		background: var(--color-mmbs-red);
	}

	.card {
		position: absolute;
		z-index: 3;
		overflow: hidden;
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 7px;
		background: var(--color-paper);
		box-shadow: 8px 9px 0 rgb(17 35 175 / 0.14);
	}

	.window-bar {
		display: flex;
		height: 27px;
		align-items: center;
		gap: 5px;
		padding: 0 9px;
		border-bottom: 2px solid var(--color-mmbs-blue);
	}

	.window-bar i {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--color-mmbs-blue);
	}

	.window-bar i:first-child {
		background: var(--color-mmbs-red);
	}

	.browser {
		top: 12%;
		left: 7%;
		width: 55%;
		height: 53%;
		transform: rotate(-2deg);
		animation: floatBrowser 6s ease-in-out infinite;
	}

	.wireframe {
		position: relative;
		height: calc(100% - 27px);
	}

	.wireframe span {
		position: absolute;
		display: block;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 3px;
	}

	.wireframe .wire-nav {
		top: 12%;
		left: 8%;
		width: 84%;
		height: 12%;
		background: rgb(17 35 175 / 0.07);
	}

	.wireframe .wire-hero {
		top: 31%;
		left: 8%;
		width: 34%;
		height: 48%;
		border-color: var(--color-mmbs-red);
		background: rgb(199 38 59 / 0.1);
	}

	.wireframe .wire-copy {
		left: 49%;
		height: 5%;
		border: 0;
		background: var(--color-mmbs-blue);
		animation: copyPulse 2.4s ease-in-out infinite;
	}

	.wireframe .wire-copy.one {
		top: 39%;
		width: 42%;
	}

	.wireframe .wire-copy.two {
		top: 52%;
		width: 31%;
		animation-delay: 0.4s;
	}

	.wireframe .wire-button {
		top: 66%;
		left: 49%;
		width: 26%;
		height: 14%;
		border-color: var(--color-mmbs-red);
		background: var(--color-mmbs-red);
	}

	.code {
		right: 2%;
		bottom: 8%;
		width: 48%;
		height: 35%;
		transform: rotate(3deg);
		animation: floatCode 5.5s 0.4s ease-in-out infinite;
	}

	.code code {
		display: flex;
		height: calc(100% - 27px);
		flex-direction: column;
		justify-content: center;
		gap: 7px;
		padding: 15px;
		color: var(--color-mmbs-blue);
		font-family: monospace;
		font-size: clamp(11px, 1.25vw, 16px);
	}

	.code code span {
		color: var(--color-mmbs-red);
	}

	.code code b {
		padding-left: 13%;
		font-weight: 500;
	}

	.chart {
		position: absolute;
		z-index: 4;
		top: 12%;
		right: 5%;
		display: flex;
		width: 34%;
		height: 28%;
		align-items: end;
		gap: 7%;
		padding: 12px 13px;
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 50% 46% 47% 53%;
		background: var(--color-paper);
		animation: floatChart 4.8s 0.2s ease-in-out infinite;
	}

	.chart > span {
		width: 14%;
		border: 2px solid var(--color-mmbs-blue);
		background: rgb(17 35 175 / 0.08);
		animation: bars 2.8s ease-in-out infinite alternate;
	}

	.chart > span:nth-child(1) {
		height: 32%;
	}

	.chart > span:nth-child(2) {
		height: 49%;
		animation-delay: 0.3s;
	}

	.chart > span:nth-child(3) {
		height: 66%;
		border-color: var(--color-mmbs-red);
		background: rgb(199 38 59 / 0.12);
		animation-delay: 0.6s;
	}

	.chart > span:nth-child(4) {
		height: 88%;
		animation-delay: 0.9s;
	}

	.chart svg {
		position: absolute;
		inset: 7px;
		width: calc(100% - 14px);
		height: calc(100% - 14px);
		overflow: visible;
	}

	.chart path {
		fill: none;
		stroke: var(--color-mmbs-red);
		stroke-width: 3;
		stroke-linecap: round;
		stroke-dasharray: 190;
		animation: drawLine 3.5s ease-in-out infinite;
	}

	.cursor {
		position: absolute;
		z-index: 7;
		top: 52%;
		left: 50%;
		width: 45px;
		color: var(--color-mmbs-red);
		filter: drop-shadow(3px 4px 0 rgb(17 35 175 / 0.2));
		animation: cursorMove 4.5s ease-in-out infinite;
	}

	.cursor path {
		fill: var(--color-paper);
		stroke: currentColor;
		stroke-width: 3;
		stroke-linejoin: round;
	}

	.badge {
		position: absolute;
		z-index: 5;
		right: -1%;
		bottom: 30%;
		display: grid;
		width: 105px;
		height: 105px;
		place-items: center;
		transform: rotate(8deg);
		border: 3px solid var(--color-mmbs-red);
		border-radius: 50%;
		background: var(--color-paper);
		color: var(--color-mmbs-red);
		font-family: var(--font-unbounded);
		font-size: 11px;
		line-height: 1.4;
		text-align: center;
		text-transform: uppercase;
		white-space: pre-line;
		animation: badgeRock 5s ease-in-out infinite;
	}

	.badge :global(svg) {
		position: absolute;
		right: 13px;
		bottom: 12px;
		width: 20px;
		height: 20px;
	}

	.label {
		position: absolute;
		z-index: 9;
		padding: 7px 11px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 4px;
		background: var(--color-paper);
		box-shadow: 3px 4px 0 var(--color-mmbs-red);
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: 11px;
		animation: floatChart 4.5s ease-in-out infinite;
	}

	.label-design {
		top: 3%;
		left: 33%;
		transform: rotate(-3deg);
	}

	.label-develop {
		right: 2%;
		bottom: 8%;
		transform: rotate(4deg);
		animation-delay: 0.7s;
	}

	.label-launch {
		bottom: 2%;
		left: 37%;
		transform: rotate(-4deg);
		animation-delay: 1.4s;
	}

	.scribble {
		position: absolute;
		z-index: 2;
		bottom: 1%;
		left: 8%;
		width: 32%;
	}

	.scribble svg {
		width: 100%;
		overflow: visible;
	}

	.scribble path {
		fill: none;
		stroke: var(--color-mmbs-red);
		stroke-width: 4;
		stroke-linecap: round;
		stroke-dasharray: 240;
		animation: drawScribble 4.5s ease-in-out infinite;
	}

	@keyframes floatBrowser {
		0%,
		100% {
			transform: translateY(0) rotate(-2deg);
		}

		50% {
			transform: translateY(-12px) rotate(0);
		}
	}

	@keyframes floatCode {
		0%,
		100% {
			transform: translateY(0) rotate(3deg);
		}

		50% {
			transform: translateY(11px) rotate(1deg);
		}
	}

	@keyframes copyPulse {
		0%,
		100% {
			opacity: 0.35;
			transform: scaleX(0.8);
			transform-origin: left;
		}

		50% {
			opacity: 1;
			transform: scaleX(1);
		}
	}

	@keyframes bars {
		to {
			height: 80%;
		}
	}

	@keyframes drawLine {
		0% {
			stroke-dashoffset: 190;
		}

		45%,
		75% {
			stroke-dashoffset: 0;
		}

		100% {
			stroke-dashoffset: -190;
		}
	}

	@keyframes drawScribble {
		0% {
			stroke-dashoffset: 240;
		}

		35%,
		75% {
			stroke-dashoffset: 0;
		}

		100% {
			stroke-dashoffset: -240;
		}
	}

	@media (max-width: 600px) {
		.hero-motion {
			width: 115%;
			margin: 15px -7.5% 0;
		}

		.badge {
			width: 90px;
			height: 90px;
		}

		.cursor {
			width: 34px;
		}
	}
</style>
