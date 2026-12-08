<script lang="ts">
	import { onMount } from 'svelte';
	import Card from './Card.svelte';
	import { questions } from '$lib/questions';
	import { createShuffleBag } from '$lib/shuffle';

	const nextQuestion = createShuffleBag(questions);

	// The prerendered HTML shows this welcome text; the first question is picked in the browser
	// so every visit starts differently.
	let question = 'Get your friends together and tap "See next" for a question.';

	function showNext() {
		question = nextQuestion();
	}

	onMount(showNext);
</script>

<svelte:head>
	<title>Most Likely To – a free party game for friends</title>
</svelte:head>

<header>
	<h1>Most Likely To</h1>
	<p class="rules">Read it out loud. On 3, everyone points at who fits best.</p>
</header>

<Card {question} onNextClick={showNext} />

<style>
	header {
		width: 100%;
		max-width: 500px;
		margin-bottom: 1rem;
		text-align: center;
	}

	h1 {
		font-family: Inter;
		font-weight: 600;
		font-size: 1rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--color-orange);
	}

	.rules {
		margin-top: 0.25rem;
		font-family: Inter;
		font-size: 0.95rem;
		line-height: 1.4;
		opacity: 0.85;
	}
</style>
