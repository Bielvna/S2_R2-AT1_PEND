const btn = document.getElementById('btnMostrar');
const inputNome = document.getElementById('nome');
const msg = document.getElementById('msg');

btn.addEventListener('click', () => {
    const nome = inputNome.value.trim();
    if(nome) {
        msg.textContent = `Olá, ${nome}!`;
    } else {
        msg.textContent = 'Por favor, digite seu nome.';
    }
});



