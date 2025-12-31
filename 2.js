// Выведите на экран текущий месяц словом, по-русски.

let currentDate = new Date(2024,12,7);
let month = ['yanvar'];

let result = currentDate.getMonth();
console.log(month[result]);
