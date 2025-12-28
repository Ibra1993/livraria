

from livraria.livro.repositories import livro_repository
from livraria.livro.models.Editora import Editora



def listar_todos_livros():
    return livro_repository.listar_livros()

def buscar_livro(livro_id):
    return livro_repository.obter_livro_por_id(livro_id)




def criar_novo_livro(data):

    
    return livro_repository.criar_livro(**data)

#def editar_livro(livro_id, data):
 #   livro = livro_repository.obter_livro_por_id(livro_id)
  #  return livro_repository.atualizar_livro(livro, **data)



def editar_livro(livro_id, validated_data):
    livro = livro_repository.obter_livro_por_id(livro_id)
    
    # Remove os campos ManyToMany e arquivos do validated_data para processar separadamente
    autores_data = validated_data.pop('autores', None)
    capa_data = validated_data.pop('capa', None)
    
    # Atualiza os campos simples
    for attr, value in validated_data.items():
        setattr(livro, attr, value)
    
    # Atualiza a capa se foi fornecida
    if capa_data is not None:
        # Se capa_data é False ou string vazia, remove a capa existente
        if capa_data is False or capa_data == '':
            livro.capa.delete(save=False)
            livro.capa = None
        else:
            livro.capa = capa_data
    
    # Salva o livro para garantir que temos um ID para relações ManyToMany
    livro.save()
    
    # Atualiza os autores (relação ManyToMany)
    if autores_data is not None:
        livro.autores.set(autores_data)
    
    return livro


def excluir_livro(livro_id):
    livro = livro_repository.obter_livro_por_id(livro_id)
    return livro_repository.deletar_livro(livro)

