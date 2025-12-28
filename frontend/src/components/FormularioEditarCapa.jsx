import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { salvarOuAtualizarCapaDoLivro, buscarCapaPorLivroId} from '../services/api'; // ajuste o caminho se necessário
import "./css/FormularioEditarCapa.css"


const FormularioEditarCapa = () => {

  const [titulo, setTitulo] = useState('');
  const [seloDeEditora, setSeloDeEditora] = useState('');
  const [mensagem, setMensagem] = useState('');
   const [erro, setErro] = useState('');
   const { id } = useParams();

  useEffect(() => {
    async function carregarCapa() {
      try {
        const capa = await buscarCapaPorLivroId(id);
        if (capa) {
          setTitulo(capa.titulo);
          setSeloDeEditora(capa.selo_de_editora);
        }
      } catch (err) {
        setErro('Erro ao carregar a capa.');
      }
    }

    if (id) {
      carregarCapa();
    }
  }, [id]);

const handleSubmit = async (e) => {
  e.preventDefault();
  setErro('');
  setMensagem('');

  try {
    const dados = {
      titulo: titulo || '',  // Garante que pelo menos string vazia é enviada
      selo_de_editora: seloDeEditora || ''
    };

    const resultado = await salvarOuAtualizarCapaDoLivro(id, dados);
    
    setMensagem(`Capa ${resultado.action || 'salva'} com sucesso!`);
    
  } catch (err) {
    setErro(err.message);
    console.error('Detalhes do erro:', err);
  }
};

  return (
    <form onSubmit={handleSubmit}>
      <h2>Capa do Livro</h2>

      {mensagem && <p style={{ color: 'green' }}>{mensagem}</p>}
      {erro && <p style={{ color: 'red' }}>{erro}</p>}

      <div>
        <label>Título da Capa:</label>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
      </div>

      <div>
        <label>Selo da Editora:</label>
        <input
          type="text"
          value={seloDeEditora}
          onChange={(e) => setSeloDeEditora(e.target.value)}
        />
      </div>

      <button type="submit">Salvar Capa</button>
    </form>
  );
}

export default FormularioEditarCapa;

