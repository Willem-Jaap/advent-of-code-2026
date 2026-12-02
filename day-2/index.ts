
const input = await (Bun.file('./day-2/input.txt')).text();
const letters = input.split('');

const waypoints = "roygbv".split('');

let currentIndex = 0;

const total = letters.reduce((acc, letter) => {
    const value = waypoints.findIndex((i) => i === letter)
    const distance = value - currentIndex;
    const indexedDistance = distance <= 0 ? distance + waypoints.length : distance;

    currentIndex = value
    return acc += indexedDistance
}, 0)

console.log(total)
