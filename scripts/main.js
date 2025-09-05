let image = document.querySelector("img");
image.onclick = function () {
    let src = image.getAttribute("src");
    if (src === "images/dermlite.png") {
        image.setAttribute("src", "images/dermlite2.png");
    } else {
        image.setAttribute("src", "images/dermlite.png");
    }
}

let miBoton = document.querySelector("button"); 
let miTitulo = document.querySelector("h1");

function estableceNombreUsuario() {
  let miNombre = prompt("Introduzca su nombre.");
  if (!miNombre) {
    estableceNombreUsuario();
  } else {
    localStorage.setItem("nombre", miNombre);
    miTitulo.innerHTML = "Hola " + miNombre;
  }
}
if (!localStorage.getItem("nombre")) {
  estableceNombreUsuario();
} else {
  let nombreAlmacenado = localStorage.getItem("nombre");
  miTitulo.textContent = "Mozilla es genial," + nombreAlmacenado;
}

miBoton.onclick = function () {
  estableceNombreUsuario();
};