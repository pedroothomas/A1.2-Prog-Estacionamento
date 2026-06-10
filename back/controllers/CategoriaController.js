import Categoria from "../models/Categoria.js";
import Estacionamento from "../models/Estacionamento.js";

async function listar(req, res) {
    const dados = await Categoria.findAll();
    return res.json(dados);
}

async function selecionar(req, res) {
    const dados = await Categoria.findByPk(req.params.idcategoria);
    return res.json(dados);
}

async function excluir(req, res) {
    const categoria = await Categoria.findByPk(req.params.idcategoria);

    if (!categoria) {
        return res.status(404).json({ erro: "Categoria não encontrada." });
    }

    const ativo = await Estacionamento.findOne({
        where: {
            idcategoria: req.params.idcategoria,
            saida: null
        }
    });

    if (ativo) {
        return res.status(400).json({
            erro: "Não é possível excluir esta categoria pois há veículos estacionados com ela no momento."
        });
    }

    await Categoria.destroy({
        where: { idcategoria: req.params.idcategoria }
    });

    return res.json({ msg: "Excluído com sucesso." });
}

async function inserir(req, res) {
    const dados = await Categoria.create({
        nome: req.body.nome,
        valorhora: req.body.valorhora
    });
    return res.json(dados);
}

async function alterar(req, res) {
    const categoria = await Categoria.findByPk(req.params.idcategoria);

    if (!categoria) {
        return res.status(404).json({ erro: "Categoria não encontrada. Ela pode ter sido excluída." });
    }

    await Categoria.update({
        nome: req.body.nome,
        valorhora: req.body.valorhora
    }, {
        where: { idcategoria: req.params.idcategoria }
    });

    return res.json({ msg: "Atualizado com sucesso." });
}

export default { listar, selecionar, excluir, inserir, alterar };
