
from livraria.livro.models.EnderecoEntrega import EnderecoEntrega

def criar_enderecoEntrega(**dados):
    return EnderecoEntrega.objects.create(**dados)

def listar_enderecoEntrega():
    return EnderecoEntrega.objects.all()

