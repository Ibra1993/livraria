
from django.db import models
from livraria.livro.models.Autor import Autor
from livraria.livro.models.Editora import Editora

class Livro(models.Model):

    titulo = models.CharField(max_length=100, db_column='titulo')
    autor = models.CharField(max_length=150, db_column='autor')
    isbn = models.CharField(max_length=40, db_column='ISBN')
    ano_publicacao = models.IntegerField()
    qtd_paginas = models.IntegerField()
    genero = models.CharField(max_length=50, db_column='genero')
    qtd_estoque = models.IntegerField()
    capa = models.ImageField(upload_to='capas_livros/', null=True, blank=True)
    
    autores = models.ManyToManyField(Autor, related_name='livros')
    editora = models.ForeignKey(Editora, on_delete=models.CASCADE, related_name='livros')


    def __str__(self):
        return f'Título: {self.titulo} | Autor: {self.autor}'
    
    class Meta:
        db_table = 'livros'  # Nome personalizado da tabela no banco de dados

        