
from django.db import models

from livraria.livro.models.Pedido import Pedido

class EnderecoEntrega(models.Model):

    pedido = models.OneToOneField(Pedido, on_delete=models.CASCADE, related_name='endereco')
    rua = models.CharField(max_length=100)
    cidade = models.CharField(max_length=50)
    estado = models.CharField(max_length=30)
    cep = models.CharField(max_length=20)
    complemento = models.CharField(max_length=200, blank = True, null = True)
    bairro = models.CharField(max_length=30, null=True, blank=True)
    def __str__(self):
        return f'CEP: {self.cep}'

    class Meta:
        db_table = 'enderecos_entrega'
