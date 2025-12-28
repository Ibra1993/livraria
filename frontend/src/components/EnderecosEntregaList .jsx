import React, { useEffect, useState } from 'react';
import { listarEnderecosEntrega } from '../services/api';
import './css/EnderecosEntregaList.css';

const EnderecosEntregaList = () => {
  const [enderecos, setEnderecos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregarEnderecos = async () => {
      try {
        const data = await listarEnderecosEntrega();
        setEnderecos(data);
      } catch (err) {
        setErro(err.message);
      } finally {
        setLoading(false);
      }
    };

    carregarEnderecos();
  }, []);

  if (loading) return <p>Carregando endereços de entrega...</p>;
  if (erro) return <p>Erro: {erro}</p>;

  return (
    <div className="tabela-container">
      <h2 className="tabela-titulo">Endereços de Entrega</h2>

      <table className="tabela-enderecos">
        <thead>
          <tr>
            <th>ID</th>
            <th>ID do Pedido</th>
            <th>Rua</th>
            <th>Bairro</th>
            <th>Cidade</th>
            <th>Estado</th>
            <th>CEP</th>
            <th>Complemento</th>
          </tr>
        </thead>
        <tbody>
          {enderecos.map((endereco) => (
            <tr key={endereco.id}>
              <td>{endereco.id}</td>
              <td>{endereco.pedido}</td>
              <td>{endereco.rua}</td>
              <td>{endereco.bairro || '—'}</td>
              <td>{endereco.cidade}</td>
              <td>{endereco.estado}</td>
              <td>{endereco.cep}</td>
              <td>{endereco.complemento || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EnderecosEntregaList;
