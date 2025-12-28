import React, { useState } from 'react';
import './css/EnderecoEntregaModal.css';
const EnderecoEntregaModal = ({ pedidoId, onClose, onSave }) => {
  const [endereco, setEndereco] = useState({
    pedido: pedidoId,
    cep: '',
    complemento: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEndereco(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(endereco);
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'transparent' }}>
      <div className="modal-dialog">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">Endereço de Entrega</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label>CEP</label>
              <input
                type="text"
                className="form-control"
                name="cep"
                value={endereco.cep}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label>Complemento</label>
              <input
                type="text"
                className="form-control"
                name="complemento"
                value={endereco.complemento}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="submit" className="btn btn-primary">Salvar Endereço</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EnderecoEntregaModal;
