// Pega os elementos da página pelo id
const formulario = document.querySelector("#form-tarefa");
const campo = document.querySelector("#campo-tarefa");
const lista = document.querySelector("#lista-tarefas");

// Tira uma "foto" da lista e guarda no caderninho do navegador
function salvar() {
    const tarefas = [];

    lista.querySelectorAll("li").forEach(function (item) {
        const span = item.querySelector("span");
        tarefas.push({
            texto: span.textContent,
            concluida: span.classList.contains("concluida")
        });
    });

    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Cria um novo item <li> e coloca na lista
function criarTarefa(texto, concluida) {
    const item = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;
    if (concluida) {
        span.classList.add("concluida");
    }

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    item.appendChild(span);
    item.appendChild(botaoExcluir);
    lista.appendChild(item);
}

// Lê o caderninho e recria os cartões
function carregar() {
    const salvas = JSON.parse(localStorage.getItem("tarefas")) || [];

    salvas.forEach(function (tarefa) {
        criarTarefa(tarefa.texto, tarefa.concluida);
    });
}

// Quando o formulário for enviado...
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const texto = campo.value.trim();

    if (texto === "") {
        return;
    }

    criarTarefa(texto, false);
    salvar();
    campo.value = "";
    campo.focus();
});

// Quando clicarem em algo dentro da lista...
lista.addEventListener("click", function (evento) {

    // Botão Excluir: remove o cartão
    if (evento.target.tagName === "BUTTON") {
        evento.target.parentElement.remove();
        salvar();
    }

    // Texto da tarefa: marca ou desmarca como concluída
    if (evento.target.tagName === "SPAN") {
        evento.target.classList.toggle("concluida");
        salvar();
    }
});

// Ao abrir a página, carrega as tarefas guardadas
carregar();