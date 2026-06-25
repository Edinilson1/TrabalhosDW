const calcular = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

calcular.addEventListener('click', () => {
    const numero = Number(document.getElementById('numero').value);

    resultado.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
        const multiplicacao = numero * i;
        const paragrafo = document.createElement('p');
        paragrafo.textContent = `${numero} x ${i} = ${multiplicacao}`;
        resultado.appendChild(paragrafo);
    }
});