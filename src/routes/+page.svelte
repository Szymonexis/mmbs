<script lang="ts">
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import { ArrowDown } from '@lucide/svelte';
	import { t } from '$i18n';
	import { ContactForm, PageMeta } from '$lib';
	import { padNumber } from '$shared/format';
	import { RotatingIndex } from '$shared/rotating-index.svelte';
	import HeroMotion from './HeroMotion.svelte';
	import { HERO_WORD_INTERVAL_MS, HERO_WORD_LONG_LENGTH, MEMBERS } from './model';
	import {
		getCompletePortfolioItems,
		getHomePortfolioItems,
		getPartnerPortfolioItems
	} from './portfolio/model';
	import ProjectImage from './portfolio/ProjectImage.svelte';
	import { EasterEgg } from './cgol/trigger/easter-egg.svelte';
	import GameEntrance from './cgol/trigger/GameEntrance.svelte';
	import MemberPhoto from './cgol/trigger/MemberPhoto.svelte';

	const homeProjects = getHomePortfolioItems();
	const productCount = getCompletePortfolioItems().length;
	const partnerCount = getPartnerPortfolioItems().length;
	const easterEgg = new EasterEgg();

	const heroWordIndex = new RotatingIndex(
		() => $t.home.hero.carousel.length,
		HERO_WORD_INTERVAL_MS
	);
	const heroWord = $derived($t.home.hero.carousel[heroWordIndex.current]);

	const heroProof = $derived([
		{ count: productCount, label: $t.home.hero.proof.products({ count: productCount }) },
		{ count: MEMBERS.length, label: $t.home.hero.proof.specialists },
		{ count: partnerCount, label: $t.home.hero.proof.partner({ count: partnerCount }) }
	]);

	onDestroy(() => easterEgg.dispose());
</script>

<PageMeta page="home" />

