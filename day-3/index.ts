
const input = await (Bun.file('./day-3/input.txt')).text();
const matrix = input.split('\n').map(row => row.split(''));

const isTree = (field: string | undefined) => field === '#'
const isGround = (field: string | undefined) => !isTree(field);

let squares = 0;

matrix.map((row, rowIndex) => {
    row.map((element, elementIndex) => {
        if (isGround(element)) return;

        const topIndexes = row.reduce((acc: number[], current, siblingIndex) => {
            if (isTree(current) && siblingIndex > elementIndex) acc.push(siblingIndex); 
            return acc;
        }, [])

        topIndexes.map(topIndex => {
            const bottomRow = matrix[rowIndex + topIndex - elementIndex];
            if (!bottomRow || isGround(bottomRow[elementIndex]) || isGround(bottomRow[topIndex])) return;
            squares++
        })
    })
});

console.log(squares);