const btnMais = document.getElementById('mais');
const btnMenos = document.getElementById('menos');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    let volume = parseInt(sessionStorage.getItem('volume')) || 0;
    span.textContent = `Volume: ${volume}`;
});

btnMais.addEventListener('click', () => {
    let volume = parseInt(sessionStorage.getItem('volume')) || 0;
    if (volume < 10) {
        volume++;
        sessionStorage.setItem('volume', volume);
        span.textContent = `Volume: ${volume}`;
    }
});

btnMenos.addEventListener('click', () => {
    let volume = parseInt(sessionStorage.getItem('volume')) || 0;
    if (volume > 0) {
        volume--;
        sessionStorage.setItem('volume', volume);
        span.textContent = `Volume: ${volume}`;
    }
});
