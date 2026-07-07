let display=document.getElementById("display");
let buttons=document.querySelectorAll(".buttons .btn");

let currentValue="";


buttons.forEach((btn)=>{

btn.addEventListener(("click"),()=>{
    let value=btn.dataset.value;

    if (value === "AC"){
currentValue="";
display.value="";
return
    }

    if (value === "DEL"){
         currentValue = currentValue.slice(0, -1);
            display.value = currentValue;
            return;
    }


    if ( value === "="){
        try{
            currentValue=eval(currentValue);
            display.value=currentValue;
        }catch{
            display.value="Error"
        }
        return
    }

    currentValue +=value;
    display.value=currentValue;

}

)




})



const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark");


    if (body.classList.contains("dark")) {
        themeToggle.innerText = "☀️";
    } else {
        themeToggle.innerText = "🌙";
    }

});