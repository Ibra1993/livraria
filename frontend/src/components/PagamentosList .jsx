import React, { useEffect, useState } from 'react';
import { listarPagamentos } from '../services/api'; // ajuste o caminho se necessário
import './css/PagamentosList.css'; // importa o CSS separado

const PagamentosList = () => {
  const [pagamentos, setPagamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregarPagamentos = async () => {
      try {
        const data = await listarPagamentos();
        setPagamentos(data);
      } catch (err) {
        setErro(err.message);
      } finally {
        setLoading(false);
      }
    };

    carregarPagamentos();
  }, []);

  if (loading) return <p>Carregando pagamentos...</p>;
  if (erro) return <p>Erro: {erro}</p>;

  return (
    <div className="tabela-container">
      <h2 className="tabela-titulo">Lista de Pagamentos</h2>

      <table className="tabela-pagamentos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Pedido</th>
            <th>Status</th>
            <th>Método</th>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          {pagamentos.map((pagamento) => (
            <tr key={pagamento.id}>
              <td>{pagamento.id}</td>
              <td>{pagamento.pedido}</td>
              <td>{pagamento.status_pagamento}</td>
              <td>{pagamento.metodo_de_pagamento}</td>
              <td>{new Date(pagamento.data_pagamento).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PagamentosList;
