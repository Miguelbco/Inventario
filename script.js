function entrar() {
    document.getElementById("login").style.display = "none";
    document.getElementById("panel").style.display = "flex";
}
function mostrar(seccion) {

    document.getElementById("inicio").style.display = "none";
    document.getElementById("productos").style.display = "none";
    document.getElementById("reportes").style.display = "none";

    document.getElementById(seccion).style.display = "block";
}
function agregarProducto() {

    let nombre = document.getElementById("nombre").value;
    let precio = document.getElementById("precio").value;

    let lista = document.getElementById("listaProductos");

    let nuevo = document.createElement("li");
    nuevo.textContent = nombre + " - $" + precio;

    lista.appendChild(nuevo);
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
}
