const API_BASE = '/api'; // Usa o proxy no desenvolvimento
import axios from 'axios';

export const getLivros = async () => {

  try {

    const response = await fetch(`${API_BASE}/livros/listar/`);

    if (!response.ok) {

      throw new Error('Erro ao buscar livros');

    }
    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

};



export const criarCapa = async (dados) => {

  try {
    const response = await fetch(`${API_BASE}/capas/criarCapa/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { data: null, error: errorData };
    }

    const data = await response.json();
    return { data, error: null };
  } catch (error) {
    console.error('Erro ao criar capa:', error);
    return { data: null, error: 'Erro ao conectar com o servidor.' };
  }
};

export const getCapa = async (livroId) => {
  try {
    const response = await fetch(`${API_BASE}/capas/livro/${livroId}/`);

    if (response.status === 404) {
      return null; // Nenhuma capa encontrada (isso é esperado às vezes)
    }

    if (!response.ok) {
      const errorData = await response.text();  // ou .json() se a resposta for JSON
      console.error("Erro do servidor:", errorData);
      throw new Error('Erro ao buscar capa');
    }

    return await response.json();

  } catch (error) {
    console.error('Erro ao buscar capa:', error);
    throw error;
  }
};



export const criarLivro = async (form) => {

  try {

     const isFormData = form instanceof FormData; // <-- Define isso DENTRO da função

    const response = await fetch(`${API_BASE}/livros/criar/`, {
      method: 'POST',
      headers: isFormData ? undefined : {
        'Content-Type': 'application/json',
      
      },
      body: isFormData ? form : JSON.stringify(form),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { data: null, error: errorData };
    }

    const data = await response.json();
    return { data, error: null };
  } catch (error) {
    console.error('Erro na requisição:', error.message);
    return { data: null, error: 'Erro ao conectar com o servidor.' };
  }
};



export const atualizarLivro = async (livroId, dadosAtualizados) => {

  try {
    const response = await fetch(`${API_BASE}/livros/${livroId}/atualizar/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
       
        
      },
      body: JSON.stringify(dadosAtualizados),
    });

   
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Resposta de erro do backend:', errorText);
      throw new Error('Erro ao atualizar o livro');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao atualizar livro:', error);
    throw error;
  }

};



export const excluirLivro = async (livroId) => {

  try {
    const response = await fetch(`${API_BASE}/livros/${livroId}/deletar/`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Erro ao excluir o livro');

    return true;
  } catch (error) {
    console.error('Erro ao excluir livro:', error);
    throw error;
  }

};



export const getAutores = async () => {

  try {

    const response = await fetch(`${API_BASE}/autores/exibir/`);

    if (!response.ok) {

      throw new Error('Erro ao buscar autores');

    }
    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

};

export const getEditoras = async () => {

  try {

    const response = await fetch(`${API_BASE}/editoras/mostrar/`);

    if (!response.ok) {

      throw new Error('Erro ao buscar autores');

    }
    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

};


export async function buscarCapaPorLivroId(livroId) {
  
  const response = await fetch(`${API_BASE}/capas/livro/${livroId}/`);
  if (response.status === 404) {
    return null;s
  }
  if (!response.ok) {
    throw new Error('Erro ao buscar capa');
  }
  return response.json();
}



export async function salvarOuAtualizarCapaDoLivro(livroId, dadosCapa) {
  try {
    const response = await fetch(`${API_BASE}/capas/${livroId}/update/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...dadosCapa,
        livro: livroId  // Garante que o campo livro está incluído
      }),
    });

    const result = await response.json();
    
    if (!response.ok) {
      const errorMsg = result.errors 
        ? Object.entries(result.errors).map(([field, errors]) => 
            `${field}: ${Array.isArray(errors) ? errors.join(', ') : errors}`
          ).join('\n')
        : result.message || 'Erro ao salvar capa';
      throw new Error(errorMsg);
    }

    return result;
  } catch (err) {
    console.error('Erro na requisição:', err);
    throw err;
  }
}


export async function fazerPagamento(pagamentoData) {
  try {
    const response = await fetch(`${API_BASE}/pagamentos/registrar_pagamentos/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(pagamentoData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erro ao processar pagamento');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro no pagamento:', error);
    throw error;
  }
}


export const criarPedido = async (pedidoData = {}) => {
  try {
    const response = await axios.post(`${API_BASE}/pedidos/registrar_pedidos/`, {
      status_pagamento: pedidoData.status_pagamento || 'PENDENTE',
      observacao: pedidoData.observacao || '',
      // Removi os itens daqui já que você está criando separadamente
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao criar pedido:', error.response?.data || error.message);
    throw error;
  }
}; 



export const pedidoService = {
  registrarPedido: async (pedidoData) => {
    try {
      const response = await fetch(`${API_BASE}/pedidos/registrar_pedidos/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pedidoData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erro ao registrar pedido');
      }

      return await response.json();
    } catch (error) {
      console.error('Erro ao registrar pedido:', error);
      throw error;
    }
  }
};

export const criarItemPedido = async (itemData) => {
  try {
    const response = await fetch(`${API_BASE}/itens_pedido/criar/`, { // Ajuste a URL conforme seu endpoint
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(itemData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erro ao criar item do pedido');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao criar item do pedido:', error);
    throw error;
  }
};


export const registrarPedidoComItens = async (pedidoData) => {

  try {

    const response = await fetch(`${API_BASE}/pedidos/registrar_pedidos/`, {
      
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(pedidoData), // Deve incluir status_pagamento, itens, etc.
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erro ao registrar pedido com itens');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao registrar pedido com itens:', error);
    throw error;
  }
};

export const getPrecoLivro = async (livroId) => {

  try {

    const response = await fetch(`${API_BASE}/precos/${livroId}/precoLivro/`);
    if (!response.ok) {

      throw new Error('Erro ao buscar preço do livro');

    }

    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

};

export const listarItensPedido = async() => {

    try {

    const response = await fetch(`${API_BASE}/itensPedido/obterItens/`);

    if (!response.ok) {

      throw new Error('Erro ao buscar pedidos e seus itens');

    }
    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

}

export const listarPagamentos = async() => {

    try {

    const response = await fetch(`${API_BASE}/pagamentos/listar_pagamentos/`);

    if (!response.ok) {

      throw new Error('Erro ao buscar pagamentos');

    }
    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

}


export const listarTodosOsPedidos = async() => {

    try {

    const response = await fetch(`${API_BASE}/pedidos/getAll_Pedidos/`);

    if (!response.ok) {

      throw new Error('Erro ao buscar pedidos');

    }
    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

}

export const listarEnderecosEntrega = async() => {

    try {

    const response = await fetch(`${API_BASE}/enderecos/listarEnderecos/`);

    if (!response.ok) {

      throw new Error('Erro ao buscar endereços de entrega');

    }
    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

}


export const registrarEnderecoEntrega = async (enderecoData) => {
  
  try {
    const response = await fetch(`${API_BASE}/enderecos/registrarEndereco/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(enderecoData)
    });

    if (!response.ok) {
      throw new Error('Erro ao registrar endereço da entrega');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};



/*
export const registrarEnderecosEntrega = async() => {

    try {

    const response = await fetch(`${API_BASE}/enderecos/registrarEndereco/`);

    if (!response.ok) {

      throw new Error('Erro ao registrar endereço da entrega');

    }
    return await response.json();

  } catch (error) {

    console.error('Erro:', error);

    throw error;

  }

} */