export function rotate<T>(grid: T[][]) {
    const len = grid.length
    const newGrid = new Array(len)
    for (let y = 0; y < len; y++) {
        newGrid[y] = new Array(len)
        for (let x = 0; x < len; x++) {
            newGrid[y][x] = grid[len - x - 1][y]
        }
    }

    return newGrid
}

export function flip<T>(grid: T[][]) {
    const len = grid.length
    const newGrid = new Array(len)
    for (let y2 = 0, y1 = len - 1; y2 < len; y2++, y1--) {
        newGrid[y2] = grid[y1]
    }
    return newGrid
}

export function debugGrid<T>(grid: T[][]) {
    for (const line of grid) {
        console.log(line.join(" "))
    }
} 
