precio = 400000;

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio;
buttonMas = 0;
buttonMenos = 0;

cantidad = document.querySelector(".cantidad");
cantidad.innerHTML = 1;
precioFinal = document.querySelector(".valor-total");
precioFinal.innerHTML = precio;




document.addEventListener("DOMContentLoaded", function () {
  var buttonMas = document.querySelector("#btn_add");
  var buttonMenos = document.querySelector("#btn_subtract");

  buttonMas.onclick = function () {
    // alert("Has presionado el botón de agregar");
    precio += 400000;
    cantidad.innerHTML = parseInt(cantidad.innerHTML) + 1;
    precioFinal.innerHTML = precio;

  }
  buttonMenos.onclick = function () {
    // alert("Has presionado el botón de restar");
    precio -= 400000;
    cantidad.innerHTML = parseInt(cantidad.innerHTML) - 1;
    if(parseInt(cantidad.innerHTML) < 0){
      cantidad.innerHTML = 0;
      precio = 0;
    }
    precioFinal.innerHTML = precio;
      
  }
});
