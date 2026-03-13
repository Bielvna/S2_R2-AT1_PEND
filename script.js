const inputTarefa = document.getElementById("inputTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaTarefas = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

btnAdicionar.addEventListener("click", function () {

    const texto = inputTarefa.value.trim();

    if (texto === "") {
        mensagem.innerHTML = "Tarefa vazia!";
        mensagem.className = "text-danger fw-bold";
        return;
    }

    const li = document.createElement("li");

    li.className = "list-group-item";

    li.textContent = texto;

    listaTarefas.appendChild(li);

    inputTarefa.value = "";

    mensagem.innerHTML = "Tarefa adicionada com sucesso!";
    mensagem.className = "text-success fw-bold";
});