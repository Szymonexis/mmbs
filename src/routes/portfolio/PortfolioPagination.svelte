<script lang="ts">
	import { ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { t } from '$i18n';
	import { padNumber } from '$shared/format';
	import { PAGE_SIZE } from './model';

	let {
		currentPage,
		totalItems,
		onPageChange
	}: { currentPage: number; totalItems: number; onPageChange: (page: number) => void } = $props();

	const pageCount = $derived(Math.ceil(totalItems / PAGE_SIZE));
	const pages = $derived(Array.from({ length: pageCount }, (_, index) => index + 1));
	const firstShown = $derived((currentPage - 1) * PAGE_SIZE + 1);
	const lastShown = $derived(Math.min(currentPage * PAGE_SIZE, totalItems));
</script>

<nav class="pagination section" aria-label={$t.portfolio.pagination.label}>
	<p class="summary">
		{padNumber(firstShown)}–{padNumber(lastShown)}
		<i aria-hidden="true"></i>
		<span class="sr-only">{$t.portfolio.pagination.of}</span>
		{padNumber(totalItems)}
		{$t.portfolio.pagination.projects({ count: totalItems })}
	</p>

	<div class="controls">
		<button
			type="button"
			aria-label={$t.portfolio.pagination.previous}
			disabled={currentPage === 1}
			onclick={() => onPageChange(currentPage - 1)}
		>
			<ChevronLeft aria-hidden="true" />
		</button>

		{#each pages as page (page)}
			<button
				type="button"
				class={{ active: page === currentPage }}
				aria-label={$t.portfolio.pagination.page({ page: padNumber(page) })}
				aria-current={page === currentPage ? 'page' : undefined}
				onclick={() => onPageChange(page)}
			>
				{padNumber(page)}
			</button>
		{/each}

		<button
			type="button"
			aria-label={$t.portfolio.pagination.next}
			disabled={currentPage === pageCount}
			onclick={() => onPageChange(currentPage + 1)}
		>
			<ChevronRight aria-hidden="true" />
		</button>
	</div>
</nav>

<style>
	.pagination {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 30px;
		margin-top: -55px;
		margin-bottom: 95px;
		padding: 20px 22px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 7px 11px 7px 10px;
		background: var(--color-card);
		box-shadow: 6px 7px 0 rgb(17 35 175 / 0.1);
	}

	.summary {
		display: flex;
		align-items: center;
		gap: 9px;
		color: var(--color-mmbs-blue);
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.6px;
		text-transform: uppercase;
	}

	.summary i {
		display: block;
		width: 26px;
		height: 2px;
		transform: rotate(-2deg);
		background: var(--color-mmbs-red);
	}

	.controls {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	button {
		display: grid;
		width: 42px;
		height: 42px;
		place-items: center;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 5px;
		color: var(--color-mmbs-blue);
		font-weight: 700;
		transition:
			transform 0.18s ease,
			background-color 0.18s ease,
			color 0.18s ease,
			box-shadow 0.18s ease;
	}

	button:hover:not(:disabled) {
		transform: translateY(-2px) rotate(-1deg);
		border-color: var(--color-mmbs-red);
		color: var(--color-mmbs-red);
	}

	button.active,
	button.active:hover {
		transform: rotate(-2deg);
		border-color: var(--color-mmbs-red);
		background: var(--color-mmbs-red);
		box-shadow: 3px 3px 0 var(--color-mmbs-blue);
		color: white;
	}

	button:disabled {
		cursor: not-allowed;
		opacity: 0.28;
	}

	button :global(svg) {
		width: 19px;
		height: 19px;
	}

	@media (max-width: 600px) {
		.pagination {
			align-items: flex-start;
			flex-direction: column;
			margin-top: -35px;
			margin-bottom: 70px;
			padding: 17px;
		}

		.controls {
			width: 100%;
			justify-content: space-between;
		}
	}
</style>
