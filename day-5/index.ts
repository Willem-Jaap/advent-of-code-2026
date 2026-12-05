const input = await (Bun.file('./day-5/input.txt')).text();
const buttons = input.split('] ').map(button => button.replace('[', '').replace(']', ''))

const getPermutations = (buttons: string[], maxDepth: number) => {
    const depth = Math.min(maxDepth, buttons.length);
    const results: string[][] = [];

    const permutate = (queue: string[] = []) => {
        if (queue.length === depth) {
            results.push(queue);
            return
        }

        for (let button of buttons) {
            permutate(queue.concat(button));
        }
    };

    permutate();
    return results;
};

const existingNumbers = new Set<number>();

const getNumbers = (combinations: string[][]) => combinations.reduce((currentHighest, combination) => {
    let value = 0;
    combination.map(button => {
        // Backspace
        if (button === 'bksp') {
            if (value === 0) return;
            value = parseInt(value.toString().slice(0, -1));
        };

        // Single number
        if (!isNaN(button)) { // The button is a valid number, no instructions
            if (value === 0) return value = parseInt(button)
            
            value = parseInt(`${value}${button}`)
        } 

        // Multiply
        if (button.startsWith('*')) {
            return value *= parseInt(button.replace('*', ''))
        }

        // Divide
        if (button.startsWith('/')) {
            return value = Math.floor(value /(parseInt(button.replace('/', ''))))
        }

        // Mutate
        if (button.includes('->')) {
            const [from, to] = button.split('->') as [string, string]
            value = parseInt(value.toString().replaceAll(from, to));
        }

        // Octal
        if (button === 'oct') {
            value = parseInt(value.toString(8))
        }
    })
   

    if (Number.isNaN(value) || existingNumbers.has(value) || value.toString().length > 4) return currentHighest;

    existingNumbers.add(value);
    return currentHighest + value;
}, 0)


const combinations = getPermutations(buttons, 3);
const highest = getNumbers(combinations)
console.log(highest)
// const maxCombinations = getPermutations(buttons, buttons.length)
console.log(highest);
// console.log(maxCombinations);
