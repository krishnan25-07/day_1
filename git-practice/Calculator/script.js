let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');

buttons.forEach(function(button){
    button.addEventListener("click", function(){
         if(button.innerText == "="){
            if(display.value){
              display.value = eval(display.value);
            }
          }
         else if(button.innerText == "c"){
              display.value = "";
          }
          else if(button.innerText == "BS"){
            display.value = display.value.slice(0,-1);
          }
         else {
             display.value += button.innerText;
         }
    });
});
