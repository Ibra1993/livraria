
from livraria.livro.models.PrecoLivro import PrecoLivro

from django.core.exceptions import ObjectDoesNotExist
from django.utils import timezone
def cadastrar_preco_dos_livro(**dados):
    return PrecoLivro.objects.create()

def listar_precos_dos_livros():
    return PrecoLivro.objects.all()


def buscar_preco_por_livro(livro_id):
    try:
        # Busca o preço mais recente (data_inicio mais recente que não ultrapasse a data atual)
        return PrecoLivro.objects.filter(
            livro_id=livro_id,
            data_inicio__lte=timezone.now()
        ).latest('data_inicio')
    except ObjectDoesNotExist:
        return None
    except Exception as e:
        raise ValueError(f"Erro ao buscar preço: {str(e)}")
    
    