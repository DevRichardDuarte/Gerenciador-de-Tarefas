// Importa o Express
const express = require("express");

// Cria o servidor
const app = express();
const PORTA = 3000;

// Rota principal: responde quando alguém acessa o endereço "/"
app.get("/", function (req, res) {
    res.send("Servidor funcionando!");
});

// Liga o servidor e fica esperando pedidos
app.listen(PORTA, function () {
    console.log("Servidor rodando em http://localhost:" + PORTA);
});