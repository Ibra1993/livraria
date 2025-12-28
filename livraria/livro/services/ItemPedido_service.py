
from livraria.livro.repositories import ItemPedido_repository
from django.db import transaction
from livraria.livro.models.ItemPedido import ItemPedido

def crirar_itens(dados):
    return ItemPedido_repository.criar_itemPedido(**dados)





def listarTodosItens():
    return ItemPedido_repository.listar_ItemPedido()

