

from livraria.livro.models.livro import Livro
from livraria.livro.models.CapaDoLivro import CapaDoLivro

def listar_livros():
    return Livro.objects.all()

def obter_livro_por_id(livro_id):
    return Livro.objects.get(id = livro_id)


def criar_livro(**dados):

    autores_ids = dados.pop('autores', [])
    editora = dados.pop('editora')  # Já é uma instância
    livro = Livro.objects.create(editora=editora, **dados)
    livro.autores.set(autores_ids)

    return livro


def atualizar_livro(livro, **dados):

    autores_ids = dados.pop('autores', None)
    editora_id = dados.pop('editora', None)

    if editora_id is not None:
        livro.editora_id = editora_id

    for chave, valor in dados.items():
        setattr(livro, chave, valor)

    livro.save()

    if autores_ids is not None:
        livro.autores.set(autores_ids)

    return livro



def deletar_livro(livro):
    livro.delete()

