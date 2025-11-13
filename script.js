const buttons = document.querySelectorAll('button');
const screen = document.querySelector('.screen');

let buffer1 = '';
let operator = '';
let buffer2 = '';
let result = 0;

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        let input = e.target.name;
        // managing operations after first result
        if (result != 0 && !isNaN(input)) {
            result = 0;
            buffer1 = input;
        } else if (result != 0 && isNaN(input)) {
            buffer1 = result;
            result = 0;
        }
        // NaN == not a number
        if (!isNaN(input) && operator == '' || input == '.' && operator == '') {
            buffer1 += input.toString();
            screen.innerHTML = buffer1;
        } else if (!isNaN(input) && operator != '' || input == '.' && operator != '') {
            buffer2 += input.toString();
            screen.innerHTML = buffer1 + operator + buffer2;
        } else if (input == 'C') {
            resetBuffers();
            result = 0;
            screen.innerHTML = '0';
        } else if (input == '+' || input == '-' || input == '*' || input == '/') {
            operator = input;
            screen.innerHTML = buffer1 + operator;
        } else if (input == '=' && buffer2) {  // added buffer cond to prevent undefined
            result = operate(buffer1, operator, buffer2);
            screen.innerHTML = result;
            resetBuffers();
        }
        
    })
})

function operate(buffer1, operator, buffer2) {
    let num1 = Number(buffer1);
    let num2 = Number(buffer2);
    let op = operator;

    if (op == '+') {
        return num1 + num2;
    } else if (op == '-') {
        return num1 - num2;
    } else if (op == '*') {
        return num1 * num2;
    } else if (op == '/') {
        return num1 / num2;
    }
}

function resetBuffers() {
    buffer1 = '';
    buffer2 = '';
    operator = '';
}