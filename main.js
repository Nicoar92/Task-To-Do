//Con este bloque de codigo abrimos el div donde vamos a cargar la nueva tarea
//Podemos usar el icono de "mas" o la frase "agregar nueva tarea" para abrirlo
const iconoTarea = document.querySelector('.iconoTarea.agregar')
const textoTarea = document.querySelector('.accionTarea.agregar')
const ventanaNuevaTarea = document.querySelector('.ventanaNuevaTarea')

iconoTarea.addEventListener('click', (e)=>{
    ventanaNuevaTarea.classList.remove('hidden');
});
textoTarea.addEventListener('click', (e)=>{
    ventanaNuevaTarea.classList.remove('hidden');
});

//Con este bloque hacemos que el <div> donde se carga la tarea se cierre y se borre cuando hacemos click en "cancelar"
const botonCancelar = document.querySelector('.botonCancelar')

botonCancelar.addEventListener('click', (e)=>{
ventanaNuevaTarea.classList.add('hidden');
});

///////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////
            /*Aca capturamos el <form>y la vamos a guardar en un array*/
///////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////

//primero capturamos los datos del form por el id
const formulario = document.getElementById('formularioNuevaTarea')
//ahora vamos a trabajar con el evento submit

formulario.addEventListener('submit', (e)=>{
e.preventDefault(); //evito el envio del formulario xq primero tengo que hacer otras cosas

const titulo = formulario.elements['nombreTarea'].value;
const prioridad = formulario.elements['prioridadTarea'].value;
const descripcion = formulario.elements['descipcionTextarea'].value;
const fechaHora = formulario.elements['fechaHora'].value;



console.log(titulo);
console.log(prioridad);
console.log(descripcion);
console.log(fechaHora);

});
