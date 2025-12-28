

from rest_framework import serializers
from livraria.livro.models.Editora import Editora

class EditoraSerializer(serializers.ModelSerializer):

    class Meta:
        model = Editora
        fields = '__all__'

        