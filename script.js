const display = document.getElementById('display');
const keys = document.querySelectorAll('.key');
let capsLock = false;

keys.forEach(key => {
    key.addEventListener('click', () => {
        const keyText = key.innerText;

        if (keyText === 'Backspace') {
            display.value = display.value.slice(0, -1);
        } else if (keyText === 'Space') {
            display.value += ' ';
        } else if (keyText === 'Enter') {
            display.value += '\n';
        } else if (keyText === 'Caps') {
            capsLock = !capsLock;
            key.style.background = capsLock ? '#34d399' : ''; // Đổi màu khi bật Caps Lock
        } else if (['Shift','Ctrl','Alt','Tab'].includes(keyText)) {
            // Không làm gì
        } else {
            display.value += capsLock ? keyText.toUpperCase() : keyText.toLowerCase();
        }
    });
});
