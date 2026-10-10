const colorInput = document.getElementById('color');
const brushBtn = document.getElementById('brush');
const eraserBtn = document.getElementById('eraser');
const clearAllBtn = document.getElementById('clear-all');

const sizeInput = document.getElementById('size');
const sizeValueText = document.getElementById('size-value');
const canvas = document.getElementById('canvas');

const optionContainer = document.querySelector('.option-container');
const shapesBtn = document.querySelector('#shapes-btn');
const shapesContainer = document.querySelector('.shapes-container');

const ctx = canvas.getContext('2d')

sizeValueText.textContent = `${sizeInput.value} px`

canvas.width = window.innerWidth
canvas.height = window.innerHeight

ctx.lineCap = 'round'
ctx.lineJoin = 'round'

let isDrawing = false

let tool = 'brush'

let startX = 0
let startY = 0


let canvasState = null

sizeInput.addEventListener('change', () => {
    sizeValueText.textContent = `${sizeInput.value} px`
})

canvas.addEventListener('mousedown', (e) => {
    isDrawing = true
    startX = e.offsetX
    startY = e.offsetY
    saveCanvas()

    if (tool === 'brush') {
        ctx.beginPath()
        ctx.moveTo(startX, startY)
        drawBrush(startX, startY)
    }

})

canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return

    let x = e.offsetX
    let y = e.offsetY

    if (tool === 'brush') {
        drawBrush(x, y)
    }

    if (tool === 'square' || tool === 'circle' || tool === 'triangle' || tool === 'rectangle') {
        redrawPreview()
        drawShape(x, y)
    }
})


canvas.addEventListener('mouseup', (e) => {

    if (!isDrawing) return
    isDrawing = false

    if (tool !== 'brush') {
        redrawPreview()
        drawShape(e.offsetX, e.offsetY)
    }

})

shapesBtn.addEventListener('click', () => {
    console.log(1)
    const open = document.querySelector('.anim-svg-open')
    const close = document.querySelector('.anim-svg-close')
    if (shapesContainer.classList.contains('open')) {
        shapesContainer.classList.remove('open')
        close.classList.add('close')
        close.classList.remove('open-svg')
        open.classList.add('open-svg')
        open.classList.remove('close')
    }
    else {
        open.classList.add('close')
        open.classList.remove('open-svg')
        close.classList.add('open-svg')
        close.classList.remove('close')
        shapesContainer.classList.add('open')

    }
})

shapesContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('square')) {
        setTool('square')
    }
    if (e.target.classList.contains('circle')) {
        setTool('circle')
    }
    if (e.target.classList.contains('triangle')) {
        setTool('triangle')
    }
    if (e.target.classList.contains('rectangle')) {
        setTool('rectangle')
    }
})

clearAllBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
})
eraserBtn.addEventListener('click', () => {
    setTool('brush', 'destination-out')
})
brushBtn.addEventListener('click', () => {
    setTool()
})


function setter() {
    ctx.strokeStyle = colorInput.value
    ctx.lineWidth = sizeInput.value
}

function setTool(opt = 'brush', param = 'source-over') {
    ctx.globalCompositeOperation = param
    tool = opt
}


function saveCanvas() {
    canvasState = ctx.getImageData(0, 0, canvas.width, canvas.height)
}

function redrawPreview() {
    if (!canvasState) { saveCanvas() }
    ctx.putImageData(canvasState, 0, 0)
}

function drawBrush(x, y) {
    ctx.lineTo(x, y)
    setter()
    ctx.stroke()
}

function drawShape(x, y) {
    setter()
    ctx.beginPath()

    if (tool === 'square') {
        const size = Math.max(Math.abs(x - startX), Math.abs(y - startY))
        const newX = x < startX ? startX - size : startX
        const newY = y < startY ? startY - size : startY
        ctx.rect(newX, newY, size, size)
    }
    if (tool === 'circle') {
        const radius = Math.hypot(x - startX, y - startY)
        ctx.arc(startX, startY, radius, 0, Math.PI * 2)
    }
    if (tool === 'triangle') {
        const centerX = (startX + x) / 2
        ctx.moveTo(centerX, startY)
        ctx.lineTo(x, y)
        ctx.lineTo(startX, y)
        ctx.closePath()

    }
    if (tool === 'rectangle') {
        const w = x - startX
        const h = y - startY
        ctx.rect(startX, startY, w, h)

    }

    ctx.stroke()
}

