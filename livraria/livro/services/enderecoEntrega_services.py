
import requests
from livraria.livro.repositories import EnderecoEntrega_repository
from django.core.exceptions import ValidationError

def consultar_viacep(cep):

    cep = cep.replace("-", "").strip()
    response = requests.get(f"https://viacep.com.br/ws/{cep}/json/")
    
    if response.status_code == 200:
        dados_cep = response.json()

        if "erro" in dados_cep:
            raise ValidationError("CEP não encontrado.")
        return dados_cep
    else:
        raise ValidationError("Erro ao consultar o serviço ViaCEP.")

def registrar_endereco(data):

    if 'cep' in data:
        try:
            cep_data = consultar_viacep(data['cep'])
            data.update({
                'rua': cep_data.get('logradouro', ''),
                'bairro': cep_data.get('bairro', ''),
                'cidade': cep_data.get('localidade', ''),
                'estado': cep_data.get('uf', '')
            })
        except ValidationError as e:
            raise ValidationError(f"Erro ao buscar dados do CEP: {str(e)}")
        except Exception as e:
            raise ValidationError(f"Erro inesperado ao consultar o CEP: {str(e)}")
    
    return EnderecoEntrega_repository.criar_enderecoEntrega(**data)




def listar_enderecosEntrega():
    return EnderecoEntrega_repository.listar_enderecoEntrega()
