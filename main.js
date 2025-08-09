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
