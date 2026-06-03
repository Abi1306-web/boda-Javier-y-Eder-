const audio = document.getElementById('bodaAudio');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');

function toggleMusica() {
    if (audio.paused) {
        audio.play().catch(err => console.log("La reproducción de música requiere interacción previa."));
        iconPlay.style.display = 'none';
        iconPause.style.display = 'block';
    } else {
        audio.pause();
        iconPlay.style.display = 'block';
        iconPause.style.display = 'none';
    }
}

function obtenerPasesURL() {
    const parametros = new URLSearchParams(window.location.search);
    let pases = parametros.get('p'); 
    
    if (pases) {
        pases = parseInt(pases);
        if (!isNaN(pases) && pases > 0) {
            document.getElementById('num-pases').innerText = pases;
            
            if (pases === 1) {
                document.getElementById('texto-pases').innerText = "Pase individual reservado en tu honor.";
            } else {
                document.getElementById('texto-pases').innerText = "Hemos reservado " + pases + " pases en tu honor.";
            }
        }
    }
}

const fechaBoda = new Date('September 9, 2026 19:00:00').getTime();

function inicializarContador() {
    const ahora = new Date().getTime();
    const distancia = fechaBoda - ahora;

    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    document.getElementById('dias').innerText = dias < 10 ? '0' + dias : dias;
    document.getElementById('horas').innerText = horas < 10 ? '0' + horas : horas;
    document.getElementById('minutos').innerText = minutos < 10 ? '0' + minutos : minutos;
    document.getElementById('segundos').innerText = segundos < 10 ? '0' + segundos : segundos;
}

window.onload = function() {
    obtenerPasesURL();
    inicializarContador();
    setInterval(inicializarContador, 1000); 
};