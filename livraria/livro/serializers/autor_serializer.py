
from rest_framework import serializers
from livraria.livro.models.Autor import Autor

class AutorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Autor
        fields = '__all__'