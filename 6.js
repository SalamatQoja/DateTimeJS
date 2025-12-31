//  Напишите функцию formatDate(date), которая выводит дату date в формате дд.мм.гг

function formatdate(date) {
    let dd = date.getDate();
    if(dd < 10) dd = '0' + dd;

    let mm = date.getMonth() + 1;
    if(mm < 10) b = '0' + mm;

    let yy = date.getFullYear() % 100;
    if(yy < 10) yy + '0' + yy;

    return dd + '.' + mm + '.' + yy;
}

let d = new Date(2025, 0, 7);
console.log(formatdate(d));