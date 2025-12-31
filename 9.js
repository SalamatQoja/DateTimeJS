// Выведите на экран количество секунд, которое осталось до конца дня.

function second() {
    let now = new Date();
    let end = new Date(now);

    end.setHours(23,59,59,999);

    let result = end - now;
    return Math.floor(result / 1000);
}

console.log(second());