<script lang="ts">
	import Button from './Button.svelte';
	import Card from './Card.svelte';
	import { questions } from '$lib/questions';
	import { createShuffleBag } from '$lib/shuffle';

	const nextQuestion = createShuffleBag(questions);

	// The start screen is what the prerendered HTML shows. Questions are picked in the browser,
	// so every game starts differently.
	let started = false;
	let question = '';

	function showNext() {
		question = nextQuestion();
	}

	function start() {
		showNext();
		started = true;
	}
</script>

<svelte:head>
	<title>Most Likely To – a free party game for friends</title>
</svelte:head>

{#if started}
	<Card {question} onNextClick={showNext} />
{:else}
	<section class="intro">
		<div>
			<h1>Most Likely To</h1>
			<p class="lead">
				A free party game for friends. Read a question out loud and talk about who fits best.
			</p>
			<ol>
				<li>Get together and open this on one phone.</li>
				<li>Read the question out loud.</li>
				<li>Talk about who fits best, and ask for the story behind it.</li>
			</ol>
			<p class="note">No points, no sign-up. Just good conversations.</p>
		</div>

		<Button onClick={start}>Start</Button>
	</section>
{/if}

<style>
	.intro {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 2rem;
		width: 100%;
		max-width: 500px;
		min-height: 70vh;
		padding: 2rem 1rem 1rem;
		font-family: Inter;
		--button-shadow-color: var(--color-orange);
	}

	h1 {
		font-size: 1.1rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--color-orange);
	}

	.lead {
		margin-top: 1rem;
		font-size: 1.75rem;
		font-weight: 600;
		line-height: 1.3;
	}

	ol {
		margin-top: 2rem;
		padding-left: 1.25rem;
		font-size: 1.1rem;
		line-height: 1.5;
	}

	li + li {
		margin-top: 0.5rem;
	}

	li::marker {
		color: var(--color-orange);
		font-weight: 600;
	}

	.note {
		margin-top: 1.5rem;
		font-size: 1rem;
		opacity: 0.75;
	}
</style>
