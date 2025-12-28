
from livraria.livro.models.CapaDoLivro import CapaDoLivro

def criar_capa_do_livro(**dados):
    
    return CapaDoLivro.objects.create(**dados)


def atualizar_capa_do_livro(capa, **dados):
    

     for chave, valor in dados.items():
        setattr(capa, chave, valor)

        
     capa.save()
     return capa



def obter_capa_por_id(capa_id):
    return CapaDoLivro.objects.get(id = capa_id)



def obter_capa_por_livro_id(livro_id):
    
    return CapaDoLivro.objects.get(livro_id=livro_id)


