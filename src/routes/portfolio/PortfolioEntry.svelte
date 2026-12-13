<script lang="ts">
	import { ArrowDown, ArrowUp, ExternalLink, GlobeCode, Link } from '@lucide/svelte';
	import { t } from '$i18n';
	import { padNumber } from '$shared/format';
	import { LABEL_TRANSLATION_KEYS, type PortfolioItem } from './model';
	import ProjectImage from './ProjectImage.svelte';

	let {
		item,
		index,
		open,
		hidden,
		onToggle
	}: {
		item: PortfolioItem;
		index: number;
		open: boolean;
		hidden: boolean;
		onToggle: () => void;
	} = $props();

	const project = $derived($t.portfolio.projects[item.key]);
	const detailsId = $derived(`${item.key}-details`);
	const meta = $derived([
		formatYears(item),
		...item.labels.map((label) => $t.portfolio.label[LABEL_TRANSLATION_KEYS[label]])
	]);

	function formatYears({ startDate, endDate }: PortfolioItem): string {
		const from = String(startDate.getFullYear());

		if (endDate !== 'now' && endDate.getFullYear() === startDate.getFullYear()) {
			return from;
		}

		const to = endDate === 'now' ? $t.portfolio.dates.now : String(endDate.getFullYear());

		return $t.portfolio.dates.range({ from, to });
	}

	// mediaList exists only on some projects, hence the cast.
	function getMediaLabel(label: string): string {
		return (project as { mediaList?: Record<string, string> }).mediaList?.[label] ?? label;
	}
</script>

