
from django.db import models
from .livro import Livro

class CapaDoLivro(models.Model):
    
    titulo = models.CharField(max_length=45, db_column='titulo_da_capa')
    selo_de_editora = models.CharField(max_length=50, db_column='selo_editora')
    livro = models.OneToOneField(Livro, on_delete=models.CASCADE, related_name='capa_do_livro')

    class Meta:
        db_table = 'CapaDoLivro' # Nome personalizado da tabela no banco de dados

        
