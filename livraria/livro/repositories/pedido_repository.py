
from livraria.livro.models.Pedido import Pedido

def criar_pedidos(**dados):

    dados.setdefault('valor_total', 0)
    return Pedido.objects.create(**dados)



def listar_pedidos():
    return Pedido.objects.all()


