import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { bubbleSort } from "./bubble-sort";

describe("bubbleSort", () => {
	it("returns a new sorted array", () => {
		assert.deepEqual(
			bubbleSort([6, 3, 5, 4, 7, 9, 8, 2, 1]),
			[1, 2, 3, 4, 5, 6, 7, 8, 9],
		);
	});
	it("returns a new sorted array when some values are the same", () => {
		assert.deepEqual(
			bubbleSort([6, 3, 9, 5, 4, 7, 7, 3, 9, 8, 2, 1]),
			[1, 2, 3, 3, 4, 5, 6, 7, 7, 8, 9, 9],
		);
	});

	it("returns empty or single-element lists", () => {
		assert.deepEqual(bubbleSort([1]), [1]);
		assert.deepEqual(bubbleSort([]), []);
	});

	it("returns lists that are already sorted", () => {
		assert.deepEqual(
			bubbleSort([1, 2, 3, 4, 5, 6, 7, 8, 9]),
			[1, 2, 3, 4, 5, 6, 7, 8, 9],
		);
	});

	it("sorts lists that are provided in reverse order", () => {
		assert.deepEqual(
			bubbleSort([9, 8, 7, 6, 5, 4, 3, 2, 1]),
			[1, 2, 3, 4, 5, 6, 7, 8, 9],
		);
	});


  it("returns a new array without changing the input", () => {
    const input = [3, 1, 2];
    const result = bubbleSort(input);

    assert.notStrictEqual(result, input);
    assert.deepEqual(result, [1, 2, 3]);
    assert.deepEqual(input, [3, 1, 2]);
  });

});
