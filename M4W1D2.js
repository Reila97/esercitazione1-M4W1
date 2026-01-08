
console.log('ciao')

// ESERCIZIO 1 

function controllo(a, b) {

    return a === 50 || b === 50 || a + b === 50


    //   return (a===50 || b===50 || a+b===50)?true:false


    //    if (a===50 || b===50) {
    //          return true;
    //      } if (a+b===50) {
    //          return true;
    //      } else {
    //          return 'no match';
    //      }   
}

console.log(controllo(50, 20))
console.log(controllo(30, 50))
console.log(controllo(30, 20))
console.log(controllo(20, 20))



// ESERCIZIO 2


function rimuovi(stringa, posizione) {
    // return stringa.slice (0,posizione) + stringa.slice (posizione + 1)

    let stringaArray = stringa.split('')
    stringaArray.splice(posizione, 2)
    return stringaArray.join('')
}
console.log(rimuovi('gatto', 2))


// ESERCIZIO 3 

function range(a, b) {
    return ((a >= 40 && a <= 60) || (a >= 70 && a <= 100)) &&
        ((b >= 40 && b <= 60) || (b >= 70 && b <= 100))
}

console.log(range(50, 10))
console.log(range(50, 80))
console.log(range(20, 10))

// ESERCIZIO 4

function controlloCitta(city) {

    if (city.startsWith('los') || city.startsWith('new')) {
        return city
    }
    return false
}

console.log(controlloCitta('los angeles'))
console.log(controlloCitta('new york'))
console.log(controlloCitta('roma'))


// ESERCIZIO 5 



function sommaArray(numeri) {
    let somma = 0;
    for (let i = 0; i < numeri.length; i++) {
        somma = somma + numeri[i]
    }
    return somma
}

console.log(sommaArray([1493, 4001, 1235]))

// ESERCIZIO 6

function search(numeri) {
    return numeri.includes(1) || numeri.includes(3);
}

console.log(search([1493, 4001, 1235]))
console.log(search([1, 4001, 1235]))
console.log(search([1, 4001, 3]))
console.log(search([1493, 4001, 3]))


// ESERCIZIO 7 

function anglesFinder (gradi) {
    if (gradi < 90 ) {
        return 'acuto'
    } else if (gradi === 90) {
        return 'retto'
    } else if (gradi > 90 && gradi < 180) {
        return 'ottuso'
    } else if (gradi === 180) {
        return 'piatto'
    } else if (gradi > 180 && gradi <360) {
        return 'convesso'
    } return 'giro'
}

console.log (anglesFinder(360))
console.log (anglesFinder(230))
console.log (anglesFinder(180))
console.log (anglesFinder(100))
console.log (anglesFinder(90))
console.log (anglesFinder(20))


// ESERCIZIO 8

function createAcronymus (stringa) {

    let parole = stringa.split(' ')
    let acronimo = ''
    parole.forEach(parola => {
        acronimo += parola[0]
    })
    return acronimo.toUpperCase()
}

console.log (createAcronymus('sei un caro amico'))