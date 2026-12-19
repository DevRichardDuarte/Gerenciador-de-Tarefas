// Pega os elementos da página pelo id
const formulario = document.querySelector("#form-tarefa");
const campo = document.querySelector("#campo-tarefa");
const lista = document.querySelector("#lista-tarefas");

// Cria um cartão de tarefa na tela
function criarTarefa(tarefa) {
    const item = document.createElement("li");
    item.dataset.id = tarefa.id;            // Guarda o id do servidor no cartão

    const span = document.createElement("span");
    span.textContent = tarefa.texto;
    if (tarefa.concluida) {
        span.classList.add("concluida");
    }

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    item.appendChild(span);
    item.appendChild(botaoExcluir);
    lista.appendChild(item);
}

// Pede ao servidor as tarefas e mostra na tela
async function carregar() {
    const resposta = await fetch("/tarefas");
    const tarefas = await resposta.json();

    tarefas.forEach(function (tarefa) {
        criarTarefa(tarefa);
    });
}

// Quando o formulário for enviado...
formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const texto = campo.value.trim();

    if (texto === "") {
        return;
    }

    // Envia a tarefa nova ao servidor
    const resposta = await fetch("/tarefas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto: texto })
    });

    const nova = await resposta.json();     // O servidor devolve a tarefa com o id
    criarTarefa(nova);

    campo.value = "";
    campo.focus();
});

// Quando clicarem em algo dentro da lista...
lista.addEventListener("click", async function (evento) {

    // Botão Excluir: apaga no servidor e remove da tela
    if (evento.target.tagName === "BUTTON") {
        const item = evento.target.parentElement;
        await fetch("/tarefas/" + item.dataset.id, { method: "DELETE" });
        item.remove();
    }

    // Texto: marca ou desmarca no servidor e na tela
    if (evento.target.tagName === "SPAN") {
        const item = evento.target.parentElement;
        await fetch("/tarefas/" + item.dataset.id, { method: "PATCH" });
        evento.target.classList.toggle("concluida");
    }
});

// Ao abrir a página, carrega as tarefas do servidor
carregar();