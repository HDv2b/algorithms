/**
 * Returns a new Bubble-Sorted array.
 *
 * Best-Time: O(n) - cloning array + 1 pass
 * Worst-Time: O(n^2) - for each new n, we need an additional pass
 * Space: O(n) - cloning array
 *
 * @param list
 */
export function bubbleSort(list: number[]): number[] {
	const mutatedList = [...list];
	if (mutatedList.length < 2) {
		// constancy by returning a new array
		return mutatedList;
	}

	// if no changes have been made in the last run, then we're sorted.
	let needsCheck = true;

	// after first pass, the final element is going to be highest, no need to recheck
	// after 2nd pass, the 2nd-to last element will be highest...
	let passes = 0;

	while (needsCheck) {
		needsCheck = false;
		for (let i = 0; i < mutatedList.length - (1 + passes); i++) {
			const a = mutatedList[i];
			const b = mutatedList[i + 1];

			if (a > b) {
				needsCheck = true;
				mutatedList[i] = b;
				mutatedList[i + 1] = a;
			}
		}

		passes++;
	}

	return mutatedList;
}
