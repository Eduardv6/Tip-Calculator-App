let bill = document.getElementById("bill");
let people = document.getElementById("people");
let tipResult = document.querySelector(".results__tip-value");
let totalResult = document.querySelector(".results__total-value");
let buttons = document.querySelectorAll(".btns__button");

// Variables para almacenar valores
let tipValue = null; // Ahora es null hasta que se seleccione un botón
let billNumber = 0;
let peopleNumber = 1;
let alert = document.getElementById("alert");
let isTipSelected = false; // Estado para controlar si se ha elegido tip %

// Seleccionar los botones para el tip %
buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        custom.value = "";
        // Cambiar estilo al botón del tip % seleccionado
        removeAviteButton();
        btn.classList.add('btns__button--selected');
        // Obtener valores actuales
        billNumber = parseFloat(bill.value) || 0;  
        peopleNumber = parseInt(people.value) || 1; // Evitar división por 0

        tipValue = parseInt(e.target.innerText.slice(0, -1)); // Obtener porcentaje de propina
        isTipSelected = true; // Marcar que ya se seleccionó un tip
        if(people.value == 0){
            isTipSelected = false;
        }
        calculateTip(); // Llamar función para calcular
    });
});

// Actualizar bill
bill.addEventListener('input', () => {
    billNumber = parseFloat(bill.value);
    if(billNumber == 0){
        totalResult.innerText = "$0.00";
        tipResult.innerText = "$0.00";
    }
    calculateTip();
});

// Actualizar people
people.addEventListener('input', () => {
    peopleNumber = parseInt(people.value);
    if(peopleNumber == 0 || isNaN(peopleNumber)){
        people.style.borderColor = 'rgb(164, 68, 68)';
        alert.classList.add('error');
    }else{
        alert.classList.remove('error');
        people.style.borderColor = 'hsl(189, 41%, 97%)';
    }
    calculateTip();
});
//Actualizando Custom
let custom = document.querySelector(".btns__custom");
custom.addEventListener('click', () => {
    removeAviteButton();
});
custom.addEventListener('input', () => {
    tipValue = parseInt(custom.value);
    if(custom == 0){
        return;
    }else{
        calculateTip();
    }
});
//Boton reset
let resetBtn = document.querySelector(".result-section__reset");
resetBtn.addEventListener('click', ()=>{
    bill.value = "";
    people.value = "";
    custom.value = "";
    tipResult.innerText = "$0.00";
    totalResult.innerText = "$0.00";
    removeAviteButton();
})
// Función para calcular la propina y el total
function calculateTip() {
    if (!isTipSelected) {
        return; // No calcular si aún no se ha seleccionado un tip
    }

    if (peopleNumber > 0) {
        let tipAmount = (billNumber * tipValue / 100) / peopleNumber;
        let totalAmount = ((billNumber * tipValue / 100) + billNumber) / peopleNumber;

        tipResult.innerText = `$${tipAmount.toFixed(2)}`;
        totalResult.innerText = `$${totalAmount.toFixed(2)}`;
    } else {
        tipResult.innerText = "$0.00";
        totalResult.innerText = "$0.00";
    }
}

function removeAviteButton(){
    buttons.forEach(btn => btn.classList.remove('btns__button--selected'));
}