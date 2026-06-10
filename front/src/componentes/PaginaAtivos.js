import { useEffect, useState } from 'react';
import { get, post } from '../servicos/api';

function PaginaAtivos() {
    const [ativos, setAtivos] = useState([]);
    const [modalAberto, setModalAberto] = useState(false);
    const [registroSelecionado, setRegistroSelecionado] = useState(null);
    const [dataSaida, setDataSaida] = useState('');
    const [horaSaida, setHoraSaida] = useState('');
    const [calculo, setCalculo] = useState(null);
    const [erro, setErro] = useState('');

    const listar = async () => {
        try {
            const resposta = await get('estacionamento');
            setAtivos(resposta);
        } catch (error) {
            alert('Erro ao listar: ' + error);
        }
    };

    useEffect(() => {
        listar();
    }, []);

    const abrirModal = (registro) => {
        setRegistroSelecionado(registro);
        setDataSaida('');
        setHoraSaida('');
        setCalculo(null);
        setErro('');
        setModalAberto(true);
    };

    const fecharModal = () => {
        setModalAberto(false);
        setRegistroSelecionado(null);
        setCalculo(null);
        setErro('');
    };

    const calcular = async () => {
        if (!dataSaida || !horaSaida) {
            setErro('Informe a data e a hora de saída.');
            return;
        }
        setErro('');
        try {
            const resposta = await post(`calcular-saida/${registroSelecionado.idestacionamento}`, { dataSaida, horaSaida });
            setCalculo(resposta);
        } catch (error) {
            const msg = error?.response?.data?.erro || error.message;
            setErro('Erro ao calcular: ' + msg);
        }
    };

    const confirmarSaida = async () => {
        try {
            await post(`saida/${registroSelecionado.idestacionamento}`, { dataSaida, horaSaida });
            fecharModal();
            listar();
            setTimeout(() => alert('Saída registrada com sucesso!'), 100);
        } catch (error) {
            const msg = error?.response?.data?.erro || error.message;
            setErro('Erro ao confirmar saída: ' + msg);
        }
    };

    const formatarData = (data) => {
        if (!data) return '-';
        return new Date(data).toLocaleString('pt-BR');
    };

    return (
        <div className="container my-5">
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0 text-primary">
                        <i className="bi bi-car-front me-2" />
                        Veículos Estacionados
                    </h4>
                    <a href="/entrada" className="btn btn-success">
                        <i className="bi bi-plus-circle me-2" />
                        Nova Entrada
                    </a>
                </div>
                <div className="card-body p-0">
                    {ativos.length === 0 ? (
                        <div className="text-center py-5 text-muted">
                            <i className="bi bi-car-front fs-1" />
                            <p className="mt-2">Nenhum veículo estacionado no momento.</p>
                        </div>
                    ) : (
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-4">ID</th>
                                    <th>Placa</th>
                                    <th>Condutor</th>
                                    <th>Entrada</th>
                                    <th className="text-center">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ativos.map(v => (
                                    <tr key={v.idestacionamento}>
                                        <td className="ps-4">{v.idestacionamento}</td>
                                        <td><strong>{v.placa}</strong></td>
                                        <td>{v.condutor}</td>
                                        <td>{formatarData(v.entrada)}</td>
                                        <td className="text-center">
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => abrirModal(v)}
                                            >
                                                <i className="bi bi-box-arrow-right me-1" />
                                                Registrar Saída
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {modalAberto && (
                <div
                    style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.5)', zIndex: 1050, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    onClick={fecharModal}
                >
                    <div
                        className="bg-white rounded shadow"
                        style={{ width: '100%', maxWidth: 500, padding: '1.5rem' }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">
                                <i className="bi bi-box-arrow-right me-2" />
                                Registrar Saída
                            </h5>
                            <button className="btn-close" onClick={fecharModal} />
                        </div>

                        {registroSelecionado && (
                            <>
                                <div className="mb-3 p-3 bg-light rounded">
                                    <p className="mb-1"><strong>Placa:</strong> {registroSelecionado.placa}</p>
                                    <p className="mb-1"><strong>Condutor:</strong> {registroSelecionado.condutor}</p>
                                    <p className="mb-0"><strong>Entrada:</strong> {formatarData(registroSelecionado.entrada)}</p>
                                </div>

                                <div className="row mb-3">
                                    <div className="col">
                                        <label className="form-label fw-semibold">Data de Saída</label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            value={dataSaida}
                                            onChange={e => { setDataSaida(e.target.value); setCalculo(null); setErro(''); }}
                                        />
                                    </div>
                                    <div className="col">
                                        <label className="form-label fw-semibold">Hora de Saída</label>
                                        <input
                                            type="time"
                                            className="form-control"
                                            value={horaSaida}
                                            onChange={e => { setHoraSaida(e.target.value); setCalculo(null); setErro(''); }}
                                        />
                                    </div>
                                </div>

                                {erro && (
                                    <div className="alert alert-danger py-2">{erro}</div>
                                )}

                                {!calculo ? (
                                    <button className="btn btn-primary w-100" onClick={calcular}>
                                        <i className="bi bi-calculator me-2" />
                                        Calcular Valor
                                    </button>
                                ) : (
                                    <>
                                        <div className="alert alert-info">
                                            <h6 className="alert-heading">Resumo da Cobrança</h6>
                                            <hr />
                                            <p className="mb-1"><strong>Categoria:</strong> {calculo.categoria}</p>
                                            <p className="mb-1"><strong>Valor/hora:</strong> R$ {parseFloat(calculo.valorhora).toFixed(2)}</p>
                                            <p className="mb-1"><strong>Tempo:</strong> {calculo.tempohoras}h</p>
                                            <p className="mb-0 fs-5"><strong>Total a cobrar: R$ {parseFloat(calculo.valortotal).toFixed(2)}</strong></p>
                                        </div>
                                        <div className="d-flex gap-2">
                                            <button className="btn btn-secondary w-100" onClick={fecharModal}>
                                                Cancelar
                                            </button>
                                            <button className="btn btn-success w-100" onClick={confirmarSaida}>
                                                <i className="bi bi-check-circle me-2" />
                                                Confirmar Saída
                                            </button>
                                        </div>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default PaginaAtivos;
