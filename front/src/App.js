import Menu from './componentes/Menu';
import PaginaDashboard from './componentes/PaginaDashboard';
import PaginaEntrada from './componentes/PaginaEntrada';
import PaginaAtivos from './componentes/PaginaAtivos';
import PaginaHistorico from './componentes/PaginaHistorico';
import PaginaCategoria from './componentes/PaginaCategoria';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path='/' element={<PaginaDashboard />} />
          <Route path='/entrada' element={<PaginaEntrada />} />
          <Route path='/ativos' element={<PaginaAtivos />} />
          <Route path='/historico' element={<PaginaHistorico />} />
          <Route path='/categorias' element={<PaginaCategoria />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
