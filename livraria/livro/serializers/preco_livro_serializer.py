
from rest_framework import serializers
from livraria.livro.models.PrecoLivro import PrecoLivro
from livraria.livro.models.livro import Livro

class PrecoLivroSerializer(serializers.ModelSerializer):
    
    livro = serializers.PrimaryKeyRelatedField(queryset=Livro.objects.all())
    class Meta:
        model = PrecoLivro
        fields = '__all__'

        def validate_livro(self, value):
            if not value:
                raise serializers.ValidationError("Um livro válido deve ser fornecido")
            return value    
