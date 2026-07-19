// firstly , we'll select the element of HTML
const display = document.getElementById('display');

// 1. to add numbers and operations on the screen
function appendValue(value) {
    // if there 0 is 0 on the screen ..then remove it and put another number
    if (display.value === '0') {
        display.value = value;
    } else {
        display.value += value; // string concatenation (numbers judte jayenge)
    }
}

// 2. for Clear (C) button- to make the screen empty
function clearDisplay() {
    display.value = '';
}

// 3. for DEL button ke liye - to erase or delete the last number (like backspace)
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// 4. for Equal (=) button  -for doing  actual math calculation 
function calculateResult() {
    try {
        // eval() ek built-in JS function hai jo string (e.g., "2+5*3") ko mathematically solve kar deta hai
        display.value = eval(display.value);
    } catch (error) {
        // Agar user ne galat format me likha (jaise "5++2"), to Error dikhao
        display.value = 'Error';
    }
}
