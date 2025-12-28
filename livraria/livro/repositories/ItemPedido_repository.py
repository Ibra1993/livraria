
from livraria.livro.models.ItemPedido import ItemPedido

def criar_itemPedido(**dados):
    return ItemPedido.objects.create(**dados)

def listar_ItemPedido():
    return ItemPedido.objects.all()

