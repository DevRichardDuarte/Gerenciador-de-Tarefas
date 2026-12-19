// Importa o Express
const express = require("express");
const path = require("path");

// Cria o servidor
const app = express();
const PORTA = 3000;

// Permite ao servidor entender dados enviados em formato JSON
app.use(express.json());
// Entrega os arquivos da pasta frontend (index.html, style.css, script.js)
app.use(express.static(path.join(__dirname, "..", "frontend")));

// "Caderninho" do servidor (por enquanto, na memória)
let tarefas = [
    { id: 1, texto: "Estudar HTML", concluida: false }
];
let proximoId = 2;

// GET /tarefas: devolve todas as tarefas
app.get("/tarefas", function (req, res) {
    res.json(tarefas);
});

// POST /tarefas: recebe uma tarefa nova e guarda
app.post("/tarefas", function (req, res) {
    const texto = req.body.texto;

    if (!texto || texto.trim() === "") {
        return res.status(400).json({ erro: "O texto é obrigatório" });
    }

    const nova = { id: proximoId, texto: texto.trim(), concluida: false };
    proximoId++;
    tarefas.push(nova);

    res.status(201).json(nova);
});

// DELETE /tarefas/:id: apaga uma tarefa
app.delete("/tarefas/:id", function (req, res) {
    const id = Number(req.params.id);

    tarefas = tarefas.filter(function (tarefa) {
        return tarefa.id !== id;
    });

    res.status(204).send();
});

// PATCH /tarefas/:id: marca ou desmarca como concluída
app.patch("/tarefas/:id", function (req, res) {
    const id = Number(req.params.id);

    const tarefa = tarefas.find(function (t) {
        return t.id === id;
    });

    if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }

    tarefa.concluida = !tarefa.concluida;

    res.json(tarefa);
});

// Liga o servidor (sempre por último)
app.listen(PORTA, function () {
    console.log("Servidor rodando em http://localhost:" + PORTA);
});