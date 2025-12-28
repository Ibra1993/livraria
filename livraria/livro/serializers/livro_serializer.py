from rest_framework import serializers
from livraria.livro.models.livro import Livro

from livraria.livro.models.CapaDoLivro import CapaDoLivro
from livraria.livro.serializers.capa_do_livro_serializer import CapaDoLivroSerializer

from livraria.livro.models.Autor import Autor
from livraria.livro.models.Editora import Editora
from livraria.livro.serializers.autor_serializer import AutorSerializer
from livraria.livro.serializers.editora_serializer import EditoraSerializer

class LivroSerializer(serializers.ModelSerializer):
    
    capa_do_livro = CapaDoLivroSerializer(required=False)
    autores = serializers.PrimaryKeyRelatedField(queryset=Autor.objects.all(), many=True)
    editora = serializers.PrimaryKeyRelatedField(queryset=Editora.objects.all())
    
    #autores = serializers.PrimaryKeyRelatedField(queryset=Autor.objects.all(), many=True)
    #autores = AutorSerializer(many=True)  # mostra os dados dos autores
    #editora = serializers.PrimaryKeyRelatedField(queryset=Editora.objects.all())
    # editora = serializers.StringRelatedField()  # Mostra o nome da editora, baseado no método __str__

      
    class Meta:
        model = Livro
        fields = '__all__'

class LivroReadSerializer(serializers.ModelSerializer):
    
    capa = serializers.ImageField(required=False)
    autores = AutorSerializer(many=True)  # Retorna os dados completos
    #editora = serializers.StringRelatedField()  # Mostra o nome da editora
    editora = EditoraSerializer()  # Alterado para usar o EditoraSerializer
    

    class Meta:
        model = Livro
        fields = '__all__'




        