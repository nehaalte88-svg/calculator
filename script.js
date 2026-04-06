function appendValue(value){
let display = document.getElementById("display");
display.value += value;
updateResult();
}

function clearDisplay(){
document.getElementById("display").value="";
}

function calculate(){
let display = document.getElementById("display");
display.value = eval(display.value);
}

try{
document.getElementById("display").value = eval(result);
}
catch{
document.getElementById("display").value = "Error";
}

document.addEventListener("keydown", function(event){
    let key = event.key;

    // Numbers
    if(!isNaN(key)){
        appendValue(key);
    }

    // Operators
    else if(key === "+" || key === "-" || key === "*" || key === "/"){
        appendValue(key);
    }

    // Enter = calculate
    else if(key === "Enter"){
        calculate();
    }

    // Backspace = delete last
    else if(key === "Backspace"){
        let display = document.getElementById("display");
        display.value = display.value.slice(0, -1);
    }

    // Escape = clear
    else if(key === "Escape"){
        clearDisplay();
    }

    // Dot (.)
    else if(key === "."){
        appendValue(".");
    }
});
function updateResult(){
    let display = document.getElementById("display");
    let result = document.getElementById("result");


    try{
        result.value = eval(display.value);
    }
    catch{
        result.value="";
    }
}