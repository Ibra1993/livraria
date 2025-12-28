import React, { useEffect, useState } from 'react';
import { listarItensPedido } from '../services/api'; // ajuste o caminho se necessário
import './css/ItensPedidoList.css'; // <-- Importa o CSS externo
const ItensPedidoList = () => {
  const [itens, setItens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregarItens = async () => {
      try {
        const data = await listarItensPedido();
        setItens(data);
      } catch (err) {
        setErro(err.message);
      } finally {
        setLoading(false);
      }
    };

    carregarItens();
  }, []);

  if (loading) return <p>Carregando itens do pedido...</p>;
  if (erro) return <p>Erro: {erro}</p>;

  return (
    <div className="tabela-container">
      <h2 className="tabela-titulo">Itens dos Pedidos</h2>

      <table className="tabela-itens">
        <thead>
          <tr>
            <th>ID do Pedido</th>
            <th>ID do Livro</th>
            <th>Quantidade</th>
            <th>Preço (R$)</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item, index) => (
            <tr key={index}>
              <td>{item.pedido}</td>
              <td>{item.livro}</td>
              <td>{item.qtd}</td>
              <td>R$ {parseFloat(item.preco).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ItensPedidoList;
