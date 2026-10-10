export function dueTimer(due, callback) {
    setTimeout(callback, due * 1000)
}

export const makeHistory = (n1, n2, opt, res, array, callback) => {
    const now = new Date().toISOString()
    const object = { n1, n2, opt, res, time: now }
    array.push(object)
    callback()
}