import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { criarCapa } from '../services/api'; 
import "./css/FormularioCriarCapa.css";

const FormularioCriarCapa = () => {

  const [titulo, setTitulo] = useState('');
  const [seloEditora, setSeloEditora] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const livroId = searchParams.get('livro_id');


  const handleSubmit = async (e) => {
    e.preventDefault();

    const dados = {
      titulo,
      selo_de_editora: seloEditora,
      livro: livroId,
    };

    const { data, error } = await criarCapa(dados);

    if (error) {
      console.error('Erro ao criar capa:', error);
      alert('Erro ao criar capa.');
      return;
    }

    alert('Capa criada com sucesso!');
    navigate('/');
  };

  return (
    <div>
      <h2>Criar Capa</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Título:</label>
          <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </div>
        <div>
          <label>Selo da Editora:</label>
          <input type="text" value={seloEditora} onChange={(e) => setSeloEditora(e.target.value)} required />
        </div>
        <button type="submit">Criar</button>
      </form>
    </div>
  );
};

export default FormularioCriarCapa;

