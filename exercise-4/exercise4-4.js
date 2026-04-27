function reverseVowels(str) {
    const vowels = 'aeiouAEIOU'
    const extracted = str.split('').filter(c => vowels.includes(c)).reverse()
    
    let i = 0
    return str.split('').map(c => vowels.includes(c) ? extracted[i++] : c).join('')
}

console.log(reverseVowels('Tomatoes')) // Temotaos