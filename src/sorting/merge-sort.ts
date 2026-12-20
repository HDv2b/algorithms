/**
 * Returns a new array sorted using the Merge Sort.
 * Uses bottom-up rather than conventional recursive midpoint splitting.
 *
 * Time: O(n * log(n)) - for each new element, log(n) merge steps, with up to n checks per merge.
 * Space: O(n)
 *
 * @param list
 */
export function mergeSort(list: number[]): number[] {
	if (list.length < 2) {
		// constancy by returning a new array
		return [...list];
	}

	let chunks = list.map((n) => [n]);
	while (chunks.length > 1) {
		const chunksMerged = [];
		for (let i = 0; i < chunks.length; i += 2) {
			if (i + 1 < chunks.length) {
				chunksMerged.push(mergeStep(chunks[i], chunks[i + 1]));
			} else {
				chunksMerged.push(chunks[i]);
			}
		}

		chunks = chunksMerged;
	}

	return chunks[0];
}

/**
 * Takes two sorted arrays and builds a third by copying the lowest value from each one.
 * Once one array is used, the remainders in the other array are copied over
 *
 * Time: O(a+b) simplifies to O(n) - one new element = one new check
 *
 * @param a
 * @param b
 */
export function mergeStep(a: number[], b: number[]): number[] {
	let aI = 0,
		bI = 0;
	const out = [];

	while (aI < a.length && bI < b.length) {
		if (a[aI] <= b[bI]) {
			out.push(a[aI]);
			aI++;
		} else {
			out.push(b[bI]);
			bI++;
		}
	}

	while (bI < b.length) {
		out.push(b[bI++]);
	}

	while (aI < a.length) {
		out.push(a[aI++]);
	}

	return out;
}
