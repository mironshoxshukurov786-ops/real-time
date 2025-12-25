// let data = new Date()

// console.log(data);
// console.log(data.getDate());
// console.log(data.getDay());
// console.log(data.getFullYear());
// console.log(data.getHours());
// console.log(data.getMilliseconds());
// console.log(data.getMinutes());
// console.log(data.getSeconds());
// console.log(data.getMonth());

let hour = document.querySelector('.hour')
let min = document.querySelector('.min')
let sec = document.querySelector('.sec')
let milisek = document.querySelector('.milisek')
let dots = document.querySelectorAll('.dote')

setInterval(() => {
    let data = new Date()
    hour.textContent = addZero(data.getHours())
    min.textContent = addZero(data.getMinutes())
    sec.textContent = addZero(data.getSeconds())
    milisek.textContent = addZero(Math.floor(data.getMilliseconds() / 10))
}, 10);

function addZero(num) {
    return num < 10 ? "0" + num : num
}

setInterval(() => {
    dots.forEach(dot => {
        // add, remove, has, toggle
        dot.classList.toggle('opacity')
    })
}, 500);