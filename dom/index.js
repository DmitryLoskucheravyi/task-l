
import { ToggleErrorModal as toggle } from "./ui.module.js"
import { dueTimer, makeHistory } from "./timer.module.js"
const num1 = document.querySelector('.num1')
const option = document.querySelector('.option')
const num2 = document.querySelector('.num2')
const equall = document.querySelector('.equall')
const result = document.querySelector('.res')
const errorBlock = document.querySelector('.error_option')
const p = errorBlock.querySelector('p')
const historyCon = document.querySelector('.history_container')

errorBlock.toggle = toggle

const history = []

equall.addEventListener('click', () => {
    const n1 = +num1.value.trim()
    const n2 = +num2.value.trim()
    const opt = option.value.trim()

    if (!n1) {
        errorBlock.toggle(true)
        p.textContent = 'Введіть перше число'
        dueTimer(3, errorBlock.toggle.bind(errorBlock))
    }
    if (!n2) {
        errorBlock.toggle(true)
        p.textContent = 'Введіть друге число'
        dueTimer(3, errorBlock.toggle.bind(errorBlock))
    }
    if (!opt) {
        errorBlock.toggle(true)

        p.textContent = 'Введіть оператор'
        dueTimer(3, errorBlock.toggle.bind(errorBlock))
    }
    if (n1 && n2 && opt) {
        math(n1, n2, opt)

    }
})



const render = () => {
    historyCon.innerHTML = ''
    history.forEach(({ n1, n2, opt, res, time }) => {
        const block = document.createElement('div')
        block.classList.add('history_box')
        block.innerHTML = `
        <span class="time_history">${time.slice(0, 10)}</span>
        <p>${n1}</p>
        <p>${opt}</p>
        <p>${n2}</p>
        <p>=</p>
        <p>${res}</p>
        `
        historyCon.append(block)
    })
}


const math = (n1, n2, opt, array, callback, timer, historyCreator, errorBlock, outer, inner) => {
    let res = 0
    switch (opt) {
        case '+':
            res = n1 + n2;
            outer.value = res
            break;
        case '-':
            res = n1 - n2;
            outer.value = res
            break;
        case '/':
            res = n1 / n2;
            outer.value = res
            break;
        case ':':
            res = n1 / n2;
            outer.value = res
            break;
        case '*':
            res = n1 * n2;

            outer.value = res
            break;
        case 'x':
            res = n1 * n2;
            outer.value = res
            break;
        case '>':
            res = n1 > n2;
            outer.value = res
            break;
        case '<':
            res = n1 < n2;
            outer.value = res
            break;
        default:
            errorBlock.toggle(true)
            p.textContent = `оператора ${opt} не існує.`
            timer(3, errorBlock.toggle.bind(errorBlock))
    }

    if (opt) {
        historyCreator(n1, n2, opt, res, array, callback)
    }

}





















































































































































// const buttonPlus = document.querySelector('.plus')
// const buttonMinus = document.querySelector('.minus')
// const buttonReset = document.querySelector('.reset')
// const p = document.querySelector('p')
// let counter = 0
// p.textContent = 'count: ' + counter
// buttonPlus.addEventListener('click', function () {
//     counter += 1
//     p.textContent = 'count: ' + counter
// })
// buttonMinus.addEventListener('click', function () {
//     counter -= 1
//     p.textContent = 'count: ' + counter
// })
// buttonReset.addEventListener('click', function () {
//     counter = 0
//     p.textContent = 'count: ' + counter
// })




