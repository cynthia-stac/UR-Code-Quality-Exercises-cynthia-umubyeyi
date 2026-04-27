function solution (n) {
    const map = [
        [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
        [100, 'C'],  [90, 'XC'],  [50, 'L'],  [40, 'XL'],
        [10, 'X'],   [9, 'IX'],   [5, 'V'],   [4, 'IV'],
        [1, 'I']
    ]

    return map.reduce((result, [value, symbol]) => {
        while (n >= value) {
            result += symbol
            n -= value
        }
        return result
    }, '')
}

console.log(solution(200))  // CC