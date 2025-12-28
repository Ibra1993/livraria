
from django.db import models

class Autor(models.Model):
   
    nomeDoAutor = models.CharField(max_length=100)
    nacionalidade = models.CharField(max_length=100)
    dataNascimento = models.CharField(max_length=100)
    email = models.EmailField(max_length=254, unique=True, blank=False, null=False)

    def __str__(self):
        return self.nomeDoAutor
    
    class Meta:
        db_table = 'autores'




