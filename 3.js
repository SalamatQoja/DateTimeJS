// Выведите на экран текущий день.
// Выведите на экран текущий месяц.
// Выведите на экран текущий год
// Выведите на экран номер текущего дня недели

function weekDay(date) {
    let dnya = ['Voskreseniye','Ponedelnik', 'Vtornik', 'Sreda', 'Chetverg', 'Pyatnitsa', 'Subbota'];

    return dnya[date.getDay()];
}

let date = new Date(2025, 0, 7);
console.log(date);
console.log(weekDay(date));