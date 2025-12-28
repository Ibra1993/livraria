
from rest_framework import serializers

from livraria.livro.models import Pedido
from livraria.livro.serializers.item_pedido_serializer import ItemPedidoSerializer

class PedidoSerializer(serializers.ModelSerializer):

    itens = ItemPedidoSerializer(many=True)
    class Meta:
        model = Pedido
        fields = '__all__'


class PedidoReadSerializer(serializers.ModelSerializer):

    # itens = serializers.StringRelatedField()  # Mostra o nome da itens
    itens = ItemPedidoSerializer(many=True)
   
    class Meta:
        model = Pedido
        fields = '__all__'
