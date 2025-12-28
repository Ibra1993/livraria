import React, { useState, useEffect } from 'react';
import { pedidoService, getLivros, getPrecoLivro, registrarPedidoComItens  } from '../services/api';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './css/PedidoForm.css';
const PedidoForm = () => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [livros, setLivros] = useState([]);
  const { state } = useLocation();
  const navigate = useNavigate();

 {/* const [pedido, setPedido] = useState({
    status_pagamento: '',
    itens: [{ livro: '', qtd: 1, preco: 0 }],
    observacao: ''
  }); */}


  const [pedido, setPedido] = useState({
  status_pagamento: 'Processando',
  itens: [],
  observacao: ''
});

 // Carregar lista de livros ao montar o componente
 useEffect(() => {
  const fetchLivros = async () => {
    try {
      const livrosData = await getLivros();
      const livrosSimplificados = livrosData.map(livro => ({
        id: livro.id,
        titulo: livro.titulo
      }));
      setLivros(livrosSimplificados);
    } catch (err) {
      console.error('Erro ao carregar livros:', err);
      setError('Erro ao carregar lista de livros');
    }
  };

  fetchLivros();
}, []);














useEffect(() => {
  const carregarPrecoLivro = async () => {
    if (state?.livroSelecionado) {
      try {
        const precoData = await getPrecoLivro(state.livroSelecionado.id);
        setPedido(prev => ({
          ...prev,
          itens: [{
            livro: state.livroSelecionado.id,
            qtd: 1,
            preco: precoData.preco
          }]
        }));
      } catch (error) {
        console.error('Erro ao buscar preço:', error);
        setError('Erro ao buscar preço do livro selecionado');
      }
    }
  };

  carregarPrecoLivro();
}, [state]);






  // Atualizar preço quando livro for selecionado
const handleLivroChange = async (index, e) => {
  const livroId = parseInt(e.target.value);
  
  try {
    // Busca o preço do livro usando a API
    const precoData = await getPrecoLivro(livroId);
    const precoAtual = precoData.preco; // Assumindo que a API retorna {preco: x.xx}

    const newItens = [...pedido.itens];
    newItens[index] = { 
      ...newItens[index], 
      livro: livroId,
      preco: precoAtual
    };
    
    setPedido(prev => ({ ...prev, itens: newItens }));
  } catch (err) {
    console.error('Erro ao buscar preço:', err);
    // Mantém o preço atual ou define um padrão
    const newItens = [...pedido.itens];
    newItens[index] = { 
      ...newItens[index], 
      livro: livroId,
      preco: 0
    };
    setPedido(prev => ({ ...prev, itens: newItens }));
    setError('Não foi possível obter o preço deste livro');
  }
};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPedido(prev => ({ ...prev, [name]: value }));
  };

  {/*
  const handleItemChange = (index, e) => {
    const { name, value } = e.target;
    const newItens = [...pedido.itens];
    newItens[index] = { 
      ...newItens[index], 
      [name]: name === 'qtd' ? parseInt(value) : parseFloat(value) 
    };
    setPedido(prev => ({ ...prev, itens: newItens }));
  }; */}



const handleItemChange = async (index, e) => {
  const { name, value } = e.target;
  const updatedItens = [...pedido.itens];
  updatedItens[index][name] = value;

  if (name === 'livro') {
    try {
      const precoData = await getPrecoLivro(value);
      updatedItens[index]['preco'] = precoData.preco;
    } catch (error) {
      console.error('Erro ao buscar preço do livro selecionado:', error);
      setError('Erro ao buscar preço do livro selecionado');
    }
  }

  setPedido(prev => ({
    ...prev,
    itens: updatedItens
  }));
};


