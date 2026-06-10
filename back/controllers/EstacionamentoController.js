import Estacionamento from "../models/Estacionamento.js";
import Categoria from "../models/Categoria.js";
import { Op } from "sequelize";

async function listarAtivos(req, res) {
    const dados = await Estacionamento.findAll({
        where: { saida: null }
    });
    return res.json(dados);
}

async function listarHistorico(req, res) {
    const dados = await Estacionamento.findAll({
        where: { saida: { [Op.ne]: null } },
        order: [['saida', 'DESC']]
    });
    return res.json(dados);
}

async function selecionar(req, res) {
    const dados = await Estacionamento.findByPk(req.params.idestacionamento);
    return res.json(dados);
}

async function registrarEntrada(req, res) {
    const categoria = await Categoria.findByPk(req.body.idcategoria);

    if (!categoria) {
        return res.status(400).json({ erro: "Categoria não encontrada" });
    }

    const entradaISO = `${req.body.dataEntrada}T${req.body.horaEntrada}:00`;

    const dados = await Estacionamento.create({
        placa: req.body.placa,
        condutor: req.body.condutor,
        entrada: new Date(entradaISO),
        saida: null,
        tempohoras: null,
        valortotal: null,
        idcategoria: req.body.idcategoria
    });

    return res.json(dados);
}

async function calcularSaida(req, res) {
    const registro = await Estacionamento.findByPk(req.params.idestacionamento);

    if (!registro) {
        return res.status(404).json({ erro: "Registro não encontrado" });
    }

    if (registro.saida) {
        return res.status(400).json({ erro: "Veículo já registrou saída" });
    }

    const categoria = await Categoria.findByPk(registro.idcategoria);

    const saidaISO = `${req.body.dataSaida}T${req.body.horaSaida}:00`;
    const saida = new Date(saidaISO);
    const entrada = new Date(registro.entrada);

    if (saida <= entrada) {
        return res.status(400).json({ erro: "A saída deve ser após a entrada" });
    }

    const horas = (saida - entrada) / 1000 / 60 / 60;
    const total = horas * categoria.valorhora;

    return res.json({
        idestacionamento: registro.idestacionamento,
        placa: registro.placa,
        condutor: registro.condutor,
        entrada: registro.entrada,
        saida: saida,
        tempohoras: parseFloat(horas.toFixed(2)),
        valortotal: parseFloat(total.toFixed(2)),
        categoria: categoria.nome,
        valorhora: categoria.valorhora
    });
}

async function confirmarSaida(req, res) {
    const registro = await Estacionamento.findByPk(req.params.idestacionamento);

    if (!registro) {
        return res.status(404).json({ erro: "Registro não encontrado" });
    }

    if (registro.saida) {
        return res.status(400).json({ erro: "Veículo já registrou saída" });
    }

    const categoria = await Categoria.findByPk(registro.idcategoria);

    const saidaISO = `${req.body.dataSaida}T${req.body.horaSaida}:00`;
    const saida = new Date(saidaISO);
    const entrada = new Date(registro.entrada);

    if (saida <= entrada) {
        return res.status(400).json({ erro: "A saída deve ser após a entrada" });
    }

    const horas = (saida - entrada) / 1000 / 60 / 60;
    const total = horas * categoria.valorhora;

    await Estacionamento.update({
        saida: saida,
        tempohoras: parseFloat(horas.toFixed(2)),
        valortotal: parseFloat(total.toFixed(2))
    }, {
        where: { idestacionamento: req.params.idestacionamento }
    });

    return res.json({ msg: "Saída registrada com sucesso" });
}

async function excluir(req, res) {
    await Estacionamento.destroy({
        where: { idestacionamento: req.params.idestacionamento }
    });
    return res.json({ msg: "Excluído" });
}

export default { listarAtivos, listarHistorico, selecionar, registrarEntrada, calcularSaida, confirmarSaida, excluir };
