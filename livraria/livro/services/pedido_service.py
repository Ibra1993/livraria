

from livraria.livro.repositories import pedido_repository, ItemPedido_repository


# services/pedido_service.py
def cadastrar_pedido_com_itens(data):

    # Separa os dados do pedido dos itens
    itens_data = data.pop('itens', [])

    # Cria os itens do pedido relacionados ao pedido criado
    pedido = pedido_repository.criar_pedidos(**data)

    # Total calculado aqui
    valor_total = 0

    # Cria os itens do pedido relacionados ao pedido criado
    for item in itens_data:
        item['pedido'] = pedido
        valor_total += item['qtd'] * item['preco']
        ItemPedido_repository.criar_itemPedido(**item)
    pedido.valor_total = valor_total
    pedido.save()
    return pedido


def listarTodosPedidos():
    return pedido_repository.listar_pedidos()

