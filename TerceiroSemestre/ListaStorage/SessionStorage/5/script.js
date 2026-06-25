const btnAlternar = document.getElementById('alternar');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    let modo = sessionStorage.getItem('modoEstudo') || 'nao';
    atualizarUI(modo);
});

function atualizarUI(modo) {
    if (modo === 'sim') {
        btnAlternar.textContent = 'Estudo: ON';
        span.textContent = 'Modo estudo ativado!';
    } else {
        btnAlternar.textContent = 'Estudo: OFF';
        span.textContent = 'Modo estudo desativado';
    }
}

btnAlternar.addEventListener('click', () => {
    let modo = sessionStorage.getItem('modoEstudo') || 'nao';
    modo = modo === 'sim' ? 'nao' : 'sim';
    sessionStorage.setItem('modoEstudo', modo);
    atualizarUI(modo);
});
