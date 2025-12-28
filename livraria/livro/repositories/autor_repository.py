
from livraria.livro.models.Autor import Autor


def criar_autor(**dados):
    return Autor.objects.create(**dados)

def listar_autores():
   return Autor.objects.all()


