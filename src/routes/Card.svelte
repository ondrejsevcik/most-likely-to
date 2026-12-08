<script lang="ts">
	import { onMount } from 'svelte';
	import Button from './Button.svelte';

	export let question: string;
	export let onNextClick: () => void;

	let card: HTMLDivElement;

	// The card replaces the start screen, so move keyboard focus to "See next".
	onMount(() => card.querySelector('button')?.focus());
</script>

<div class="card" bind:this={card}>
	<h1 class="visually-hidden">Most Likely To</h1>
	<p class="question" aria-live="polite">{question}</p>

	<Button onClick={onNextClick}>See next</Button>
</div>

<style>
	.card {
		border-radius: 10px;
		background-color: var(--color-orange);
		color: var(--color-text-dark);

		display: flex;
		flex-direction: column;
		justify-content: space-between;
		height: 70vh;
		max-height: 600px;
		width: 100%;
		max-width: 500px;

		padding: 1rem;
		padding-top: 3rem;
		gap: 0.5rem;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.question {
		font-family: 'Raleway';
		font-weight: 500;
		font-size: 2.75rem;
		line-height: 1.2;
	}

	@media screen and (max-height: 400px) {
		.card {
			padding: 1rem;
			height: initial;
		}

		.question {
			/* TODO use variable fonts */
			font-size: 2rem;
		}
	}
</style>
