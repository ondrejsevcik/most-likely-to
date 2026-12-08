<script lang="ts">
	import { onMount } from 'svelte';
	import Card from './Card.svelte';
	import { questions } from '$lib/questions';
	import { createShuffleBag } from '$lib/shuffle';

	const nextQuestion = createShuffleBag(questions);

	// Empty in the prerendered HTML; picked in the browser so every visit starts differently.
	let question = '';

	function showNext() {
		question = nextQuestion();
	}

	onMount(showNext);
</script>

<svelte:head>
	<title>Most Likely To</title>
</svelte:head>

<Card {question} onNextClick={showNext} />
