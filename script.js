// Pega os elementos da página pelo id
const formulario = document.querySelector("#form-tarefa");
const campo = document.querySelector("#campo-tarefa");
const lista = document.querySelector("#lista-tarefas");

// Cria um novo item <li> e coloca na lista
function criarTarefa(texto) {
    const item = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    item.appendChild(span);
    item.appendChild(botaoExcluir);
    lista.appendChild(item);
}

// Quando o formulário for enviado...
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const texto = campo.value.trim();

    if (texto === "") {
        return;
    }

    criarTarefa(texto);     // Adiciona a tarefa na tela
    campo.value = "";       // Limpa o campo
    campo.focus();          // Devolve o cursor ao campo
});
// Quando clicarem em algo dentro da lista...
lista.addEventListener("click", function (evento) {

    // Se clicaram em um botão (Excluir): remove o cartão
    if (evento.target.tagName === "BUTTON") {
        const item = evento.target.parentElement;
        item.remove();
    }

    // Se clicaram no texto: marca ou desmarca como concluída
    if (evento.target.tagName === "SPAN") {
        evento.target.classList.toggle("concluida");
    }
});