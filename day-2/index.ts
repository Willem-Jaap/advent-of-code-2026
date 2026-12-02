
const input = await (Bun.file('./day-2/input.txt')).text();
const letters = input.split('');

const waypoints = "roygbv".split('');

let currentIndex = 0;

const getDistance = (letters: string[]) => letters.reduce((acc, letter) => {
    const value = waypoints.findIndex((i) => i === letter)
    const distance = value - currentIndex;
    const indexedDistance = distance <= 0 ? distance + waypoints.length : distance;

    currentIndex = value
    return acc += indexedDistance
}, 0)

const total = getDistance(letters)
console.log(total);

currentIndex = 0

const values: [string, number][] = [];

letters.map(letter => {
    const index = waypoints.findIndex((i) => i === letter)
    values.push([letter, index <= 0 ? 6 : index])
})

const instructions = values.sort((a, b) => b[1] - a[1]).reduce((acc, entry) => acc + entry[0], "").split('')

const longestTotal = getDistance(instructions);
console.log(longestTotal);

