
from django.db import models

from livraria.livro.models.livro import Livro


class PrecoLivro(models.Model):
    livro = models.ForeignKey(Livro, on_delete=models.CASCADE)
    preco = models.DecimalField(max_digits=8, decimal_places=2)
    data_inicio = models.DateField()
    data_fim = models.DateField(null=True, blank=True)

    def __str__(self):
        return f'preco: {self.preco}'
    

    class Meta:
        db_table = 'precos_livros'
