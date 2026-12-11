const instructions = process.argv[process.argv.length - 1]

const colors = 'roygbv'

if (!instructions.match(/^[roygbv]*$/)) {
    throw new Error(`Invalid argument: ${instructions}`)
}

const count = instructions.split('').map((c) => [c, 1]).reduce((acc, curr) => {
    acc[curr[0]] = acc[curr[0]] + curr[1]
    return acc
}, { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 })

let distance = 0
let previous = 0
for (let i = 0; i < instructions.length; i++) {
    let c = null
    const colors2 = colors.slice(previous + 1) + colors.slice(0, previous + 1)
    for (let j = colors2.length - 1; j >= 0; j--) {
        c = colors2[j]
        if (count[c] > 0) {
            count[c]--
            break
        }
    }
    const mv = colors2.indexOf(c) + 1
    previous = colors.indexOf(c)
    distance += mv
}

console.log(distance)
