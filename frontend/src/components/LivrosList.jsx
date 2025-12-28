import React, { useEffect, useState } from 'react';
import { getLivros } from '../services/api';
import { getCapa, excluirLivro  } from '../services/api';
import CadastrarLivro from './CadastrarLivro'; // ajuste o caminho se necessário
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './css/LivrosList.css';

const LivrosList = () => {

  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const location = useLocation();
  const navigate = useNavigate(); 


  useEffect(() => {

    const fetchLivros = async () => {

      try {

        const data = await getLivros();
        setLivros(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }

    };

    fetchLivros();
  },[location]);



  
  const handleExcluirLivro = async (livroId) => {
    const confirmacao = window.confirm("Tem certeza que deseja excluir este livro?");
    if (!confirmacao) return;
  
    try {
      await excluirLivro(livroId);
      alert("Livro excluído com sucesso!");
      setLivros(livros.filter((livro) => livro.id !== livroId)); // Atualiza a lista
    } catch (error) {
      alert("Erro ao excluir o livro.");
    }
  };

  const handleToggleFormulario = () => {

  setMostrarFormulario((prev) => !prev);

};

// Nova função para lidar com o clique no botão Ver Capa
  const handleVerCapa = (livroId) => {
    navigate(`/capas/${livroId}/update`);
  };



  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (

    <div>

      <h2>Lista de Livros</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={handleToggleFormulario}>
          {mostrarFormulario ? 'Fechar Formulário' : 'Novo Livro'}
        </button>

        
        
        {/* Botão para vendas */}
        <Link to="/Vendas" className="btn-vendas">
           Livros à Venda
        </Link>


          {/* ✅ Novo botão para ver Itens do Pedido */}
      <button onClick={() => navigate('/ItensPedidoList')}>
         Itens do Pedido
      </button>

          {/* ✅ Novo botão para pagamentos */}
      <button onClick={() => navigate('/PagamentosList')}>
         lista de pagamentos
      </button>

                {/* ✅ Novo botão para pedidos */}
      <button onClick={() => navigate('/PedidosList')}>
         lista de pedidos
      </button>

               {/* ✅ Novo botão para endereços de entrega */}
      <button onClick={() => navigate('/EnderecosEntregaList')}>
         lista de endereços de entregas
      </button>


    </div>

   


         {mostrarFormulario && <CadastrarLivro onClose={handleToggleFormulario} />}


      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>ISBN</th>
            <th>Ano de Publicação</th>
            <th>Qtd. Páginas</th>
            <th>Gênero</th>
            <th>Qtd. Estoque</th>
            <th>Autores</th>
            <th>Editora</th> {/* nova coluna */}
            <th>Capa</th>
            <tr>Ações</tr>
          </tr>
        </thead>
        <tbody>
          {livros.map((livro) => (
              <tr key={livro.id}>
              <td>{livro.titulo}</td>
              <td>{livro.autor}</td>
              <td>{livro.isbn}</td>
              <td>{livro.ano_publicacao}</td>
              <td>{livro.qtd_paginas}</td>
              <td>{livro.genero}</td>
              <td>{livro.qtd_estoque}</td>
              <td>{livro.autores && livro.autores.length > 0 ? livro.autores.map((autor) => autor.nomeDoAutor).join(', ') : '—'}</td>
              <td>{livro.editora?.nome}</td>
              <td><button onClick={() => handleVerCapa(livro.id)}>Ver Capa</button></td>
              <td>
                 <button onClick={() => window.location.href = `/livros/${livro.id}/editar`}>Editar</button>
                 <button onClick={() => handleExcluirLivro(livro.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>   
      </table>
    </div>
  );
};

export default LivrosList;
