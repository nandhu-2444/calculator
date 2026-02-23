let display = document.getElementById('display');

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value.replace('%', '/100').replace('x', '*'));
    } catch (e) {
        display.value = 'Error';
        setTimeout(clearDisplay, 2000);
    }
}

// Bonus: Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        calculate();
    } else if (e.key === 'Backspace') {
        backspace();
    } else if (e.key === 'Escape') {
        clearDisplay();
    } else if (!isNaN(e.key) || ['+', '-', '*', '/', '%', '.'].includes(e.key)) {
        appendValue(e.key);
    }
});