
from rest_framework import serializers

from livraria.livro.models.Pedido import Pedido
from livraria.livro.models.EnderecoEntrega import EnderecoEntrega

class EnderecoEntregaSerializer(serializers.ModelSerializer):

    pedido = serializers.PrimaryKeyRelatedField(queryset=Pedido.objects.all())

    class Meta:
        model = EnderecoEntrega
        fields = '__all__'
        read_only_fields = ['rua', 'bairro', 'cidade', 'estado']
        
       