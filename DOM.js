
// Se manipulo el HTML para obtener los IDs, y las funciones para rechazar password, etc....
 

// 1. Localizar elementos en la página

// getElementById: 
const miSpan = document.getElementById("mi-span");
console.log("Referencia por ID (mi-span):", miSpan);

// getElementsByTagName:
const todosLosH2 = document.getElementsByTagName("h2");
console.log("Colección por TagName (h2):", todosLosH2);

// getElementsByClassName: 
const parrafosConClase = document.getElementsByClassName("parrafo");
console.log("Colección por ClassName (parrafo):", parrafosConClase);

// querySelector: 
const primerParrafo = document.querySelector("p.parrafo");
console.log("Referencia por querySelector (primer p.parrafo):", primerParrafo);

// querySelectorAll: 
const todosLosParrafos = document.querySelectorAll("p.parrafo");
console.log("NodeList por querySelectorAll (todos p.parrafo):", todosLosParrafos);


// 2. Trabajar con listas de elementos
console.log("\n--- 2. Trabajar con listas ---");


// parrafosConClase
const parrafosArray = Array.from(parrafosConClase);
      console.log("HTMLCollection convertida a Array:", parrafosArray);

// Recorrer el arreglo e imprimir c
parrafosArray.forEach((parrafo, index) => {
    console.log(`Párrafo ${index + 1} del Array:`, parrafo.textContent);
});


// 3. Responder a acciones del usuario
console.log("\n 3. Responder a acciones del usuari");

// a. Crear un botón y un div (ya están en el HTML con ID).
const divSaludar = document.getElementById("div-saludar");

// Cuando se haga clic sobre el div, mostrar una alerta e imprimir el ancho.
divSaludar.addEventListener('click', function() {
    alert("¡Hola, usuario!");
    
    // Obtener el ancho del elemento
    const anchoDiv = divSaludar.offsetWidth;
    console.log(`Ancho del elemento div-saludar: ${anchoDiv}px`);
});

// b. Crear un campo de texto para password 
const inputPassword = document.getElementById("input-password-check");
const MIN_LENGTH = 8;

// Con el evento input, verificar
inputPassword.addEventListener('input', function() {
    const password = inputPassword.value;

    if (password.length >= MIN_LENGTH) {
        console.log(`Contraseña: ${password.length} caracteres. ¡Cumple la condición!`);
    } else {
           console.log(`Contraseña: {password.length} caracteres. No cumple (mínimo ${MIN_LENGTH}).`);
    }
});


// 4. Procesar un formulario con FormData
console.log("\n--- 4. Procesar un formulario ---");

// a. Crear un formulario con campos user y password (ya en HTML con ID: formulario-login).
const formularioLogin = document.getElementById("formulario-login");

// b. Al enviarlo (submit):
formularioLogin.addEventListener('submit', function(e) {
    // 1. Evitar que la página se recargue.
    e.preventDefault();

    // 2. Obtener los datos con FormData.
    const datosForm = new FormData(formularioLogin);

    // 3. Convertirlos en un objeto con Object.fromEntries.
    const datosObjeto = Object.fromEntries(datosForm.entries());

    // 3. Mostrar el objeto en la consola.
    console.log("Datos del Formulario:", datosObjeto);
});


// 5. Crear y agregar elementos nuevos
console.log("\n 5. Crear y agregar elementos nuevos");

// a. Generar un título <h3> con texto y al menos dos clases CSS.
const nuevoTitulo = document.createElement("h3");
nuevoTitulo.textContent = "Este es un Título  Dinámico";

// Usar classList.add par clases
nuevoTitulo.classList.add("titulo-imagen", "bold"); 
console.log("Título creado y con clases:", nuevoTitulo);

// b. Insertarlo en un contenedor con appendChild.
const contenedorTitulo = document.getElementById("contenedor-titulo-imagen");
  contenedorTitulo.appendChild(nuevoTitulo);
console.log("Título insertado en #contenedor-titulo-imagen.");

// c. Crear una imagen 
const nuevaImagen = document.createElement("img");
// Nota: Usa una URL real de una imagen, por ejemplo:
nuevaImagen.src = "https://picsum.photos/id/237/200/150"; 
nuevaImagen.alt = "Imagen de ejemplo dinámica";
nuevaImagen.width = 250;
console.log("Imagen creada:", nuevaImagen);

// d. Agregarla a otro contenedor.
      const contenedorImagen = document.getElementById("contenedor-imagen");
contenedorImagen.appendChild(nuevaImagen);
console.log("Imagen insertada en #contenedor-imagen");


// 6. Modificar clases y estilos
console.log("\n 6. Modificar clases y estilos");

// a. Usar classList.add y classList.remove para modificar clases de un elemento existente.
const spanExistente = document.getElementById("mi-span");
  console.log("Clases iniciales del span:", spanExistente.classList.value);

// Añadir una clase 
spanExistente.classList.add("bold");
console.log("Clase 'bold' añadida:", spanExistente.classList.value);



// b. Cambiar directamente estilos desde JavaScript con .style.
spanExistente.style.color = "blue";
spanExistente.style.backgroundColor = "yellow"; 
spanExistente.style.padding = "5px";
console.log("Estilos modificados directamente en el span.");


// 7. Eliminar elementos del DOM
console.log("\n 7. Eliminar elementos del DOM ");

// Remover al menos un elemento de la página.
    const subtituloAEliminar = document.getElementById("subtitulo-a-eliminar");

    if (subtituloAEliminar) {
    // Usamos el método .remove() directamente en el elemento.
    subtituloAEliminar.remove();
    console.log("Elemento #subtitulo-a-eliminar (Subtítulo 2) eliminado con .remove().");
}

