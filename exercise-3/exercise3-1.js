function nestingLevel(arr) {
    if (!Array.isArray(arr)) return 0
    return 1 + Math.max(0, ...arr.map(nestingLevel))
}

function flattenArray(arr) {
    return arr.flat(nestingLevel(arr))
}

console.log(nestingLevel([1, 2, 3]))              // 1
console.log(nestingLevel([1, [2, 3]]))           // 2
console.log(nestingLevel([1, [2, [3, [4]]]]))   // 42