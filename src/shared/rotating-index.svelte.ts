import { onMount } from 'svelte';

export class RotatingIndex {
	current = $state(0);

	constructor(getLength: () => number, intervalMs: number) {
		onMount(() => {
			if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

			const intervalId = setInterval(() => {
				this.current = (this.current + 1) % getLength();
			}, intervalMs);

			return () => clearInterval(intervalId);
		});
	}
}
