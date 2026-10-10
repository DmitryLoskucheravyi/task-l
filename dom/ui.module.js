
export function ToggleErrorModal(isOpen) {
    if (isOpen) {
        this.classList.remove('hide')
        this.classList.add('anim')
    } else {
        this.classList.add('hide')
    }
}