<article id={item.key} class={['entry', index % 2 === 1 && 'reverse']} {hidden}>
	<div class="media">
		<ProjectImage {item} {index} class="media-image" />
		<span class="index">{padNumber(index + 1)}</span>
		<a
			class="website"
			href={item.url}
			target="_blank"
			rel="external noopener noreferrer"
			aria-label={$t.portfolio.openWebsite({ title: project.title })}
		>
			<GlobeCode aria-hidden="true" />
		</a>
	</div>

	<div class="copy">
		<p class="meta">
			{#each meta as part, partIndex (partIndex)}
				{#if partIndex > 0}
					<i aria-hidden="true"></i>
				{/if}
				<span>{part}</span>
			{/each}
		</p>

		<h2>{project.title}</h2>
		<p class="summary">{project.shortDescription}</p>

		<ul class="tags">
			{#each project.tags as tag (tag)}
				<li>{tag}</li>
			{/each}
		</ul>

		{#if project.description.length > 0}
			<button
				type="button"
				class="toggle"
				aria-expanded={open}
				aria-controls={detailsId}
				onclick={onToggle}
			>
				{open ? $t.portfolio.closeProject : $t.portfolio.openProject}
				{#if open}
					<ArrowUp aria-hidden="true" />
				{:else}
					<ArrowDown aria-hidden="true" />
				{/if}
			</button>

			<div id={detailsId} class={['details', open && 'open']} inert={!open}>
				<div>
					{#each project.description as paragraph, paragraphIndex (paragraphIndex)}
						<p>{paragraph}</p>
					{/each}

					{#if item.mediaList.length > 0}
						<h3>{$t.portfolio.relatedAssets}</h3>
						<ul class="assets">
							{#each item.mediaList as { url, label } (url)}
								<li>
									<a href={url} target="_blank" rel="external noopener noreferrer">
										<Link aria-hidden="true" />
										{getMediaLabel(label)}
									</a>
								</li>
							{/each}
						</ul>
					{/if}

					<a class="visit" href={item.url} target="_blank" rel="external noopener noreferrer">
						{$t.portfolio.visitProject}
						<ExternalLink aria-hidden="true" />
					</a>
				</div>
			</div>
		{/if}
	</div>
</article>

<style>
	.entry {
		position: relative;
		display: grid;
		grid-template-columns: 1.08fr 0.92fr;
		gap: 48px;
		align-items: center;
		padding: 28px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 9px 14px 8px 12px;
		background: var(--color-card);
		box-shadow: 8px 9px 0 rgb(199 38 59 / 0.12);
	}

	.entry::before {
		position: absolute;
		top: -5px;
		right: -5px;
		width: 58px;
		height: 58px;
		transform: rotate(1deg);
		border-top: 4px solid var(--color-mmbs-red);
		border-right: 4px solid var(--color-mmbs-red);
		border-radius: 0 10px 0 0;
		content: '';
	}

	.entry.reverse {
		grid-template-columns: 0.92fr 1.08fr;
	}

	.entry.reverse::before {
		right: auto;
		left: -5px;
		transform: rotate(-1deg);
		border-right: 0;
		border-left: 4px solid var(--color-mmbs-red);
		border-radius: 10px 0 0;
	}

	.entry.reverse .media {
		grid-column: 2;
	}

	.entry.reverse .copy {
		grid-column: 1;
		grid-row: 1;
	}

	.media {
		position: relative;
		box-sizing: content-box;
		min-height: 360px;
		overflow: hidden;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 7px;
		background: #efefea;
	}

	.media :global(.media-image) {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		background: #e6e7df;
		object-fit: cover;
		transition: transform 0.5s ease;
	}

	.entry:hover .media :global(.media-image) {
		transform: scale(1.025);
	}

	.index {
		position: absolute;
		top: 13px;
		left: 13px;
		padding: 5px 8px;
		border: 2px solid var(--color-mmbs-red);
		border-radius: 3px;
		background: var(--color-card);
		color: var(--color-mmbs-red);
		font-family: var(--font-unbounded);
		font-size: 11px;
	}

	.website {
		position: absolute;
		right: 13px;
		bottom: 13px;
		display: grid;
		width: 48px;
		height: 48px;
		place-items: center;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 50%;
		background: var(--color-card);
		color: var(--color-mmbs-red);
		transition:
			transform 0.25s ease,
			background-color 0.25s ease,
			color 0.25s ease;
	}

	.website:hover {
		transform: rotate(-12deg) scale(1.06);
		background: var(--color-mmbs-red);
		color: white;
	}

	.website :global(svg) {
		width: 22px;
		height: 22px;
	}

	.copy {
		min-width: 0;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 9px;
		color: var(--color-mmbs-red);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.7px;
		text-transform: uppercase;
	}

	.meta i {
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background: var(--color-mmbs-red);
	}

	h2 {
		margin: 13px 0 17px;
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: clamp(30px, 3.1vw, 45px);
		font-weight: 400;
		line-height: 1.1;
		overflow-wrap: anywhere;
	}

	.summary {
		margin-bottom: 20px;
		font-size: 17px;
		line-height: 1.55;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 9px;
		margin-bottom: 24px;
	}

	.tags li {
		padding: 7px 11px;
		border: 1.75px solid var(--color-mmbs-blue);
		border-radius: 99px;
		color: var(--color-mmbs-blue);
		font-size: 13px;
		line-height: 1.2;
	}

	.toggle {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		padding: 9px 13px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 4px;
		color: var(--color-mmbs-blue);
		font-weight: 600;
	}

	.toggle :global(svg) {
		width: 18px;
		height: 18px;
		color: var(--color-mmbs-red);
	}

	.details {
		display: grid;
		grid-template-rows: 0fr;
		opacity: 0;
		transition:
			grid-template-rows 0.35s ease,
			margin-top 0.35s ease,
			opacity 0.3s ease;
	}

	.details.open {
		grid-template-rows: 1fr;
		margin-top: 20px;
		opacity: 1;
	}

	.details > div {
		min-height: 0;
		overflow: hidden;
		padding-inline: 6px;
		margin-inline: -6px;
	}

	.details p {
		margin-bottom: 15px;
		line-height: 1.55;
	}

	.details h3 {
		margin-bottom: 8px;
		color: var(--color-mmbs-blue);
		font-weight: 700;
	}

	.assets {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin-bottom: 18px;
	}

	.details a {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		width: fit-content;
		color: var(--color-mmbs-blue);
		font-weight: 600;
	}

	.assets a:hover {
		text-decoration: underline;
	}

	.visit {
		margin-bottom: 6px;
		border-bottom: 2px solid var(--color-mmbs-red);
	}

	.details a :global(svg) {
		flex-shrink: 0;
		width: 17px;
		height: 17px;
		color: var(--color-mmbs-red);
	}

	@media (max-width: 900px) {
		.entry,
		.entry.reverse {
			grid-template-columns: 1fr;
		}

		.entry.reverse .media,
		.entry.reverse .copy {
			grid-column: 1;
			grid-row: auto;
		}
	}

	@media (max-width: 600px) {
		.entry {
			gap: 26px;
			padding: 16px;
		}

		.media {
			min-height: 260px;
		}
	}
</style>
