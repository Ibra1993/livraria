import React, { useEffect, useState } from 'react';
import { criarLivro, getAutores, getEditoras } from '../services/api';
import './css/CadastrarLivro.css';
import { useNavigate, Link } from 'react-router-dom';
import './css/CadastrarLivro.css';
const CadastrarLivro = ({ onClose }) => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    titulo: '',
    autor: '',
    isbn: '',
    ano_publicacao: '',
    qtd_paginas: '',
    genero: '',
    qtd_estoque: '',
    autores: [],
    editora: '',
     capa: null
    

  });

  const [autoresDisponiveis, setAutoresDisponiveis] = useState([]);
  const [editorasDisponiveis, setEditorasDisponiveis] = useState([]);
  const [mensagem, setMensagem] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Carregar autores e editoras
  useEffect(() => {
    const fetchDadosRelacionados = async () => {
      try {
        const [autoresData, editorasData] = await Promise.all([
          getAutores(),
          getEditoras(),
        ]);
        setAutoresDisponiveis(autoresData);
        setEditorasDisponiveis(editorasData);
      } catch (err) {
        console.error(err);
        setError('Erro ao carregar autores e editoras');
      } finally {
        setLoading(false);
      }
    };

    fetchDadosRelacionados();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleAutoresChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    setForm({ ...form, autores: selected });
  };

   const handleFileChange = (e) => {
    setForm(prev => ({ ...prev, capa: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Criar FormData para enviar arquivos
    const formData = new FormData();
    
    // Adicionar todos os campos do formulário ao FormData
    formData.append('titulo', form.titulo);
    formData.append('autor', form.autor);
    formData.append('isbn', form.isbn);
    formData.append('ano_publicacao', form.ano_publicacao);
    formData.append('qtd_paginas', form.qtd_paginas);
    formData.append('genero', form.genero);
    formData.append('qtd_estoque', form.qtd_estoque);
    
    // Adicionar autores (cada um individualmente)
    form.autores.forEach(autor => {
      formData.append('autores', autor);
    });
    
    formData.append('editora', form.editora);
    
    if (form.capa) {
      formData.append('capa', form.capa);
    }

    try {
  const response = await criarLivro(formData);

  if (response.data) {
    setMensagem('Livro cadastrado com sucesso!');
    setForm({
      titulo: '',
      autor: '',
      isbn: '',
      ano_publicacao: '',
      qtd_paginas: '',
      genero: '',
      qtd_estoque: '',
      autores: [],
      editora: '',
      capa: null
    });
    onClose();
    navigate('/');
  } else if (response.error?.response?.data) {
    const mensagens = Object.entries(response.error.response.data)
      .map(([campo, mensagens]) => `${campo}: ${mensagens.join(', ')}`)
      .join('\n');
    setMensagem('Erro ao cadastrar livro:\n' + mensagens);
  } else {
    setMensagem('Erro ao cadastrar livro. Erro desconhecido.');
  }
} catch (err) {
  console.error('Erro completo:', err);
  setMensagem('Erro ao enviar formulário: ' + (err.response?.data?.message || err.message));
}
  };



 {/* const handleSubmit = async (e) => {
    e.preventDefault();
    const { data, error } = await criarLivro(form);

    if (data) {
      setMensagem('Livro cadastrado com sucesso!');
      setForm({
        titulo: '',
        autor: '',
        isbn: '',
        ano_publicacao: '',
        qtd_paginas: '',
        genero: '',
        qtd_estoque: '',
        autores: [],
        editora: '',
        

      });
     
      onClose();
      navigate('/'); // Redireciona para a página de listagem


    } else {
      setMensagem('Erro ao cadastrar livro: ' + JSON.stringify(error));
    }
  }; */}




  if (loading) return <div>Carregando...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Cadastrar Livro</h2>
        {mensagem && <p>{mensagem}</p>}
        <form onSubmit={handleSubmit}>
          <input type="text" name="titulo" value={form.titulo} onChange={handleChange} placeholder="Título" required />
          <input type="text" name="autor" value={form.autor} onChange={handleChange} placeholder="Autor" required />
          <input type="text" name="isbn" value={form.isbn} onChange={handleChange} placeholder="ISBN" required />
          <input type="number" name="ano_publicacao" value={form.ano_publicacao} onChange={handleChange} placeholder="Ano de Publicação" required />
          <input type="number" name="qtd_paginas" value={form.qtd_paginas} onChange={handleChange} placeholder="Qtd. Páginas" required />
          <input type="text" name="genero" value={form.genero} onChange={handleChange} placeholder="Gênero" required />
          <input type="number" name="qtd_estoque" value={form.qtd_estoque} onChange={handleChange} placeholder="Qtd. Estoque" required />
<br/>
          <label>Autores (segure Ctrl para múltiplos):</label>
          <select multiple name="autores" value={form.autores} onChange={handleAutoresChange} required>
            {autoresDisponiveis.map((autor) => (
              <option key={autor.id} value={autor.id}>
                {autor.nomeDoAutor}
              </option>
            ))}
          </select>
<br/>
          <label>Editora:</label>
          <select name="editora" value={form.editora} onChange={handleChange} required>
            <option value="">Selecione uma editora</option>
            {editorasDisponiveis.map((editora) => (
              <option key={editora.id} value={editora.id}>
                {editora.nome}
              </option>
            ))}
          </select>

<br /><br />
                <label>Capa do Livro:</label>
          <input 
            type="file" 
            name="capa" 
            accept="image/*" 
            onChange={handleFileChange}
          />

          <br /><br />

     <br /><br />


       <div className="botoes">
        <button type="submit">Cadastrar</button>
        <button type="button" onClick={onClose}>Cancelar</button>
      </div>


         {/* <button type="submit">Cadastrar</button>
          <button type="button" onClick={onClose} style={{ marginLeft: '10px' }}>Cancelar</button> */}
        </form>
      </div>
    </div>
  );
};

export default CadastrarLivro;

