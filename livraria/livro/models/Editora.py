
from django.db import models



class Editora(models.Model):

    nome = models.CharField(max_length=100)
    cnpj = models.CharField(max_length=100)
    email = models.EmailField(max_length=254, unique=True, blank=False, null=False)
    telefone = models.CharField(max_length=25)
    pais_origem = models.CharField(max_length=30)
    

    def __str__(self):
        return self.nome
    
    class Meta:
        db_table = 'editoras'
