
from livraria.livro.repositories import Pagamento_reposiroy
from livraria.livro.models.Pagamento import Pagamento
def registrar_pagamento(data):

    try:
        # Verifica se já existe um pagamento para este pedido
        if Pagamento.objects.filter(pedido_id=data['pedido']).exists():
            raise ValueError("Já existe um pagamento registrado para este pedido")
            
        pagamento = Pagamento_reposiroy.criar_pagamento(**data)
        return pagamento
    except Exception as e:
        raise e
    #return Pagamento_reposiroy.criar_pagamento(**data)


def listar_pagamentos():
    
    return Pagamento_reposiroy.listar_pagamentos()

