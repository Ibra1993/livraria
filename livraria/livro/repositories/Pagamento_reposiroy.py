
from livraria.livro.models.Pagamento import Pagamento

def criar_pagamento(**dados):
    return Pagamento.objects.create(**dados)

def listar_pagamentos():
    return Pagamento.objects.all()

