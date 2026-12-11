const instructions = process.argv[process.argv.length - 1]

const colors = 'roygbv'

if (!instructions.match(/^[roygbv]*$/)) {
    throw new Error(`Invalid argument: ${instructions}`)
}

let distance = 0
let previous = 0
for (let i = 0; i < instructions.length; i++) {
    const c = instructions[i]
    const colors2 = colors.slice(previous + 1) + colors.slice(0, previous + 1)
    const mv = colors2.indexOf(c) + 1
    previous = colors.indexOf(c)
    distance += mv
}

console.log(distance)
