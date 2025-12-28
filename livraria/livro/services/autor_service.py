
from livraria.livro.repositories import autor_repository

def cadastrar_autor(data):

    return autor_repository.criar_autor(**data)

def obterTodosAutores():
    return autor_repository.listar_autores()
