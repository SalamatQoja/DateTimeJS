// Определить, сколько дней осталось до нового учебного года.

function shkolugoda1() {
    let den = new Date();
    let shkolugoda = new Date(den.getFullYear(), 8, 1);

    if (den > shkolugoda) {
        shkolugoda = new Date(den.getFullYear() + 1, 8, 1);
    }

    
    let result = shkolugoda - den;
    return Math.ceil(result / (1000 * 60 * 60 * 24));
}

console.log(`do novogo uchebniy goda ostalos ${shkolugoda1()} den `)