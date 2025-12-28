
from livraria.livro.repositories import capa_do_livro_repository
from livraria.livro.models.CapaDoLivro import CapaDoLivro

def criar_nova_capa(dados):
    
    return capa_do_livro_repository.criar_capa_do_livro(**dados)


def editar_capa(capa_id, dados):

    capa = capa_do_livro_repository.obter_capa_por_id(capa_id)
    return capa_do_livro_repository.atualizar_capa_do_livro(capa, **dados)

def buscar_capa(capa_id):
    return capa_do_livro_repository.obter_capa_por_id(capa_id)

def buscar_por_livro_id(livro_id):
    
    try:
        return capa_do_livro_repository.obter_capa_por_livro_id(livro_id)
    except CapaDoLivro.DoesNotExist:
        return None

