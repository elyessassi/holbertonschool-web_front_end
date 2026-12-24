function isprime(n) {
    if (n == 2) {
        return (true)
    }
    else {
        for (let i = 2; i < n; i = i + 1) {
            if (Number.isInteger(n / i)) {
                return (false)
            }
        }
        return (true)
    }
}

function countPrimeNumbers() {
    let primenumbers = 0
    function test() {
        for (let i = 2; i < 101; i = i + 1) {
            if (isprime(i) == true) {
                primenumbers = primenumbers + 1
            }
        }
    }
    test()
    console.log(primenumbers)
}
for (let i = 0; i < 100; i = i + 1) {
    setTimeout(countPrimeNumbers, 0)
}
console.log(`Execution time of calculating prime numbers 100 times was ${performance.now()} milliseconds.`)
