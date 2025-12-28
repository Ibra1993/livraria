import React, { useEffect, useState } from 'react';
import './css/vendas.css';
import { getLivros } from '../services/api';
import { criarPedido, criarItemPedido } from '../services/api';
import { useNavigate } from 'react-router-dom'

const Vendas = () => {
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();


 const handleComprar = (livroId, livroTitulo, livroPreco) => {
    // Redireciona para o formulário de pedido com os dados do livro
  navigate('/PedidoForm', {
    state: {
    livroSelecionado: {
      id: livroId,
      titulo: livroTitulo,
      preco: livroPreco
      }
    }
  });
};

  useEffect(() => {
    const fetchLivros = async () => {
      try {
        const dadosLivros = await getLivros();
        
        const livrosProcessados = dadosLivros.map(livro => ({
          ...livro,
          autores: livro.autores || [],
          editoraNome: livro.editora?.nome || 'Não informado',
          capaUrl: livro.capa ? `/api${livro.capa}` : null
        }));
        
        setLivros(livrosProcessados);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLivros();
  }, []);



 const getOrCreatePedido = async () => {
  let pedidoId = localStorage.getItem("pedidoId");

  if (!pedidoId) {
    const pedido = await criarPedido();
    pedidoId = pedido.id;
    localStorage.setItem("pedidoId", pedidoId);
  }

  return pedidoId;
};






  if (loading) return <div className="carregando">Carregando livros...</div>;
  if (error) return <div className="erro">Erro: {error}</div>;

  return (
    
    <div className="vendas-container">
      <h1>Livros Disponíveis</h1>
      <div className="livros-grid">
        {livros.map((livro) => (
          <div key={livro.id} className="livro-card">
            <div className="livro-imagem-container">
              <img 
                src={livro.capaUrl || 'https://via.placeholder.com/150x220?text=Capa+Não+Disponível'} 
                alt={`Capa do livro ${livro.titulo}`} 
                className="livro-imagem"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/150x220?text=Capa+Não+Disponível';
                }}
              />
            </div>
            <div className="livro-info">
              <h3 className="livro-titulo">{livro.titulo}</h3>
              <p className="livro-autor">
                Autor(es): {livro.autores.map(autor => typeof autor === 'object' ? autor.nomeDoAutor : autor).join(', ') || 'Não informado'}
              </p>
              <p className="livro-ano">Ano: {livro.ano_publicacao || 'Não informado'}</p>
              <p className="livro-genero">Gênero: {livro.genero || 'Não informado'}</p>
              <p className="livro-editora">Editora: {livro.editoraNome}</p>
              <p className="livro-isbn">ISBN: {livro.isbn || 'Não informado'}</p>
              
              {/* Botão de Comprar */}
             <button 
              className="btn-comprar"
              onClick={() => handleComprar(livro.id, livro.titulo, livro.preco)}
              disabled={livro.qtd_estoque <= 0}
            >
              {livro.qtd_estoque > 0 ? 'Comprar' : 'Esgotado'}
            </button>
              
              {/* Opcional: Mostrar quantidade em estoque */}
              {livro.qtd_estoque > 0 && (
                <p className="livro-estoque">Em estoque: {livro.qtd_estoque}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vendas;

