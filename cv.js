function cambiarColor(){
    if (document.body.style.backgroundColor === 'white' || document.body.style.backgroundColor === '') {
        document.body.style.backgroundColor = '#222222';
        document.body.style.color = 'white';
        document.getElementById('boton-estilo').textContent = 'Cambiar a Modo Claro';
    } else {
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
        document.getElementById('boton-estilo').textContent = 'Cambiar a Modo Oscuro';
    }
}