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
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const div = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2";

    const span = document.createElement("span");
    span.textContent = texto;

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        } else {
            span.style.textDecoration = "none";
            span.style.color = "black";
        }
    });

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.className = "btn btn-danger btn-sm";

    btnRemover.addEventListener("click", function () {
        listaTarefas.removeChild(li);
        mensagem.innerHTML = "Tarefa removida!";
        mensagem.className = "text-warning fw-bold";
    });

    div.appendChild(checkbox);
    div.appendChild(span);

    li.appendChild(div);
    li.appendChild(btnRemover);

    listaTarefas.appendChild(li);

    inputTarefa.value = "";

    mensagem.innerHTML = "Tarefa adicionada com sucesso!";
    mensagem.className = "text-success fw-bold";
});

