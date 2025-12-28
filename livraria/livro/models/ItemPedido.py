
from django.db import models

from livraria.livro.models.Pedido import Pedido
from livraria.livro.models.livro import Livro

class ItemPedido(models.Model):

    pedido = models.ForeignKey(Pedido, related_name='itens', on_delete=models.CASCADE)
    livro = models.ForeignKey(Livro, on_delete=models.CASCADE)
    qtd = models.PositiveIntegerField()
    preco = models.DecimalField(max_digits=8, decimal_places=2)

    def __str__(self):
        return f'Quantidade: {self.qtd}'
    

    class Meta:

        db_table = 'itens_pedidos'



