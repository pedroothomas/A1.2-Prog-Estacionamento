import { useEffect, useState } from 'react';
import { get, post, put, del } from '../servicos/api';

function PaginaCategoria() {
    const [categorias, setCategorias] = useState([]);
    const [nome, setNome] = useState('');
    const [valorhora, setValorhora] = useState('');
    const [editandoId, setEditandoId] = useState(null);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');

    const listar = async () => {
        try {
            const resposta = await get('categoria');
            setCategorias(resposta);
        } catch (error) {
            setErro('Erro ao listar categorias.');
        }
    };

    useEffect(() => {
        listar();
    }, []);

    const limpar = () => {
        setNome('');
        setValorhora('');
        setEditandoId(null);
        setErro('');
        setSucesso('');
    };

    const mostrarSucesso = (msg) => {
        setSucesso(msg);
        setErro('');
        setTimeout(() => setSucesso(''), 3000);
    };

    const salvar = async () => {
        setErro('');
        setSucesso('');

        if (!nome.trim() || !valorhora) {
            setErro('Preencha todos os campos.');
            return;
        }

        const objeto = { nome: nome.trim(), valorhora: parseFloat(valorhora) };

        try {
            if (editandoId) {
                await put(`categoria/${editandoId}`, objeto);
                mostrarSucesso('Categoria atualizada com sucesso!');
            } else {
                await post('categoria', objeto);
                mostrarSucesso('Categoria cadastrada com sucesso!');
            }
            limpar();
            listar();
        } catch (error) {
            const msg = error?.response?.data?.erro || 'Erro ao salvar categoria.';
            setErro(msg);
        }
    };

    const editar = (c) => {
        setNome(c.nome);
        setValorhora(c.valorhora);
        setEditandoId(c.idcategoria);
        setErro('');
        setSucesso('');
    };

    const excluir = async (id) => {
        if (!window.confirm('Deseja excluir esta categoria?')) return;
        setErro('');
        setSucesso('');
        try {
            await del(`categoria/${id}`);
            mostrarSucesso('Categoria excluída com sucesso!');
            listar();
        } catch (error) {
            const msg = error?.response?.data?.erro || 'Erro ao excluir categoria.';
            setErro(msg);
        }
    };

    return (
        <div className="container my-5">

            {erro && (
                <div className="alert alert-danger alert-dismissible">
                    <i className="bi bi-exclamation-triangle-fill me-2" />
                    {erro}
                    <button className="btn-close" onClick={() => setErro('')} />
                </div>
            )}
            {sucesso && (
                <div className="alert alert-success">
                    <i className="bi bi-check-circle-fill me-2" />
                    {sucesso}
                </div>
            )}

            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white py-3">
                            <h5 className="mb-0 text-primary">
                                {editandoId ? `Editar categoria #${editandoId}` : 'Nova Categoria'}
                            </h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Nome</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Ex: Carro, Moto, Caminhão"
                                    value={nome}
                                    onChange={e => setNome(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Valor por Hora (R$)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    className="form-control"
                                    placeholder="Ex: 5.00"
                                    value={valorhora}
                                    onChange={e => setValorhora(e.target.value)}
                                />
                            </div>
                            <div className="d-flex gap-2">
                                <button className="btn btn-success w-100" onClick={salvar}>
                                    <i className="bi bi-check-circle me-1" />
                                    {editandoId ? 'Atualizar' : 'Salvar'}
                                </button>
                                {editandoId && (
                                    <button className="btn btn-outline-secondary" onClick={limpar}>
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-8">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white py-3">
                            <h5 className="mb-0 text-primary">Categorias Cadastradas</h5>
                        </div>
                        <div className="card-body p-0">
                            {categorias.length === 0 ? (
                                <p className="text-center text-muted py-4 mb-0">Nenhuma categoria cadastrada.</p>
                            ) : (
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-4">ID</th>
                                            <th>Nome</th>
                                            <th>Valor/Hora</th>
                                            <th className="text-center">Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {categorias.map(c => (
                                            <tr key={c.idcategoria} className={editandoId === c.idcategoria ? 'table-warning' : ''}>
                                                <td className="ps-4">{c.idcategoria}</td>
                                                <td>{c.nome}</td>
                                                <td>R$ {parseFloat(c.valorhora).toFixed(2)}</td>
                                                <td className="text-center">
                                                    <div className="btn-group">
                                                        <button
                                                            className="btn btn-sm btn-outline-warning"
                                                            onClick={() => editar(c)}
                                                        >
                                                            <i className="bi bi-pencil" /> Editar
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => excluir(c.idcategoria)}
                                                        >
                                                            Excluir
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaginaCategoria;
