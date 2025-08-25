const hour = new Date().getHours();

let greetings;
if (hour < 12) {
    greetings = "Good Morning! Welcome to the Calculator App";
} 
else if (hour < 17) {
    greetings = "Good Afternoon! Welcome to the Calculator App";
} 
else {
    greetings = "Good Evening! Welcome to the Calculator App";
}

document.getElementById("greeting").textContent = greetings;


let display = document.getElementById("display");

    function clearDisplay() {
        display.textContent = "0";
    }

    function deleteChar() {
        if (display.textContent.length > 1) {
            display.textContent = display.textContent.slice(0, -1);
        } 
        else {
            display.textContent = "0";
        }
    }

    function appendChar(char) {
        if (display.textContent === "0") {
            if (char === ".") {
                display.textContent = "0.";
            } 
            else if (char === "(" || char === "√(") {
                display.textContent = char;
            } 
            else {
                display.textContent = char;
            }
        }
        else {
            display.textContent += char;
        }
    }

    function calculate() {
        try {
            let expression = display.textContent;

            // Replace symbols with JavaScript equivalents
            expression = expression.replace(/√/g, "Math.sqrt");
            expression = expression.replace(/÷/g, "/");
            expression = expression.replace(/×/g, "*");

            display.textContent = eval(expression);
        } 
        catch {
            display.textContent = "Error";
        }
    }