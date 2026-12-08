import { describe, expect, it } from 'vitest';
import { levels, questions, questionsFor } from './questions';

describe('questions', () => {
	it('every question starts with "Most likely to"', () => {
		for (const level of levels) {
			for (const q of questions[level.id]) expect(q).toMatch(/^Most likely to /);
		}
	});

	it('has no duplicates across levels', () => {
		const all = questionsFor(levels.map((l) => l.id));
		expect(new Set(all).size).toBe(all.length);
	});
});

describe('questionsFor', () => {
	it('returns only the selected levels', () => {
		expect(questionsFor(['family'])).toEqual(questions.family);
		expect(questionsFor(['spicy', 'adult'])).toEqual([...questions.spicy, ...questions.adult]);
	});

	it('ignores a level selected twice', () => {
		expect(questionsFor(['adult', 'adult'])).toEqual(questions.adult);
	});
});
