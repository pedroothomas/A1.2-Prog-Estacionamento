import { useLocation } from 'react-router-dom';

function Menu() {
    const location = useLocation();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
            <div className="container">
                <a className="navbar-brand fw-bold d-flex align-items-center" href="/">
                    <img src="/carro_icone.ico" width="30" height="30" className="me-2" />
                    Estacionamento
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <a className={`nav-link ${location.pathname === '/entrada' ? 'active' : ''}`} href="/entrada">Nova Entrada</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${location.pathname === '/ativos' ? 'active' : ''}`} href="/ativos">Veículos Estacionados</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${location.pathname === '/historico' ? 'active' : ''}`} href="/historico">Histórico</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${location.pathname === '/categorias' ? 'active' : ''}`} href="/categorias">Categorias</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Menu;