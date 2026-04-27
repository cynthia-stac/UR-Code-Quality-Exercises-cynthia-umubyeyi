function sumArray(arr, i = 0) {
    if (i === arr.length) return 0
    return arr[i] + sumArray(arr, i + 1)
}

console.log(sumArray([1,2,3,4,5]))