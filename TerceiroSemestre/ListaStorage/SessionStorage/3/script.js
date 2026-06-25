const span = document.querySelector('span');

let visitas = parseInt(sessionStorage.getItem('visitas')) || 0;
visitas++;
sessionStorage.setItem('visitas', visitas);

span.textContent = `Você recarregou esta aba ${visitas} vez(es) nesta sessão`;