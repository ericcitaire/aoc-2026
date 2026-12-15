import { rotate, flip, debugGrid } from "./grid.ts";

const DEBUG = false

const manual = await Deno.readTextFile(Deno.args[0])
const coords = [
    Deno.args[1],
    Deno.args[2],
    Deno.args[3],
]
const search = Deno.args[4]
const instructions = manual.split("\n").map((line) => line.split("-")).map((pair) => [pair[0], pair[1].split(",")])

const links = new Map<string, Set<string>>()
for (const instruction of instructions) {
    const left = instruction[0] as string
    const leftLinks = links.get(left) || new Set()
    for (const right of instruction[1]) {
        const rightLinks = links.get(right) || new Set()
        leftLinks.add(right)
        rightLinks.add(left)
        links.set(right, rightLinks)
    }
    links.set(left, leftLinks)
}

const len = Math.sqrt(links.size)
const grid: (string | undefined)[][] = new Array(len)
for (let i = 0; i < len; i++) {
    grid[i] = new Array(len)
}

function findCorner(links: Map<string, Set<string>>) {
    for (const [k, v] of links.entries()) {
        if (v.size == 2) { // found a corner
            return k
        }
    }
}

function isPlaced(n: string, grid: (string | undefined)[][]) {
    for (let y = 0; y < len; y++) {
        for (let x = 0; x < len; x++) {
            if (grid[y][x] == n) {
                return true
            }
        }
    }
    return false
}

function fillMissing(x: number, y: number, links: Map<string, Set<string>>, grid: (string | undefined)[][]) {
    if (x < grid.length - 1 && y < grid.length - 1) {
        for (const [k, v] of links.entries()) {
            if (v.has(grid[y][x + 1] as string) && v.has(grid[y + 1][x] as string) && !isPlaced(k, grid)) {
                grid[y + 1][x + 1] = k
                fillAlone(x + 1, y, links, grid)
                fillAlone(x, y + 1, links, grid)
                return true
            }
        }
    }
    return false
}

function fillAlone(x: number, y: number, links: Map<string, Set<string>>, grid: (string | undefined)[][]) {
    const n = grid[y][x]
    if (n != undefined) {
        const nLinks = links.get(n)
        if (nLinks != undefined) {
            const notPlaced = nLinks.values().filter(n => !isPlaced(n, grid)).toArray()
            if (notPlaced.length == 1) {
                const north = y > 0 ? grid[y - 1][x] : ""
                if (north == undefined) {
                    grid[y - 1][x] = notPlaced[0]
                    return true
                }
                const east = x < grid.length - 1 ? grid[y][x + 1] : ""
                if (east == undefined) {
                    grid[y][x + 1] = notPlaced[0]
                    return true
                }
                const south = y < grid.length - 1 ? grid[y + 1][x] : ""
                if (south == undefined) {
                    grid[y + 1][x] = notPlaced[0]
                    return true
                }
                const west = x > 0 ? grid[y][x - 1] : ""
                if (west == undefined) {
                    grid[y][x - 1] = notPlaced[0]
                    return true
                }
            }
        }
    }
    return false
}

let x = 0, y = 0
grid[y][x] = findCorner(links) as string
const it = links.get(grid[y][x] as string)?.values()
grid[y][x + 1] = it?.next().value
grid[y + 1][x] = it?.next().value
while (true) {
    let changes = 0
    for (y = 0; y < len; y++) {
        for (x = 0; x < len; x++) {
            if (fillMissing(x, y, links, grid)) {
                changes++
            }
            if (fillAlone(x, y, links, grid)) {
                changes++
            }
        }
    }
    if (changes == 0) {
        break
    }
}

function isAligned<T>(grid: T[][]): [number, number] | null {
    const diffs = new Set<string>()
    let diff: [number, number] = [0, 0]
    for (let y = 0; y < len; y++) {
        for (let x = 0; x < len; x++) {
            const n = parseInt(grid[y][x]! as string) // beurk...
            if (n < 4) {
                const expected = coords[n - 1].split(",").map((c: string) => parseInt(c))
                const actual = [x, y]
                diff = [expected[0] - actual[0], expected[1] - actual[1]]
                diffs.add(diff.join())
            }
        }
    }
    return diffs.size == 1 ? diff : null
}

function* everyOrientations<T>(grid: T[][]) {
    yield grid
    for (let i = 0; i < 3; i++) {
        grid = rotate(grid)
        yield grid
    }
    grid = flip(grid)
    yield grid
    for (let i = 0; i < 3; i++) {
        grid = rotate(grid)
        yield grid
    }
    grid = flip(grid)
    yield grid
    for (let i = 0; i < 3; i++) {
        grid = rotate(grid)
        yield grid
    }
    grid = rotate(flip(grid))
    yield grid
    for (let i = 0; i < 3; i++) {
        grid = rotate(grid)
        yield grid
    }
}

if (DEBUG) {
    debugGrid(grid)
    console.log('---')
}
for (const g of everyOrientations(grid)) {
    const aligned = isAligned(g)
    if (aligned) {
        const [xGap, yGap] = aligned
        if (DEBUG) debugGrid(g)
        for (let y = 0; y < len; y++) {
            for (let x = 0; x < len; x++) {
                if (g[y][x] == search) {
                    console.log([x + xGap, y + yGap].join(","))
                }
            }
        }
        break
    }
}

