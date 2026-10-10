const input = document.querySelector('.input')
const input2 = document.querySelector('.input2')
const input3 = document.querySelector('.input3')
const button = document.querySelector('.button')
const div = document.querySelector('.comms')
const api = 'http://localhost:3000'
const answers = api + '/answers'





button.addEventListener('click', (e) => {
    e.preventDefault()
    if (!input.value || !input2.value || !input3.value) return
    fetch(answers, {
        method: 'POST', headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            content: input.value,
            name: input2.value,
            email: input3.value,
        })
    }).then((res) => {
        res.json()
    }).then((res) => {
        console.log(res)
    })
})


async function render() {
    const data = await fetch(answers);
    const res = await data.json()
    console.log(res)
div.innerHTML = ``
    res.forEach(({ content, name, email }, id) => {
        const comment = document.createElement('div')
        comment.classList.add('comment')
        comment.innerHTML = `
        <span>${id + 1}</span>
        <p>${content}</p>
        <div class="comm-info">
        <p>${name}</p>
        <p>${email}</p>
        </div>
        `
        div.append(comment)
    })
}

render()