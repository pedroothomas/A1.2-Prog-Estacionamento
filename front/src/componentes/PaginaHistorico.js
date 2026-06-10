import { useEffect, useState } from 'react';
import { get } from '../servicos/api';

function PaginaHistorico() {
    const [historico, setHistorico] = useState([]);

    const listar = async () => {
        try {
            const resposta = await get('historico');
            setHistorico(resposta);
        } catch (error) {
            alert('Erro ao carregar histórico: ' + error);
        }
    };

    useEffect(() => {
        listar();
    }, []);

    const formatarData = (data) => {
        if (!data) return '-';
        return new Date(data).toLocaleString('pt-BR');
    };

    return (
        <div className="container my-5">
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3">
                    <h4 className="mb-0 text-primary">
                        <i className="bi bi-clock-history me-2" />
                        Histórico de Estacionamentos
                    </h4>
                </div>
                <div className="card-body p-0">
                    {historico.length === 0 ? (
                        <div className="text-center py-5 text-muted">
                            <i className="bi bi-clock-history fs-1" />
                            <p className="mt-2">Nenhum registro no histórico.</p>
                        </div>
                    ) : (
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-4">ID</th>
                                    <th>Placa</th>
                                    <th>Condutor</th>
                                    <th>Entrada</th>
                                    <th>Saída</th>
                                    <th>Tempo (h)</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {historico.map(v => (
                                    <tr key={v.idestacionamento}>
                                        <td className="ps-4">{v.idestacionamento}</td>
                                        <td><strong>{v.placa}</strong></td>
                                        <td>{v.condutor}</td>
                                        <td>{formatarData(v.entrada)}</td>
                                        <td>{formatarData(v.saida)}</td>
                                        <td>{v.tempohoras}h</td>
                                        <td>
                                            <span className="badge bg-success fs-6">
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
    );
}

export default PaginaHistorico;
