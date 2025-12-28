

import LivrosList from './components/LivrosList';
import Vendas from './components/Vendas';
import FormularioEditarCapa from './components/FormularioEditarCapa';
import FormularioCriarCapa from './components/FormularioCriarCapa';
import LivroUpdateForm from './components/LivroUpdateForm';
import PedidoForm from './components/PedidoForm';
import PagamentoForm from './components/PagamentoForm';
import ItensPedidoList from './components/ItensPedidoList';
import PagamentosList from './components/PagamentosList ';
import PedidosList from './components/PedidosList';
import EnderecosEntregaList from './components/EnderecosEntregaList ';

import { BrowserRouter, Routes, Route } from 'react-router-dom';


function App() {
  
  return (
    <BrowserRouter>
      <div className="App">
       
        <Routes>
          <Route path="/" element={<LivrosList />} />
          <Route path="/capas/criarCapa" element={<FormularioCriarCapa />} />
          <Route path="/capas/:id/update" element={<FormularioEditarCapa />} />
          <Route path="/livros/:id/editar" element={<LivroUpdateForm />} />
          <Route path="/Vendas" element={<Vendas />} />
          <Route path="/PedidoForm" element = {<PedidoForm />} />
          <Route path="/pagamentoForm/:pedidoId?" element={<PagamentoForm />} />
          <Route path='/ItensPedidoList' element = { <ItensPedidoList />} />
          <Route path="/PagamentosList"  element = { <PagamentosList />} />
          <Route path= "/PedidosList" element = { <PedidosList />} />
          <Route path= "/EnderecosEntregaList" element = {<EnderecosEntregaList />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
