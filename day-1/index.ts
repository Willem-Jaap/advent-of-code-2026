
const file = Bun.file('./day-1/input.txt')
const input = await file.text();
const numbers = input.split('\n').map(entry => parseInt(entry, 10));

const map: {[key: string]: number} = {}
numbers.map(number => map[number] = (map[number] ?? 0) + 1)
const total = Object.keys(map).sort((a, b) => (map[b] ?? 0) - (map[a] ?? 0)).map(i => parseInt(i)).slice(0, 3).reduce((acc, prev) => acc * prev);

console.log(total)