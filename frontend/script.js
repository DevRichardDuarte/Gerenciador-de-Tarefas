// Pega os elementos da página pelo id
const contador = document.querySelector("#contador");
const formulario = document.querySelector("#form-tarefa");
const campo = document.querySelector("#campo-tarefa");
const lista = document.querySelector("#lista-tarefas");
const botaoLimpar = document.querySelector("#limpar-concluidas");
const mensagemErro = document.querySelector("#mensagem-erro");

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

// Atualiza o texto do contador
function atualizarContador() {
    const total = lista.querySelectorAll("li").length;
    const pendentes = lista.querySelectorAll("li span:not(.concluida)").length;

    if (total === 0) {
        contador.textContent = "Nenhuma tarefa ainda. Adicione a primeira!";
    } else {
        contador.textContent = "Pendentes: " + pendentes + " de " + total;
    }
}

// Pede ao servidor as tarefas e mostra na tela
async function carregar() {
    const resposta = await fetch("/tarefas");
    const tarefas = await resposta.json();

    tarefas.forEach(function (tarefa) {
        criarTarefa(tarefa);
    });
    atualizarContador();
}

// Quando o formulário for enviado...
formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const texto = campo.value.trim();

    if (texto === "") {
        mensagemErro.textContent = "Digite uma tarefa antes de adicionar.";
        return;
    }

    mensagemErro.textContent = "";  // Limpa o aviso se deu tudo certo

    // Envia a tarefa nova ao servidor
    const resposta = await fetch("/tarefas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto: texto })
    });

    const nova = await resposta.json();     // O servidor devolve a tarefa com o id
    criarTarefa(nova);
    atualizarContador();

    campo.value = "";
    campo.focus();
});

// Quando o usuário começa a digitar, o aviso some
campo.addEventListener("input", function () {
    mensagemErro.textContent = "";
});

// Quando clicarem em algo dentro da lista...
lista.addEventListener("click", async function (evento) {

    // Botão Excluir: apaga no servidor e remove da tela
    if (evento.target.tagName === "BUTTON") {
        const item = evento.target.parentElement;
        await fetch("/tarefas/" + item.dataset.id, { method: "DELETE" });
        item.remove();
        atualizarContador();
    }

    // Texto: marca ou desmarca no servidor e na tela
    if (evento.target.tagName === "SPAN") {
        const item = evento.target.parentElement;
        await fetch("/tarefas/" + item.dataset.id, { method: "PATCH" });
        evento.target.classList.toggle("concluida");
        atualizarContador();
    }
});
// Botão Limpar Concluídas: apaga todas as tarefas concluídas no servidor e na tela
botaoLimpar.addEventListener("click", async function () {
    await fetch("/concluidas", { method: "DELETE" });

    document.querySelectorAll("li span.concluida").forEach(function (span) {
        span.parentElement.remove();
    });
    atualizarContador();
});

// Ao abrir a página, carrega as tarefas do servidor
carregar();