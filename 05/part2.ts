function buttonFunc(button: string): (n: number) => number {
    let re
    if (re = button.match(/^\[(\d+)\]$/)) {
        const a = parseInt(re[1])
        return (n) => n * 10 + a
    } else if (re = button.match(/^\[\*(\d+)\]$/)) {
        const a = parseInt(re[1])
        return (n) => n * a
    } else if (re = button.match(/^\[\/(\d+)\]$/)) {
        const a = parseInt(re[1])
        return (n) => Math.floor(n / a)
    } else if (re = button.match(/^\[(\d+)->(\d+)\]$/)) {
        const a = parseInt(re[1])
        const b = parseInt(re[2])
        return (n) => +(n.toString().replaceAll(a.toString(), b.toString()))
    } else if (re = button.match(/^\[oct\]$/)) {
        return (n) => +(n.toString(8))
    } else if (re = button.match(/^\[bksp\]$/)) {
        return (n) => Math.floor(n / 10)
    } else {
        throw new Error("Invalid argument")
    }
}

const b1 = buttonFunc("[3]")
console.assert(b1(0) === 3)
console.assert(b1(3) === 33)

const b2 = buttonFunc("[*11]")
console.assert(b2(0) === 0)
console.assert(b2(123) === 1353)

const b3 = buttonFunc("[/7]")
console.assert(b3(118) === 16)
console.assert(b3(16) === 2)

const b4 = buttonFunc("[1->8]")
console.assert(b4(101) === 808)
const b5 = buttonFunc("[0->8]")
console.assert(b5(0) === 8)

const b6 = buttonFunc("[oct]")
console.assert(b6(123) === 173)
console.assert(b6(173) === 255)

const b7 = buttonFunc("[bksp]")
console.assert(b7(5) === 0)
console.assert(b7(26) === 2)
console.assert(b7(2) === 0)

const buttonsText = Deno.args[0].split(" ")
const buttons = buttonsText.map(buttonFunc)

const DEBUG = true

const results: Set<number> = new Set([0])

function pressButtons(value: number, previousPresses: string[]) {
    for (let i = 0; i < buttons.length; i++) {
        const bi = buttons[i]
        const ri = bi(value)
        if (results.has(ri) || ri > 9999) {
            continue
        } else {
            previousPresses.push(buttonsText[i])
            if (DEBUG) {
                console.log(ri + ": " + previousPresses.join(""))
            }
            results.add(ri)
        }
        pressButtons(ri, previousPresses)
    }
}

pressButtons(0, [])

let total = 0
for (const n of results) {
    total += n
}

console.log(total)