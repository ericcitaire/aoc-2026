const forestText = await Deno.readTextFile(process.argv[process.argv.length - 1])
const forest = forestText.trim().split('\n').map(line => line.split('').map(c => c == '#'))

let count = 0
for (let y1 = 0; y1 < forest.length - 1; y1++) {
    for (let x1 = 0; x1 < forest[0].length - 1; x1++) {
        if (forest[y1][x1]) {
            for (let y2 = y1 + 1; y2 < forest.length; y2++) {
                for (let x2 = x1 + 1; x2 < forest[0].length; x2++) {
                    if (y2 - y1 == x2 - x1 && forest[y1][x2] && forest[y2][x1] && forest[y2][x2]) {
                        count++
                    }
                }
            }
        }
    }
}

console.log(count)