<section class="hero section">
	<div class="hero-copy">
		<p class="eyebrow hero-kicker">{$t.home.hero.kicker}</p>

		<h1 class="display-title">
			{$t.home.hero.top}<br />
			{#key heroWord}
				<span class={['hero-word', heroWord.length > HERO_WORD_LONG_LENGTH && 'hero-word-long']}>
					{heroWord}
				</span>
			{/key}<br />
			{$t.home.hero.bottom}
		</h1>

		<p class="hero-lead">{$t.home.hero.lead}</p>

		<div class="hero-actions">
			<a href="#contactUs" class="button-outline hero-cta">
				{$t.home.hero.primaryCta}
			</a>

			<a href="#our-projects" class="hero-work-link">
				{$t.home.hero.secondaryCta}
				<ArrowDown aria-hidden="true" />
			</a>
		</div>

		<ul class="hero-proof">
			{#each heroProof as { count, label }, i (i)}
				<li>
					<strong>{padNumber(count)}</strong>
					<span>{label}</span>
				</li>
			{/each}
		</ul>
	</div>

	<HeroMotion />
</section>

<section id="our-projects" class="projects section" aria-labelledby="our-projects-title">
	<h2 id="our-projects-title" class="section-title">{$t.home.ourProjects.title}</h2>

	<div class="project-grid">
		{#each homeProjects as project, i (project.key)}
			<a
				href={resolve(`/portfolio#${project.key}`)}
				class={['project-card', i === 0 && 'project-main']}
			>
				<div class="project-media">
					<ProjectImage item={project} class="project-image" />
				</div>

				<h3>{$t.portfolio.projects[project.key].title}</h3>
			</a>
		{/each}
	</div>
</section>

<section class="consult section" aria-labelledby="consultation-title">
	<h2 id="consultation-title" class="section-title">{$t.home.process.title}</h2>

	<div class="consult-layout">
		<ol class="consult-steps">
			{#each $t.home.process.steps as { title, description }, i (i)}
				<li class="step">
					<div class={['process-visual', `process-visual-${i + 1}`]} aria-hidden="true">
						<span class="process-accent"></span>
						<img src="/home/process-{i}.webp" alt="" loading="lazy" fetchpriority="low" />
					</div>

					<div>
						<h3><span aria-hidden="true">{i + 1}</span>{title}</h3>
						<p>{description}</p>
					</div>
				</li>
			{/each}
		</ol>

		<ContactForm />
	</div>
</section>

<section class="team section" aria-labelledby="our-team-title">
	<h2 id="our-team-title" class="section-title">{$t.home.ourTeam.title}</h2>

	<div class="team-list">
		{#each MEMBERS as member, i (member.key)}
			{@const memberText = $t.home.ourTeam.members[member.key]}
			<article class={['member', i % 2 === 1 && 'reverse']}>
				<div class="member-copy">
					<h3>{memberText.name}</h3>
					<p class="member-position">{memberText.position}</p>

					{#each memberText.descriptionParts as descriptionPart, index (index)}
						<p>{descriptionPart}</p>
					{/each}

					<div class="member-links">
						{#each member.links as { href, name, icon } (href)}
							<a {href} target="_blank" rel="external noopener noreferrer">
								<img src={icon} alt={name} loading="lazy" fetchpriority="low" />
							</a>
						{/each}
					</div>
				</div>

				<div class="member-photo">
					<div class="member-photo-tilt">
						<MemberPhoto
							memberKey={member.key}
							image={member.image}
							alt={memberText.name}
							{easterEgg}
						/>
					</div>

					<div class="role-pictogram" aria-hidden="true">
						<img src={member.roleIcon} alt="" loading="lazy" fetchpriority="low" />
						<span>{memberText.roleMark}</span>
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>

<section class="home-cta section" aria-labelledby="home-cta-title">
	<div>
		<h2 id="home-cta-title">{$t.home.cta.title}</h2>
		<p>{$t.home.cta.lead}</p>
	</div>

	<a href="#contactUs" class="button-primary">{$t.home.cta.button}</a>
</section>

<GameEntrance {easterEgg} />

<style>
	.hero {
		position: relative;
		isolation: isolate;
		display: grid;
		min-height: 755px;
		grid-template-columns: 0.92fr 1.08fr;
		align-items: center;
		gap: 55px;
		padding: 60px 55px 120px;
	}

	.hero::before {
		position: absolute;
		z-index: -1;
		top: 8%;
		right: -5%;
		width: 48%;
		height: 82%;
		background-image: radial-gradient(rgb(17 35 175 / 0.2) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		content: '';
		mask-image: radial-gradient(ellipse, #000 20%, transparent 72%);
		animation: dotDrift 12s linear infinite;
	}

	.hero-copy {
		position: relative;
		z-index: 3;
	}

	.hero-kicker {
		margin-bottom: 18px;
		font-size: 13px;
		letter-spacing: 1.2px;
		animation: heroReveal 0.7s both;
	}

	.hero h1 {
		line-height: 1.23;
		animation: heroReveal 0.75s 0.08s both;
	}

	.hero-word {
		position: relative;
		display: inline-block;
		color: var(--color-mmbs-red);
		animation:
			wordSwap 0.58s both,
			wordWiggle 4s 0.8s ease-in-out infinite;
	}

	.hero-word::after {
		content: '.';
	}

	.hero-word-long {
		font-size: 0.74em;
		letter-spacing: -2px;
	}

	.hero-lead {
		max-width: 570px;
		margin: 23px 0 28px;
		font-size: 18px;
		line-height: 1.55;
		animation: heroReveal 0.75s 0.16s both;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 17px 25px;
		animation: heroReveal 0.75s 0.24s both;
	}

	.hero-cta {
		padding: 13px 18px;
	}

	.hero-work-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		border-bottom: 2px solid var(--color-mmbs-red);
		color: var(--color-mmbs-blue);
		font-weight: 600;
	}

	.hero-work-link :global(svg) {
		width: 18px;
		height: 18px;
		color: var(--color-mmbs-red);
	}

	.hero-proof {
		display: flex;
		gap: 23px;
		margin-top: 38px;
		animation: heroReveal 0.75s 0.32s both;
	}

	.hero-proof li {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.hero-proof strong {
		color: var(--color-mmbs-red);
		font-family: var(--font-unbounded);
		font-size: 22px;
		font-weight: 400;
	}

	.hero-proof span {
		color: var(--color-muted);
		font-size: 11px;
		font-weight: 600;
		line-height: 1.25;
		text-transform: uppercase;
		white-space: pre-line;
	}

	.projects {
		padding-top: 18px;
		padding-bottom: 85px;
	}

	.project-grid {
		display: grid;
		grid-template-columns: 2.35fr 1fr 1fr;
		gap: 16px;
		margin-top: 25px;
	}

	.project-card {
		display: flex;
		min-width: 0;
		flex-direction: column;
		overflow: hidden;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 12px;
		background: white;
	}

	.project-main {
		grid-row: span 2;
	}

	.project-media {
		position: relative;
		aspect-ratio: 1200 / 630;
		overflow: hidden;
	}

	.project-main .project-media {
		min-height: 0;
		flex: 1;
		aspect-ratio: auto;
	}

	.project-card :global(.project-image) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		background: #e4e4e4;
		object-fit: cover;
		transition: transform 0.3s ease;
	}

	.project-card:hover :global(.project-image) {
		transform: scale(1.035);
	}

	.project-card h3 {
		padding: 13px 16px;
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: 15px;
	}

	.project-main h3 {
		font-size: 23px;
	}

	.consult {
		padding-top: 35px;
		padding-bottom: 110px;
	}

	.consult-layout {
		display: grid;
		grid-template-columns: 1.35fr 0.85fr;
		align-items: start;
		gap: 45px;
		padding-top: 25px;
	}

	.consult-steps {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.step {
		display: grid;
		grid-template-columns: 88px 1fr;
		align-items: center;
		gap: 14px;
	}

	.step h3 {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 8px;
		font-size: 17px;
	}

	.step h3 span {
		display: grid;
		width: 29px;
		height: 29px;
		flex: none;
		place-items: center;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 50%;
		color: var(--color-mmbs-blue);
		font-weight: 500;
	}

	.step p {
		max-width: 730px;
		line-height: 1.45;
	}

	.process-visual {
		position: relative;
		display: grid;
		width: 88px;
		height: 88px;
		place-items: center;
		isolation: isolate;
	}

	.process-visual img {
		z-index: 2;
		width: 76px;
		height: 76px;
		object-fit: contain;
		filter: saturate(1.1) contrast(1.03);
		transition: transform 0.3s cubic-bezier(0.2, 0.75, 0.25, 1.15);
	}

	.process-accent {
		position: absolute;
		z-index: -1;
		width: 62px;
		height: 62px;
		transform: rotate(-8deg);
		border: 3px solid var(--color-mmbs-red);
		border-radius: 44% 56% 48% 52% / 55% 42% 58% 45%;
		opacity: 0.9;
		transition:
			transform 0.3s ease,
			background 0.3s ease;
	}

	.process-visual-1 .process-accent {
		width: 76px;
		height: 76px;
		transform: translate(-5px, 3px) rotate(-9deg);
		border: 0;
		border-radius: 0;
		background: url('/home/process-0.webp') no-repeat center / contain;
		clip-path: polygon(0 0, 55% 0, 55% 50%, 70% 65%, 100% 65%, 100% 100%, 0 100%);
		filter: brightness(0) saturate(100%) invert(20%) sepia(78%) saturate(3288%) hue-rotate(338deg)
			brightness(88%) contrast(87%);
		opacity: 0.82;
	}

	.process-visual-2 .process-accent {
		width: 66px;
		height: 58px;
		transform: rotate(7deg);
		border-radius: 4px;
	}

	.process-visual-3 .process-accent {
		width: 72px;
		height: 48px;
		transform: rotate(-5deg);
		border-width: 0 0 5px;
		border-radius: 50%;
	}

	.process-visual-4 .process-accent {
		width: 64px;
		height: 64px;
		transform: rotate(10deg);
		border-style: dashed;
	}

	.step:hover .process-visual img {
		transform: translateY(-3px) rotate(-2deg) scale(1.06);
	}

	.step:nth-child(even):hover .process-visual img {
		transform: translateY(-3px) rotate(2deg) scale(1.06);
	}

	.step:hover .process-accent {
		transform: rotate(3deg) scale(1.06);
		background: rgb(199 38 59 / 0.08);
	}

	.step:hover .process-visual-1 .process-accent {
		transform: translate(-6px, 2px) rotate(-5deg) scale(1.06);
		background: url('/home/process-0.webp') no-repeat center / contain;
	}

	.team {
		padding-bottom: 100px;
	}

	.team-list {
		display: flex;
		flex-direction: column;
		gap: 28px;
		padding-top: 32px;
	}

	.member {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 270px;
		align-items: stretch;
		gap: 38px;
		padding: 27px 29px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 9px 14px 8px 12px;
		background:
			radial-gradient(rgb(17 35 175 / 0.08) 1px, transparent 1px) left 18px bottom 18px / 13px 13px
				no-repeat,
			var(--color-paper);
		box-shadow: 7px 8px 0 rgb(199 38 59 / 0.12);
		transition:
			transform 0.25s ease,
			box-shadow 0.25s ease;
	}

	.member::after {
		position: absolute;
		top: -4px;
		right: 16%;
		width: 68px;
		height: 7px;
		transform: rotate(-2deg);
		border-top: 3px solid var(--color-mmbs-red);
		border-radius: 50%;
		content: '';
	}

	.member:hover {
		transform: translateY(-3px);
		box-shadow: 9px 12px 0 rgb(199 38 59 / 0.16);
	}

	.member.reverse {
		grid-template-columns: 250px 1fr;
	}

	.member.reverse .member-copy {
		grid-column: 2;
	}

	.member.reverse .member-photo {
		grid-column: 1;
		grid-row: 1;
	}

	.member-copy {
		align-self: center;
	}

	.member-copy h3 {
		margin-bottom: 8px;
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: 34px;
	}

	.member-copy p {
		max-width: 850px;
		margin-bottom: 14px;
		font-size: 16px;
		line-height: 1.5;
	}

	.member-copy .member-position {
		display: inline-flex;
		margin-bottom: 20px;
		padding: 4px 9px;
		transform: rotate(-1deg);
		border: 1.5px solid var(--color-mmbs-red);
		border-radius: 3px;
		color: var(--color-mmbs-red);
		font-size: 14px;
		font-weight: 600;
		line-height: normal;
	}

	.member-links {
		display: flex;
		gap: 12px;
		margin-top: 20px;
	}

	.member-links img {
		width: auto;
		max-width: 120px;
		height: 29px;
		object-fit: contain;
	}

	.member-photo {
		position: relative;
		height: 100%;
		min-height: 300px;
		max-height: 390px;
		align-self: center;
	}

	.member-photo-tilt {
		height: 100%;
		transform: rotate(1deg);
		filter: saturate(0.9);
		transition:
			transform 0.45s ease,
			filter 0.45s ease;
	}

	.member:nth-child(even) .member-photo-tilt {
		transform: rotate(-1deg);
	}

	.member:hover .member-photo-tilt {
		transform: rotate(0) scale(1.01);
		filter: saturate(1.1);
	}

	.role-pictogram {
		position: absolute;
		z-index: 4;
		right: -25px;
		bottom: 18px;
		display: grid;
		width: 92px;
		min-height: 96px;
		place-items: center;
		padding: 5px 6px 7px;
		transform: rotate(4deg);
		border: 2px solid var(--color-mmbs-red);
		border-radius: 48% 52% 45% 55% / 54% 45% 55% 46%;
		background: var(--color-paper);
		box-shadow: 4px 5px 0 var(--color-mmbs-blue);
		pointer-events: none;
		transition: transform 0.3s cubic-bezier(0.2, 0.75, 0.25, 1.15);
	}

	.member.reverse .role-pictogram {
		right: auto;
		left: -25px;
		transform: rotate(-4deg);
	}

	.role-pictogram img {
		width: 59px;
		height: 59px;
		object-fit: contain;
	}

	.role-pictogram span {
		color: var(--color-mmbs-red);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.8px;
	}

	.member:hover .role-pictogram {
		transform: rotate(-3deg) translateY(-5px) scale(1.04);
	}

	.member.reverse:hover .role-pictogram {
		transform: rotate(3deg) translateY(-5px) scale(1.04);
	}

	.home-cta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 30px;
		margin-bottom: 80px;
		padding: 38px 42px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 8px;
	}

	.home-cta h2 {
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: clamp(30px, 3vw, 42px);
	}

	.home-cta p {
		margin-top: 8px;
	}

	.home-cta .button-primary {
		flex: none;
		padding: 10px 17px;
	}

	@keyframes dotDrift {
		to {
			background-position: 32px 16px;
		}
	}

	@keyframes wordWiggle {
		0%,
		85%,
		100% {
			transform: rotate(0);
		}

		90% {
			transform: rotate(-1.5deg) scale(1.02);
		}

		95% {
			transform: rotate(1deg);
		}
	}

	@media (max-width: 900px) {
		.hero {
			grid-template-columns: 1fr;
			padding: 50px 20px;
		}

		.project-grid {
			grid-template-columns: 1fr 1fr;
		}

		.project-main {
			grid-column: 1 / -1;
			grid-row: auto;
		}

		.project-main .project-media {
			flex: none;
			aspect-ratio: 1200 / 630;
		}

		.consult-layout {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 600px) {
		.hero {
			min-height: auto;
			padding: 42px 20px 105px;
		}

		.hero h1 {
			font-size: 35px;
		}

		.hero-lead {
			font-size: 16px;
		}

		.hero-actions {
			align-items: flex-start;
			flex-direction: column;
		}

		.hero-proof {
			flex-wrap: wrap;
			gap: 16px 22px;
		}

		.project-grid {
			grid-template-columns: 1fr;
		}

		.project-main {
			grid-column: auto;
		}

		.step {
			grid-template-columns: 65px 1fr;
		}

		.process-visual {
			width: 62px;
			height: 62px;
		}

		.process-visual img {
			width: 56px;
			height: 56px;
		}

		.process-accent {
			width: 48px;
			height: 48px;
		}

		.process-visual-1 .process-accent {
			width: 56px;
			height: 56px;
		}

		.member,
		.member.reverse {
			grid-template-columns: 1fr;
		}

		.member .member-copy,
		.member.reverse .member-copy {
			grid-column: 1;
			grid-row: 2;
		}

		.member .member-photo,
		.member.reverse .member-photo {
			grid-column: 1;
			grid-row: 1;
			min-height: 380px;
			max-height: 430px;
		}

		.role-pictogram,
		.member.reverse .role-pictogram {
			right: -10px;
			bottom: 15px;
			left: auto;
		}

		.home-cta {
			align-items: flex-start;
			flex-direction: column;
			padding: 30px;
		}
	}
</style>
