const btnRegistrar = document.getElementById('registrar');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const tempo = sessionStorage.getItem('tempoEstudo') || 0;
    span.textContent = `Tempo total: ${tempo}s`;
});

btnRegistrar.addEventListener('click', () => {
    let tempo = parseInt(sessionStorage.getItem('tempoEstudo')) || 0;
    tempo += 5;
    sessionStorage.setItem('tempoEstudo', tempo);
    span.textContent = `Tempo total: ${tempo}s`;
});
