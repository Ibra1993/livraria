
from rest_framework import serializers
from livraria.livro.models.CapaDoLivro import CapaDoLivro
from livraria.livro.models.livro import Livro

class CapaDoLivroSerializer(serializers.ModelSerializer):

    livro = serializers.PrimaryKeyRelatedField(queryset=Livro.objects.all())

    class Meta:
        model = CapaDoLivro
        fields = '__all__'


