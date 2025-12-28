
import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import { useParams, useNavigate } from 'react-router-dom';
import { atualizarLivro } from '../services/api';
import { getAutores, getEditoras } from '../services/api'; // importe os métodos
import './css/LivroUpdateForm.css';
const LivroUpdateForm = () => {

  const { id } = useParams(); // ID do livro da rota
  const navigate = useNavigate();
  const [autoresDisponiveis, setAutoresDisponiveis] = useState([]);
  const [editorasDisponiveis, setEditorasDisponiveis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  const [livro, setLivro] = useState({

    titulo: '',
    autor: '',
    isbn: '',
    ano_publicacao: '',
    qtd_paginas: '',
    genero: '',
    qtd_estoque: '',
    autores: [],
    editora: '',
    capa: null,

  });

 
  // Busca os dados atuais do livro
  useEffect(() => {
    const fetchLivro = async () => {
      try {
        const response = await fetch(`/api/livros/${id}/`);
        if (!response.ok) throw new Error('Erro ao carregar livro');
        const data = await response.json();
        setLivro(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchLivro();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLivro((prev) => ({ ...prev, [name]: value }));
  };

  const handleAutoresChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions);
    const selectedIds = selectedOptions.map((opt) => parseInt(opt.value));
    setLivro((prev) => ({ ...prev, autores: selectedIds }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dadosAtualizados = {
      titulo: livro.titulo,
      autor: livro.autor,
      isbn: livro.isbn,
      ano_publicacao: parseInt(livro.ano_publicacao),
      qtd_paginas: parseInt(livro.qtd_paginas),
      genero: livro.genero,
      qtd_estoque: parseInt(livro.qtd_estoque),
      autores: livro.autores,
      editora: parseInt(livro.editora),
    };

    try {

        console.log('Enviando dados:', dadosAtualizados);
        const response = await atualizarLivro(id, dadosAtualizados);
        console.log('Resposta da API:', response);

      await atualizarLivro(id, dadosAtualizados);
      alert('Livro atualizado com sucesso!');
      navigate('/');
    } catch (err) {
      alert('Erro ao atualizar livro');
      console.error(err);
    }
  };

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
      }
    };
  
    fetchDadosRelacionados();
  }, []);


  // Carregar dados do livro atual
  useEffect(() => {
    const fetchLivro = async () => {
      try {
        const response = await fetch(`/api/livros/${id}/`);
        if (!response.ok) throw new Error('Erro ao carregar livro');
        const data = await response.json();
        setLivro({
          ...data,
          autores: data.autores.map((autor) => autor.id), // transformar em array de IDs
          editora: data.editora?.id || '', // transformar em ID
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLivro();
  }, [id]);





  

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  
  return (
    <div>
      <h2>Atualizar Livro</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Título:</label>
          <input type="text" name="titulo" value={livro.titulo} onChange={handleChange} required />
        </div>
        <div>
          <label>Autor:</label>
          <input type="text" name="autor" value={livro.autor} onChange={handleChange} required />
        </div>
        <div>
          <label>ISBN:</label>
          <input type="text" name="isbn" value={livro.isbn} onChange={handleChange} required />
        </div>
        <div>
          <label>Ano de Publicação:</label>
          <input type="number" name="ano_publicacao" value={livro.ano_publicacao} onChange={handleChange} required />
        </div>
        <div>
          <label>Qtd. Páginas:</label>
          <input type="number" name="qtd_paginas" value={livro.qtd_paginas} onChange={handleChange} required />
        </div>
        <div>
          <label>Gênero:</label>
          <input type="text" name="genero" value={livro.genero} onChange={handleChange} required />
        </div>
        <div>
          <label>Qtd. Estoque:</label>
          <input type="number" name="qtd_estoque" value={livro.qtd_estoque} onChange={handleChange} required />
        </div>

        <div>
          <label>Editora:</label>
          <select name="editora" value={livro.editora} onChange={handleChange} required>
            <option value="">Selecione a editora</option>
            {editorasDisponiveis.map((editora) => (
              <option key={editora.id} value={editora.id}>
                {editora.nome}
              </option>
            ))}
          </select>
        </div>

      {/*  <div>
          <label>Autores:</label>
          <select multiple value={livro.autores} onChange={handleAutoresChange}>
            {autoresDisponiveis.map((autor) => (
              <option key={autor.id} value={autor.id}>
                {autor.nomeDoAutor}
              </option>
            ))}
          </select>
        </div>  */}

        <div>
        <label>Autores:</label>
        <Select
            isMulti
            options={autoresDisponiveis.map((autor) => ({
            value: autor.id,
            label: autor.nomeDoAutor
            }))}
            value={autoresDisponiveis
            .filter((autor) => livro.autores.includes(autor.id))
            .map((autor) => ({
                value: autor.id,
                label: autor.nomeDoAutor
            }))
            }
            onChange={(selectedOptions) =>
            setLivro((prev) => ({
                ...prev,
                autores: selectedOptions.map((opt) => opt.value),
            }))
            }
        />
        </div>




        <button type="submit">Salvar</button>
      </form>
    </div>
  );
};
export default LivroUpdateForm;




