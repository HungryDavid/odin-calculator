const display = document.getElementById("display");

function appendToDisplay(input){
   display.value += input;
}

function clearDisplay(){
  display.value = "";
}

function calculate(){
  display.value = display.value.replaceAll('÷', '/');
  display.value = display.value.replaceAll('×', '*');
  display.value = eval(display.value);
}