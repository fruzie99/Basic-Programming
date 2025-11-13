function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

function evenOdd(num) {
    return num % 2 === 0;
}

// testing                  //outputs of testss
console.log(isPrime(7));   // true
console.log(evenOdd(8));   // true
console.log(evenOdd(5));   // false
