let celcius = document.querySelector("#celcius");
let fahrenheit = document.querySelector("#fahrenheit");
let kelvin = document.querySelector("#kelvin");

function cel2others(){
    let tempFar = (Number(celcius.value) * 1.8) + 32;
    fahrenheit.value = tempFar.toFixed(2);

    kelvin.value = (Number(celcius.value) + 273.15).toFixed(2);
    if(celcius.value === ""){
        fahrenheit.value = "";
        kelvin.value = "";
    }
}


function far2others(){
    let tempCel = (Number(fahrenheit.value) - 32) * 5/9;
    celcius.value = tempCel.toFixed(2);

    kelvin.value = ((Number(fahrenheit.value) - 32) * 5/9 + 273.15).toFixed(2);

    if(fahrenheit.value === ""){
        celcius.value = "";
        kelvin.value = "";
    }
}

function kel2others(){
    celcius.value = (Number(kelvin.value) - 273.15).toFixed(2);
    fahrenheit.value = ((Number(kelvin.value) - 273.15) * 1.8 + 32).toFixed(2);

    if(kelvin.value === ""){
        celcius.value = "";
        fahrenheit.value = "";
    }
}