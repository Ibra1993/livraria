

from livraria.livro.repositories import editora_repository

def cadastrar_editora(data):

    return editora_repository.criar_editora(**data)

def listarTodasEditoras():
    
    return editora_repository.listar_editoras()


