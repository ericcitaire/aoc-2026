'use strict'
const forestText = await Deno.readTextFile(process.argv[process.argv.length - 1])
const forest = forestText.trim().split('\n').map(line => line.split('').map(c => c == '#'))

interface Square {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}

function rotate({ x1, y1, x2, y2 }: Square, n: number, forest: boolean[][]) {
    if (x1 + n >= forest[0].length || x1 + n < 0 || x2 - n < 0 || x2 - n >= forest.length || y1 + n >= forest.length || y1 + n < 0 || y2 - n < 0 || y2 - n >= forest.length) {
        return false
    }
    const square = forest[y1][x1 + n] && forest[y1 + n][x2] && forest[y2 - n][x1] && forest[y2][x2 - n]
    if (square) {
        return [ `${y1},${x1 + n}`, `${y1 + n},${x2}`, `${y2 - n},${x1}`, `${y2},${x2 - n}` ]
    }
    return square
}

const squares = []
for (let y1 = 0; y1 < forest.length - 1; y1++) {
    for (let x1 = 0; x1 < forest[0].length - 1; x1++) {
        for (let y2 = y1 + 1; y2 < forest.length; y2++) {
            for (let x2 = x1 + 1; x2 < forest[0].length; x2++) {
                if (y2 - y1 == x2 - x1) {
                    for (let i = y1 - y2; i <= y2 - y1; i++) {
                        const square = rotate({ x1, y1, x2, y2 }, i, forest)
                        if (square) {
                            square.sort()
                            squares.push(square.join(' '))
                        }
                    }
                }
            }
        }
    }
}

console.log(new Set(squares).size)

