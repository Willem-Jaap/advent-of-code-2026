
const input = await (Bun.file('./day-3/input.txt')).text();
const matrix = input.split('\n').map(row => row.split(''));

const isTree = (field: string | undefined) => field === '#'
const isGround = (field: string | undefined) => !isTree(field);

let squares = 0;

const coordinates: [number, number][] = [] 
matrix.map((row, rowIndex) => row.map((element, elementIndex) => isTree(element) ? coordinates.push([elementIndex, rowIndex]) : null))

const topEdges = coordinates.map(([x, y]) => {
    const matches = [];

    for (let i = y; i < matrix.length; i++) {
        const row = matrix[i];
        const rowMatches = []

        if (!row) continue;

        for (let j = x + 1; j < row?.length; j++) {
            if (isGround(row[j])) continue;
            rowMatches.push([j, i])
        }
        if (!rowMatches.length) continue;

        matches.push([[x, y], rowMatches])
    }
    return matches;
}).filter(items => items.length).flat();


topEdges.map(([[x1, y1], vertices], ) => {
    vertices.map(([x2, y2]) => {
        const deltaX = x2 - x1;
        const deltaY = y2 - y1;

        const x3 = x2 - deltaY;
        const y3 = y2 + deltaX;

        const x4 = x1 - deltaY;
        const y4 = y1 + deltaX;
            
        if (isTree(matrix[y3]?.[x3]) && isTree(matrix[y4]?.[x4])) squares++
    })
})

console.log(squares)


