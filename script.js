const btnAdicionar = document.getElementById('btnAdicionar');
const input = document.getElementById('itemInput');
const lista = document.getElementById('lista');

btnAdicionar.addEventListener('click', () => {
    const valor = input.value.trim(); 
    if(valor) {
        const li = document.createElement('li'); 
        li.textContent = valor;                
        lista.appendChild(li);                  
        input.value = '';                     
        input.focus();                        
    } else {
        alert('Digite algum item antes de adicionar!');
    }
});





