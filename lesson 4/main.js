let num = prompt("Введите число:");

num = Number(num);

if (isNaN(num) || num === 0 && Object.is(num, -0) === false && String(num).trim() === "") {
    alert("Введите только числа");
} else if (num % 2 === 0) {
    alert("четное");
} else {
    alert("нечетное");
}