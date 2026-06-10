import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { get, post } from '../servicos/api';

function PaginaEntrada() {
    const navegador = useNavigate();

    const [placa, setPlaca] = useState('');
    const [condutor, setCondutor] = useState('');
    const [dataEntrada, setDataEntrada] = useState('');
    const [horaEntrada, setHoraEntrada] = useState('');
    const [idcategoria, setIdcategoria] = useState('');
    const [categorias, setCategorias] = useState([]);

    const carregarCategorias = async () => {
        try {
            const resposta = await get('categoria');
            setCategorias(resposta);
        } catch (error) {
            alert('Erro ao carregar categorias: ' + error);
        }
    };

    useEffect(() => {
        carregarCategorias();
    }, []);

    const registrarEntrada = async () => {
        if (!placa || !condutor || !dataEntrada || !horaEntrada || !idcategoria) {
            alert('Preencha todos os campos.');
            return;
        }

        const objeto = {
            placa,
            condutor,
            dataEntrada,
            horaEntrada,
            idcategoria: parseInt(idcategoria)
        };

        try {
            await post('entrada', objeto);
            alert('Entrada registrada com sucesso!');
            navegador('/');
        } catch (error) {
            alert('Erro ao registrar entrada: ' + error);
        }
    };

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white py-3">
                            <h4 className="mb-0 text-primary">
                                <i className="bi bi-box-arrow-in-right me-2" />
                                Registrar Entrada
                            </h4>
                        </div>
                        <div className="card-body">

                            <div className="mb-3">
                                <label className="form-label fw-semibold">Placa</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Ex: ABC-1234"
                                    value={placa}
                                    onChange={e => setPlaca(e.target.value.toUpperCase())}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">Condutor</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nome do condutor"
                                    value={condutor}
                                    onChange={e => setCondutor(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">Categoria</label>
                                <select
                                    className="form-select"
                                    value={idcategoria}
                                    onChange={e => setIdcategoria(e.target.value)}
                                >
                                    <option value="">Selecione uma categoria</option>
                                    {categorias.map(c => (
                                        <option key={c.idcategoria} value={c.idcategoria}>
                                            {c.nome} — R$ {parseFloat(c.valorhora).toFixed(2)}/h
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="row mb-3">
                                <div className="col">
                                    <label className="form-label fw-semibold">Data de Entrada</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={dataEntrada}
                                        onChange={e => setDataEntrada(e.target.value)}
                                    />
                                </div>
                                <div className="col">
                                    <label className="form-label fw-semibold">Hora de Entrada</label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={horaEntrada}
                                        onChange={e => setHoraEntrada(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-2 mt-4">
                                <button className="btn btn-success w-100" onClick={registrarEntrada}>
                                    <i className="bi bi-check-circle me-2" />
                                    Registrar Entrada
                                </button>
                                <button className="btn btn-outline-secondary w-100" onClick={() => navegador('/')}>
                                    Cancelar
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaginaEntrada;
