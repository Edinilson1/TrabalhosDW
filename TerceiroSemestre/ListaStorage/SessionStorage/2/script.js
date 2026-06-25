const btnAdicionar = document.getElementById('adicionar');
const btnZerar = document.getElementById('zerar');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const pontos = sessionStorage.getItem('pontos');
    if (pontos) {
        span.textContent = `Pontos: ${pontos}`;
    } else {
        span.textContent = 'Pontos: 0';
    }
});

btnAdicionar.addEventListener('click', () => {
    let pontos = parseInt(sessionStorage.getItem('pontos')) || 0;
    pontos += 10;
    sessionStorage.setItem('pontos', pontos);
    span.textContent = `Pontos: ${pontos}`;
});

btnZerar.addEventListener('click', () => {
    sessionStorage.setItem('pontos', 0);
    span.textContent = 'Pontos: 0';
});
