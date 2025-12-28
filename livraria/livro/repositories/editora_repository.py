
from livraria.livro.models.Editora import Editora


def criar_editora(**dados):
    return Editora.objects.create(**dados)


def listar_editoras():
    return Editora.objects.all()

    

