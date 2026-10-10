
const n1 = document.querySelector(".n1-input")
const option = document.querySelector(".option-input")
const n2 = document.querySelector(".n2-input")
const equeal = document.querySelector(".equeal")
const btn = document.querySelector(".equeal-btn")
btn.addEventListener("click", () => {
    switch (option.value) {
        case "+":
            equeal.textContent = +n1.value + +n2.value
            break
        case "-":
            equeal.textContent = +n1.value - +n2.value
            break
        case "/":
            equeal.textContent = +n1.value / +n2.value
            break
        case "*":
            equeal.textContent = +n1.value * +n2.value
            break
    }
})