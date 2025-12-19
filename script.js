let currentState = 'OFF';
const Text = document.getElementById('display-text');
const button = document.getElementById('btn1');

button.onclick = function () {
    if (currentState === 'OFF') {
        Text.textContent = 'ON';
        currentState = 'ON';
    } else {
        Text.textContent = 'OFF';
        currentState = 'OFF';
    }
};