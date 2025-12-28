
from livraria.livro.repositories import PrecoLivro_repository  
from django.core.exceptions import ObjectDoesNotExist, ValidationError
from livraria.livro.models.livro import Livro
from livraria.livro.models.PrecoLivro import PrecoLivro

def cadastrarPrecoDosLivros(data):
    
    try:
        # Verifica se o livro existe
        livro_id = data.get('livro')
        if not livro_id:
            raise ValidationError("O campo 'livro' é obrigatório")
        
        try:
            livro = Livro.objects.get(pk=livro_id)
        except Livro.DoesNotExist:
            raise ValidationError(f"Livro com ID {livro_id} não encontrado")
        
        # Cria o preço do livro
        preco_livro = PrecoLivro.objects.create(
            livro=livro,
            preco=data['preco'],
            data_inicio=data['data_inicio'],
            data_fim=data.get('data_fim')
        )
        return preco_livro
        
    except KeyError as e:
        raise ValidationError(f"Campo obrigatório faltando: {str(e)}")
    except Exception as e:
        raise ValidationError(str(e))



def exibirOsPrecos():
    return PrecoLivro_repository.listar_precos_dos_livros()


def buscar_preco_livro(livro_id):
    try:
        if not livro_id:
            raise ValidationError("ID do livro é obrigatório")
        
        preco_livro = PrecoLivro_repository.buscar_preco_por_livro(livro_id)
        
        if not preco_livro:
            raise ValidationError(f"Preço não encontrado para o livro ID {livro_id}")
            
        return {
            'livro_id': livro_id,
            'preco': float(preco_livro.preco),
            'data_inicio': preco_livro.data_inicio.strftime('%Y-%m-%d'),
            'data_fim': preco_livro.data_fim.strftime('%Y-%m-%d') if preco_livro.data_fim else None
        }
    except ValidationError as e:
        raise e
    except Exception as e:
        raise ValidationError(f"Erro ao processar preço: {str(e)}")
    
    