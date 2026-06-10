import { useEffect, useState } from 'react';
import { get } from '../servicos/api';

function PaginaDashboard() {
    const [ativos, setAtivos] = useState([]);
    const [historico, setHistorico] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [carregando, setCarregando] = useState(true);

    const carregarDados = async () => {
        try {
            const resAtivos = await get('estacionamento').catch(() => []);
            const resHistorico = await get('historico').catch(() => []);
            const resCategorias = await get('categoria').catch(() => []);
            setAtivos(resAtivos);
            setHistorico(resHistorico);
            setCategorias(resCategorias);
        } catch (error) {
            alert('Erro ao carregar dados do painel: ' + error);
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        carregarDados();
    }, []);

    const hoje = new Date().toDateString();
    const saidasHoje = historico.filter(v => new Date(v.saida).toDateString() === hoje);
    const faturamentoHoje = saidasHoje.reduce((soma, v) => soma + parseFloat(v.valortotal || 0), 0);

    const formatarHora = (data) => {
        return new Date(data).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    };

    const formatarDataHora = (data) => {
        return new Date(data).toLocaleString('pt-BR');
    };

    if (carregando) {
        return (
            <div className="container my-5 text-center text-muted">
                <div className="spinner-border text-primary" role="status" />
                <p className="mt-2">Carregando painel...</p>
            </div>
        );
    }

    return (
        <div className="container my-5">

            <div className="row g-3 mb-4">
                <div className="col-6 col-md-3">
                    <div className="card border-0 bg-light h-100">
                        <div className="card-body">
                            <p className="text-muted small mb-1">Estacionados agora</p>
                            <h2 className="mb-0 fw-bold text-primary">{ativos.length}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-6 col-md-3">
                    <div className="card border-0 bg-light h-100">
                        <div className="card-body">
                            <p className="text-muted small mb-1">Saídas hoje</p>
                            <h2 className="mb-0 fw-bold text-secondary">{saidasHoje.length}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-6 col-md-3">
                    <div className="card border-0 bg-light h-100">
                        <div className="card-body">
                            <p className="text-muted small mb-1">Faturamento hoje</p>
                            <h2 className="mb-0 fw-bold text-success">
                                R$ {faturamentoHoje.toFixed(2)}
                            </h2>
                        </div>
                    </div>
                </div>
                <div className="col-6 col-md-3">
                    <div className="card border-0 bg-light h-100">
                        <div className="card-body">
                            <p className="text-muted small mb-1">Categorias</p>
                            <h2 className="mb-0 fw-bold text-dark">{categorias.length}</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-3 mb-4">

                <div className="col-md-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                            <h6 className="mb-0 text-primary">
                                <i className="bi bi-car-front me-2" />
                                Veículos estacionados
                            </h6>
                            <a href="/ativos" className="btn btn-sm btn-outline-primary">Ver todos</a>
                        </div>
                        <div className="card-body p-0">
                            {ativos.length === 0 ? (
                                <p className="text-muted text-center py-4 mb-0">Nenhum veículo estacionado.</p>
                            ) : (
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-3">Placa</th>
                                            <th>Condutor</th>
                                            <th>Desde</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {ativos.slice(0, 5).map(v => (
                                            <tr key={v.idestacionamento}>
                                                <td className="ps-3"><strong>{v.placa}</strong></td>
                                                <td>{v.condutor}</td>
                                                <td className="text-muted small">{formatarHora(v.entrada)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                            <h6 className="mb-0 text-primary">
                                <i className="bi bi-clock-history me-2" />
                                Últimas saídas
                            </h6>
                            <a href="/historico" className="btn btn-sm btn-outline-primary">Ver histórico</a>
                        </div>
                        <div className="card-body p-0">
                            {historico.length === 0 ? (
                                <p className="text-muted text-center py-4 mb-0">Nenhuma saída registrada.</p>
                            ) : (
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-3">Placa</th>
                                            <th>Saída</th>
                                            <th className="text-end pe-3">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {historico.slice(0, 5).map(v => (
                                            <tr key={v.idestacionamento}>
                                                <td className="ps-3"><strong>{v.placa}</strong></td>
                                                <td className="text-muted small">{formatarDataHora(v.saida)}</td>
                                                <td className="text-end pe-3">
                                                    <span className="badge bg-success">
                                                        R$ {parseFloat(v.valortotal).toFixed(2)}
                                                    </span>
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

export default PaginaDashboard;
