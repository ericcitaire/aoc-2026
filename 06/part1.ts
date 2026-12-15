const manual = await Deno.readTextFile(Deno.args[0])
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

while (links.size > 1) {
    const toDelete = []
    for (const entry of links.entries()) {
        if (entry[1].size < 4) {
            toDelete.push(entry[0])
        }
    }
    for (const link of links.values()) {
        for (const light of toDelete) {
            link.delete(light)
        }
    }
    for (const light of toDelete) {
        links.delete(light)
    }
}

console.log(links.keys().next().value)
