const express = require("express");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const PORTA = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Abre (ou cria) o arquivo do banco de dados
const banco = new DatabaseSync(path.join(__dirname, "tarefas.db"));

// Cria a tabela, se ainda não existir
banco.exec(`
    CREATE TABLE IF NOT EXISTS tarefas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        texto TEXT NOT NULL,
        concluida INTEGER NOT NULL DEFAULT 0
    )
`);

// Converte a linha do banco para o formato que a página espera
function formatar(linha) {
    return { id: linha.id, texto: linha.texto, concluida: linha.concluida === 1 };
}

// GET /tarefas: devolve todas as tarefas
app.get("/tarefas", function (req, res) {
    const linhas = banco.prepare("SELECT * FROM tarefas ORDER BY id").all();
    res.json(linhas.map(formatar));
});

// POST /tarefas: cria uma tarefa
app.post("/tarefas", function (req, res) {
    const texto = req.body.texto;

    if (!texto || texto.trim() === "") {
        return res.status(400).json({ erro: "O texto é obrigatório" });
    }

    const resultado = banco
        .prepare("INSERT INTO tarefas (texto) VALUES (?)")
        .run(texto.trim());

    const nova = banco
        .prepare("SELECT * FROM tarefas WHERE id = ?")
        .get(resultado.lastInsertRowid);

    res.status(201).json(formatar(nova));
});

// DELETE /tarefas/:id: apaga uma tarefa
app.delete("/tarefas/:id", function (req, res) {
    banco.prepare("DELETE FROM tarefas WHERE id = ?").run(Number(req.params.id));
    res.status(204).send();
});

// PATCH /tarefas/:id: marca ou desmarca como concluída
app.patch("/tarefas/:id", function (req, res) {
    const id = Number(req.params.id);

    const tarefa = banco.prepare("SELECT * FROM tarefas WHERE id = ?").get(id);

    if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }

    const novoValor = tarefa.concluida === 1 ? 0 : 1;
    banco.prepare("UPDATE tarefas SET concluida = ? WHERE id = ?").run(novoValor, id);

    res.json({ id: tarefa.id, texto: tarefa.texto, concluida: novoValor === 1 });
});
// DELETE /concluidas: apaga todas as tarefas concluídas
app.delete("/concluidas", function (req, res) {
    banco.prepare("DELETE FROM tarefas WHERE concluida = 1").run();
    res.status(204).send();
});
app.listen(PORTA, function () {
    console.log("Servidor rodando em http://localhost:" + PORTA);
});