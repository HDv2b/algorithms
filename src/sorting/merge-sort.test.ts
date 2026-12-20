import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { mergeSort, mergeStep } from "./merge-sort";

describe("mergeStep", () => {
	it("merges two sorted arrays", () => {
		assert.deepEqual(
			mergeStep([0, 1, 2, 3], [2, 3, 4, 5]),
			[0, 1, 2, 2, 3, 3, 4, 5],
		);
	});

	it("works when one or both inputs are empty", () => {
		assert.deepEqual(mergeStep([], [2, 3, 4, 5]), [2, 3, 4, 5]);
		assert.deepEqual(mergeStep([], []), []);
	});
});

describe("mergeSort", () => {
	it("returns a new sorted array", () => {
		assert.deepEqual(
			mergeSort([6, 3, 5, 4, 7, 9, 8, 2, 1]),
			[1, 2, 3, 4, 5, 6, 7, 8, 9],
		);
	});
	it("returns a new sorted array when some values are the same", () => {
		assert.deepEqual(
			mergeSort([6, 3, 9, 5, 4, 7, 7, 3, 9, 8, 2, 1]),
			[1, 2, 3, 3, 4, 5, 6, 7, 7, 8, 9, 9],
		);
	});

	it("returns empty or single-element lists", () => {
		assert.deepEqual(mergeSort([1]), [1]);
		assert.deepEqual(mergeSort([]), []);
	});

	it("returns lists that are already sorted", () => {
		assert.deepEqual(
			mergeSort([1, 2, 3, 4, 5, 6, 7, 8, 9]),
			[1, 2, 3, 4, 5, 6, 7, 8, 9],
		);
	});

	it("sorts lists that are provided in reverse order", () => {
		assert.deepEqual(
			mergeSort([9, 8, 7, 6, 5, 4, 3, 2, 1]),
			[1, 2, 3, 4, 5, 6, 7, 8, 9],
		);
	});

  it("returns a new array without changing the input", () => {
    const input = [3, 1, 2];
    const result = mergeSort(input);

    assert.notStrictEqual(result, input);
    assert.deepEqual(result, [1, 2, 3]);
    assert.deepEqual(input, [3, 1, 2]);
  });
});
