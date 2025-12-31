// Выведите на экран текущий день недели (словом, по-русски). Создайте для этого вспомогательную функцию showDay, которая параметром принимает число, а возвращает день недели по-русски

function Seachweek(date) {
    let day = ['VS', 'PN', 'VT', 'SR', 'CHT','PN','ST'];

    return day[date.getDay(date)];

    showDay(dayy) {
       return this.day = dayy;
    }
};

let result = new Date(2025, 0, 7);
console.log(result);
console.log(result.showDay());

