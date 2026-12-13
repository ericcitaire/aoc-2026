const barcode = Deno.args[0]

const trimmedBarcode = barcode.replaceAll("?", " ").trimStart().replaceAll(" ", "?").split('')

out: for (let i = 0; i <= trimmedBarcode.length; i++) {
    const pat = trimmedBarcode.slice(0, i)
    for (let c = 0; c < trimmedBarcode.length; c++) {
        const left = pat[c % pat.length]
        const right = trimmedBarcode[c]
        if (left == '?' && right != '?') {
            pat[c % pat.length] = right
        }
        if (left != '?' && right != '?' && left != right) {
            continue out
        }
    }
    const n = barcode.length - trimmedBarcode.length
    // console.log((pat.slice(n).join('') + pat.slice(0, n).join('')).replaceAll('?', 'y'))
    console.log(pat.length == 0 ? 1 : pat.length)
    break
}

