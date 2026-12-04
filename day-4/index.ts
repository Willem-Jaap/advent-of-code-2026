
const input = await (Bun.file('./day-4/input.txt')).text();
const barcodes = input.split('\n');

const getPossibleInstructions = (barcode: string) => {
    for (let length = 1; length <= barcode.length; length++) {
        const knownColors: string[] = [] // The colors that we know already
        let hasConflict = false;

        for (let letter= 0; letter < barcode.length; letter++) {
            if (barcode[letter] === '?') continue // ? is wildcard, can match anything
            const potentialLetterSlot = letter % length;

            if (knownColors[potentialLetterSlot] === undefined) {
                knownColors[potentialLetterSlot] = barcode[letter];
                continue
            }

            // Check if there is a conflict r  ?  g -> r ? r
            if (knownColors[potentialLetterSlot] !== barcode[letter]) {
                hasConflict = true;
                break;
            }
        }

        if (!hasConflict) return length;
    }   

    return 0
}

const instructions = barcodes.reduce((acc, barcode) => {
    const possibleInstructions = getPossibleInstructions(barcode)
    return acc + possibleInstructions;
}, 0)

console.log(instructions)

const singleLine = barcodes.join('');
console.log(getPossibleInstructions(singleLine))