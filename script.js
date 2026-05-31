let billInput = document.querySelector(".bill-input");

let btn = document.querySelectorAll(".btn");

let custom = document.querySelector(".custom");

let numOfPeople = document.querySelector(".num-of-people");

let amountValue = document.querySelectorAll(".amount-value");

let reset = document.querySelector(".reset");

let errorText = document.querySelector(".no-zero");

let selectedPercentage = 0;

function CalculatorTip (){
    let people = Number(numOfPeople.value);

        if (selectedPercentage > 0 && people === 0 ){
            errorText.classList.add("active");
            numOfPeople.classList.add("active");
        }else {

            errorText.classList.remove("active");
            numOfPeople.classList.remove("active");

            let bill = Number(billInput.value);
            
            let totalTip = (bill * selectedPercentage) / 100;

            let tipPerPerson = totalTip / people;

            let totalPerPerson = (bill + totalTip) / people;

            amountValue[0].textContent = "$" + tipPerPerson.toFixed(2);
            amountValue[1].textContent = "$" + totalPerPerson.toFixed(2);
            }
}


btn.forEach(button => {
    button.addEventListener("click", function(){
        selectedPercentage = parseFloat(button.textContent);
        CalculatorTip();
    });
});



custom.addEventListener ("input", function(){
    selectedPercentage = Number(custom.value);
    CalculatorTip();
});


billInput.addEventListener("input", CalculatorTip);

numOfPeople.addEventListener("input",CalculatorTip);



reset.addEventListener("click", function() {
    billInput.value = "";
    custom.value = "";
    numOfPeople.value = "";

    amountValue[0].textContent = "$0.00";
    amountValue[1].textContent = "$0.00";

    errorText.classList.remove("active");
    numOfPeople.classList.remove("active");

    selectedPercentage = 0;
});