
from django.db import models
from django.db.models import Sum, F

class Pedido(models.Model):

    status_pagamento = models.CharField(max_length = 50)
    valor_total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    data_pedido = models.DateTimeField(auto_now_add=True)
    observacao = models.TextField(null=True, blank=True) 

    def __str__(self):

        return f'Status: {self.status_pagamento}'

    class Meta: 
        db_table = 'pedidos' 



def calcular_total(self):
    """Calcula o total com base nos objetos ItemPedido já relacionados (em memória)"""
    return sum(item.qtd * item.preco for item in self.itens.all())

def atualizar_valor_total(self):
    """Atualiza o valor_total do pedido em memória (sem salvar no banco)"""
    self.valor_total = self.calcular_total()
    