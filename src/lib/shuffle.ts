/** Returns a new array with the items in random order (Fisher–Yates). */
export function shuffle<T>(items: readonly T[]): T[] {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

/**
 * Yields items in random order without repeats until every item was shown,
 * then reshuffles (avoiding showing the same item twice in a row).
 */
export function createShuffleBag<T>(items: readonly T[]): () => T {
	let bag: T[] = [];
	let last: T | undefined;

	return () => {
		if (bag.length === 0) {
			bag = shuffle(items);
			if (bag.length > 1 && bag[bag.length - 1] === last) {
				[bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
			}
		}
		last = bag.pop() as T;
		return last;
	};
}
