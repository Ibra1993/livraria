
from django.db import models
from livraria.livro.models.Pedido import Pedido


class Pagamento(models.Model):

    pedido = models.OneToOneField(Pedido, on_delete=models.CASCADE, related_name='pagamento')
    status_pagamento = models.CharField(max_length=70)
    metodo_de_pagamento = models.CharField(max_length=70)
    data_pagamento = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        
        return f'Método de pagamento: {self.metodo_de_pagamento}'

    class Meta:
        db_table = 'pagamentos'

        