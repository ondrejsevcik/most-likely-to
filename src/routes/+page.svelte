<script lang="ts">
	import Button from './Button.svelte';
	import Card from './Card.svelte';
	import { onMount, tick } from 'svelte';
	import { levels, questionsFor, type Level } from '$lib/questions';
	import { createShuffleBag } from '$lib/shuffle';

	const STORAGE_KEY = 'levels';

	// The start screen is what the prerendered HTML shows. Questions are picked in the browser,
	// so every game starts differently.
	let started = false;
	let question = '';
	let selected: Level[] = ['family'];
	let nextQuestion: () => string;
	let mounted = false;
	let intro: HTMLElement;

	// One shuffle bag per selection, so going back and starting again with the same levels
	// keeps the "no repeats until every question was shown" promise.
	const bags = new Map<string, () => string>();

	// Remember the group's last pick. Storage can be unavailable (private mode), so ignore errors.
	onMount(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
			if (Array.isArray(saved)) {
				const valid = levels.map((l) => l.id).filter((id) => saved.includes(id));
				if (valid.length > 0) selected = valid;
			}
		} catch {
			// keep the default
		}
		mounted = true;
	});

	function toggle(level: Level) {
		if (selected.includes(level)) {
			// At least one level always stays on, so there are questions to show.
			if (selected.length > 1) selected = selected.filter((l) => l !== level);
		} else {
			selected = levels.map((l) => l.id).filter((id) => id === level || selected.includes(id));
		}
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
		} catch {
			// not remembered, that's fine
		}
	}

	function showNext() {
		question = nextQuestion();
	}

	function start() {
		const key = selected.join();
		if (!bags.has(key)) bags.set(key, createShuffleBag(questionsFor(selected)));
		nextQuestion = bags.get(key)!;
		showNext();
		started = true;
	}

	async function backToStart() {
		started = false;
		// The card's focused button is gone, so move focus to the Start button.
		await tick();
		intro.querySelector<HTMLButtonElement>('.bottom > button')?.focus();
	}
</script>

<svelte:head>
	<title>Most Likely To – a free party game for friends</title>
</svelte:head>

{#if started}
	<Card {question} onNextClick={showNext} onChangeLevelClick={backToStart} />
{:else}
	<!-- data-ready marks hydration, so tests don't click before handlers are attached. -->
	<section class="intro" bind:this={intro} data-ready={mounted || undefined}>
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

		<div class="bottom">
			<fieldset>
				<legend>How spicy?</legend>
				<div class="chips">
					{#each levels as level (level.id)}
						<button
							type="button"
							class="chip"
							aria-pressed={selected.includes(level.id)}
							aria-disabled={selected.length === 1 && selected[0] === level.id}
							title={selected.length === 1 && selected[0] === level.id
								? 'Pick another level first'
								: undefined}
							on:click={() => toggle(level.id)}
						>
							<span aria-hidden="true">{level.emoji}</span>
							{level.label}
						</button>
					{/each}
				</div>
			</fieldset>

			<Button onClick={start}>Start</Button>
		</div>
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

	.bottom {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	fieldset {
		border: 0;
		padding: 0;
		margin: 0;
	}

	legend {
		padding: 0;
		margin-bottom: 0.75rem;
		font-size: 0.9rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--color-orange);
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.6rem 1rem;
		border: 2px solid var(--color-orange);
		border-radius: 999px;
		background: transparent;
		color: white;
		font-family: Inter;
		font-size: 1rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.chip[aria-pressed='true'] {
		background: var(--color-orange);
		color: var(--color-text-dark);
	}

	.chip:focus-visible {
		outline: 2px solid white;
		outline-offset: 2px;
	}

	.note {
		margin-top: 1.5rem;
		font-size: 1rem;
		opacity: 0.75;
	}
</style>
