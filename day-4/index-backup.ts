
const input = await (Bun.file('./day-4/input.txt')).text();
const barcodes = input.split('\n');

const colors = "roygbv"

const getPermutations = (letters: string[]): string[][] => {
    const result = [];
    if (letters.length === 0) return [];
    if (letters.length === 1) return [letters];

    for (const letter of letters) {
        const otherLetters = letters.filter(l => l !== letter);
        const permutationsOfRemainingLetters = getPermutations(otherLetters);

        for (const remaining of permutationsOfRemainingLetters) {
            result.push([letter].concat(remaining))
        }
    }

    return result;
}

const getShortenedVersions = (permutations: string[][]) => {
    const result = [];

    const depth = permutations[0]?.length - 1
    for (let i = depth; i >= depth; i--) {
        permutations.map(permutation => {
            result.push([permutation[i - 1]])
        })
    }
    return result;
}

//   if (letters.length >= 1) {
//         const permutationOfShorterArray = getPermutations(letters.slice(0, -1))
//         result.push(permutationOfShorterArray)
//         // console.log(permutationOfShorterArray)
//     }


const getPossibleInstructions = (barcode: string) => {
    if (!barcode.includes('?')) return []
    if (barcode.split('').every(character => character === '?')) return ['r']


    const letters = barcode.split('').filter(letter => letter !== '?');
    const possibleLetters = [...new Set(letters)]

    const permutations = getPermutations(possibleLetters)
    const allPermutations = getShortenedVersions(permutations);

    // console.log([...permutations, ...allPermutations])

    return []
}

const instructions = barcodes.reduce((acc, barcode) => {
    const possibleInstructions = getPossibleInstructions(barcode)
    if (possibleInstructions.length <= 1) return acc + possibleInstructions.length
    return acc;
}, 0)

