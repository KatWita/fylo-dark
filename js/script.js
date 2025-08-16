const input = document.querySelector('.starter__input')
const error = document.querySelector('.starter__error')
const submitBtn = document.querySelector('.btn__cta--starter')

const re =
	/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i

const clearError = () => {
	error.classList.remove('show')
}

const showError = () => {
	error.classList.add('show')
}

submitBtn.addEventListener('click', e => {
	e.preventDefault()

	if (!input.value) {
		showError()
	}

	if (re.test(input.value)) {
		clearError()
		input.value = ''
	} else {
		showError()
	}
})

input.addEventListener('keyup', () => {
	if (input.value && error.classList.contains('show')) {
		if (re.test(input.value)) {
			clearError()
		} else {
			showError()
		}
	}
})