{/*
  const addItem = () => {
    setPedido(prev => ({
      ...prev,
      itens: [...prev.itens, { livro: '', qtd: 1, preco: 0 }]
    }));
  };  */}

  const removeItem = (index) => {
    const newItens = pedido.itens.filter((_, i) => i !== index);
    setPedido(prev => ({ ...prev, itens: newItens }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setIsLoading(true);

    try {
      // Validar dados antes de enviar
      if (!pedido.status_pagamento) {
        throw new Error('Selecione o status de pagamento');
      }

      const itensValidos = pedido.itens.filter(item => 
        item.livro && item.qtd > 0 && item.preco > 0
      );

      if (itensValidos.length === 0) {
        throw new Error('Adicione pelo menos um item válido');
      }

      // Preparar dados para envio
      const pedidoData = {
        status_pagamento: pedido.status_pagamento,
        itens: itensValidos.map(item => ({
          livro: item.livro,
          qtd: item.qtd,
          preco: item.preco
        })),
        observacao: pedido.observacao || null
      };

      console.log('Enviando dados:', pedidoData);
      
      // Chamar o serviço de API
      const response = await registrarPedidoComItens(pedidoData);
      console.log('Resposta da API - Pedido criado:', response); // Verifique esta resposta
      

    

      setMessage('Pedido registrado com sucesso!');
      console.log('Resposta:', response);
      
      // Resetar formulário
      setPedido({
        status_pagamento: '',
        itens: [{ livro: '', qtd: 1, preco: 0 }],
        observacao: ''
      });


    
   const pedidoCriado = response.data;

    if (!pedidoCriado?.id) {
      throw new Error('ID do pedido não foi retornado');
    }

    navigate(`/PagamentoForm/${pedidoCriado.id}`, {
      state: { pedido: pedidoCriado }
    });

    } catch (err) {
      setError(err.message || 'Erro ao registrar pedido');
      console.error('Erro:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Obter informações do livro para exibição
  const getLivroInfo = (livroId) => {
    return livros.find(l => l.id === livroId);
  };

  return (
    <div className="pedido-form-container ">
      <h2>Registrar Novo Pedido</h2>
      
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label>Status de Pagamento:</label>
          <select
            name="status_pagamento"
            value="Processando" // Valor pré-selecionado
            onChange={handleChange}
            className="form-control"
            required
            disabled // Desabilita todo o select se quiser que seja apenas leitura
          >
            <option value="Processando">Processando</option>
            <option value="Aprovado" disabled>Aprovado</option>
            <option value="Recusado" disabled>Recusado</option>
            <option value="Reembolsado" disabled>Reembolsado</option>
          </select>
        </div>

        <div className="form-group">
          <label>Observação:</label>
          <textarea
            name="observacao"
            value={pedido.observacao}
            onChange={handleChange}
            className="form-control"
            rows="3"
          />
        </div>

        <h4>Itens do Pedido</h4>
        {pedido.itens.map((item, index) => (
          <div key={index} className="item-pedido mb-3 p-3 border">
            <div className="form-row">
              <div className="form-group col-md-6">
                <label>Livro:</label>


                <select
                  name="livro"
                  value={item.livro || ''}
                  onChange={(e) => handleLivroChange(index, e)}
                  className="form-control"
                  required
                  disabled={state?.livroSelecionado && index === 0}
                >
               {/*
              <select
                  name="livro"
                  value={item.livro || ''}
                  onChange={(e) => handleLivroChange(index, e)}
                  className="form-control"
                  required
                >
                  */}





                  <option value="">Selecione um livro...</option>
                  {livros.map(livro => (
                    <option key={livro.id} value={livro.id}>
                      {livro.titulo}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group col-md-2">
                <label>Quantidade:</label>
                <input
                  type="number"
                  name="qtd"
                  min="1"
                  value={item.qtd}
                  onChange={(e) => handleItemChange(index, e)}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group col-md-2">
                <label>Preço Unitário:</label>
                <input
                  type="number"
                  name="preco"
                  min="0"
                  step="0.01"
                  value={item.preco}
                  onChange={(e) => handleItemChange(index, e)}
                  className="form-control"
                  required
                  readOnly // Pode deixar como somente leitura se o preço vier do livro
                />
              </div>

              <div className="form-group col-md-2 d-flex align-items-end">
                {pedido.itens.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="btn btn-danger"
                  >
                    Remover
                  </button>
                )}
              </div>
            </div>

            {item.livro && (
              <div className="livro-info mt-2">
                <p>
                  <strong>Subtotal:</strong> R$ {(item.qtd * item.preco).toFixed(2)}
                </p>
              </div>
            )}
          </div>
        ))}

{/*
        <div className="mb-3">
          <button
            type="button"
            onClick={addItem}
            className="btn btn-secondary"
          >
            Adicionar Item
          </button>
        </div> */}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? 'Registrando...' : 'Registrar Pedido'}
        </button>
      </form>
    </div>
  );
};

export default PedidoForm;

