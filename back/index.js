import Express from "express";
import cors from "cors";
import banco from "./Banco.js";
import categoria from "./controllers/CategoriaController.js";
import estacionamento from "./controllers/EstacionamentoController.js";

import "./models/Categoria.js";
import "./models/Estacionamento.js";

try {
    await banco.authenticate();
    console.log('Banco conectado com sucesso.');
    await banco.sync();
} catch (error) {
    console.error('Erro ao conectar com o banco de dados:', error);
}

const api = Express();
api.use(Express.json());
api.use(cors());

api.get('/categoria', categoria.listar);
api.get('/categoria/:idcategoria', categoria.selecionar);
api.delete('/categoria/:idcategoria', categoria.excluir);
api.post('/categoria', categoria.inserir);
api.put('/categoria/:idcategoria', categoria.alterar);

api.get('/estacionamento', estacionamento.listarAtivos);
api.get('/historico', estacionamento.listarHistorico);
api.get('/estacionamento/:idestacionamento', estacionamento.selecionar);
api.post('/entrada', estacionamento.registrarEntrada);
api.post('/calcular-saida/:idestacionamento', estacionamento.calcularSaida);
api.post('/saida/:idestacionamento', estacionamento.confirmarSaida);
api.delete('/estacionamento/:idestacionamento', estacionamento.excluir);

api.listen(3000, () => { console.log('Api rodando na porta 3000...') });
