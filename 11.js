//  Напишите сценарий, который по заданному времени определяет количество минут, прошедших от начала текущего занятия.

function minuteClassStarted(starttime) {
    let now = new Date();
    let start = new Date();

    let[vremya, minut] = starttime.split(':');
    start.setHours(parseInt(vremya), parseInt(minut), 0, 0);

    let result = now - start;

    if(result < 0) return 0;
    return Math.floor(result / (1000 * 60));
}

let starttime = '09:30';
console.log(starttime);