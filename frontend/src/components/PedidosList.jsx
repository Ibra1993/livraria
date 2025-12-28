import React, { useEffect, useState } from 'react';
import { listarTodosOsPedidos } from '../services/api'; // ajuste o caminho se necessário
import './css/PedidosList.css'; // você pode criar um CSS para estilizar a tabela

const PedidosList = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregarPedidos = async () => {
      try {
        const data = await listarTodosOsPedidos();
        setPedidos(data);
      } catch (err) {
        setErro(err.message);
      } finally {
        setLoading(false);
      }
    };

    carregarPedidos();
  }, []);

  if (loading) return <p>Carregando pedidos...</p>;
  if (erro) return <p>Erro: {erro}</p>;

  return (
    <div className="pedidos-container">
      <h2>Lista de Pedidos</h2>
      <table className="pedidos-tabela">
        <thead>
          <tr>
            <th>ID do Pedido</th>
            <th>Itens</th>
            <th>Status do Pagamento</th>
            <th>Valor Total (R$)</th>
            <th>Data do Pedido</th>
            <th>Observação</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td>{pedido.id}</td>
              <td>
                {pedido.itens.map((item, index) => (
                  <div key={index}>
                    Livro: {item.livro}, Qtde: {item.qtd}, Preço: R$ {parseFloat(item.preco).toFixed(2)}
                  </div>
                ))}
              </td>
              <td>{pedido.status_pagamento}</td>
              <td>R$ {parseFloat(pedido.valor_total).toFixed(2)}</td>
              <td>{new Date(pedido.data_pedido).toLocaleDateString()}</td>
              <td>{pedido.observacao || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PedidosList;
