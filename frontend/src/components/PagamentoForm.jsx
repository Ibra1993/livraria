import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { fazerPagamento, registrarEnderecoEntrega } from '../services/api';
import EnderecoEntregaModal from '../components/EnderecoEntregaModal';
import './css/PagamentoForm.css';
const PagamentoForm = () => {
  const [pagamento, setPagamento] = useState({
    pedido: '',
    metodo_de_pagamento: '',
    status_pagamento: 'Processando'
  });

  const [showEnderecoModal, setShowEnderecoModal] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { pedidoId } = useParams();

  useEffect(() => {
    if (pedidoId) {
      setPagamento(prev => ({
        ...prev,
        pedido: pedidoId
      }));
    }
  }, [pedidoId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPagamento(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await fazerPagamento(pagamento);
      setMessage('Pagamento registrado com sucesso!');
      setShowEnderecoModal(true);
    } catch (err) {
      setError(err.message || 'Erro ao registrar pagamento');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnderecoSave = async (enderecoData) => {
    try {
      await registrarEnderecoEntrega(enderecoData);
      setShowEnderecoModal(false);
      setMessage('Endereço salvo com sucesso!');
      setTimeout(() => navigate('/Vendas'), 2000);
    } catch (error) {
      setError('Erro ao salvar endereço');
    }
  };

  return (
    <div className="container mt-4">
      <h2>Finalizar Pagamento</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Pedido ID:</label>
          <input
            type="text"
            className="form-control"
            name="pedido"
            value={pagamento.pedido || ''}
            readOnly
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Método de Pagamento:</label>
          <select
            name="metodo_de_pagamento"
            value={pagamento.metodo_de_pagamento || ''}
            onChange={handleChange}
            className="form-control"
            required
          >
            <option value="">Selecione...</option>
            <option value="Cartao">Cartão de Crédito</option>
            <option value="Boleto">Boleto Bancário</option>
            <option value="Pix">PIX</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Status:</label>
          <input
            type="text"
            className="form-control"
            name="status_pagamento"
            value={pagamento.status_pagamento || ''}
            readOnly
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? 'Processando...' : 'Confirmar Pagamento'}
        </button>
      </form>

      {showEnderecoModal && (
        <EnderecoEntregaModal
          pedidoId={pagamento.pedido}
          onClose={() => setShowEnderecoModal(false)}
          onSave={handleEnderecoSave}
        />
      )}
    </div>
  );
};

export default PagamentoForm;
