function solution(roman) {
    const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }

    return roman.split('').reduce((sum, curr, i, arr) => {
        const current = map[curr]
        const next = map[arr[i + 1]]

        return next > current ? sum - current : sum + current
    }, 0)
}

console.log(solution('MCMXC'))