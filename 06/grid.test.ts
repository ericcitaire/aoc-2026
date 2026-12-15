import { expect } from "@std/expect"
import { rotate, flip } from "./grid.ts"

Deno.test("A 2x2 grid rotates", () => {
    const original = [
        [1, 2],
        [3, 4],
    ]
    const expected = [
        [3, 1],
        [4, 2],
    ]
    expect(rotate(original)).toEqual(expected)
})

Deno.test("A 3x3 grid rotates", () => {
    const original = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ]
    const expected = [
        [7, 4, 1],
        [8, 5, 2],
        [9, 6, 3],
    ]
    expect(rotate(original)).toEqual(expected)
})

Deno.test("A 2x2 grid flips", () => {
    const original = [
        [1, 2],
        [3, 4],
    ]
    const expected = [
        [3, 4],
        [1, 2],
    ]
    expect(flip(original)).toEqual(expected)
})

Deno.test("A 3x3 grid flips", () => {
    const original = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ]
    const expected = [
        [7, 8, 9],
        [4, 5, 6],
        [1, 2, 3],
    ]
    expect(flip(original)).toEqual(expected)
})
