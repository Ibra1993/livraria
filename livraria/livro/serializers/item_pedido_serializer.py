
from rest_framework import serializers

from livraria.livro.models.Pedido import Pedido
from livraria.livro.models.ItemPedido import ItemPedido
from livraria.livro.models.livro import Livro


# serializers.py
# serializers.py
class ItemPedidoSerializer(serializers.ModelSerializer):
    livro = serializers.PrimaryKeyRelatedField(
        queryset=Livro.objects.all(),
        pk_field=serializers.IntegerField()
    )

   # pedido = serializers.PrimaryKeyRelatedField(
   #     queryset=Pedido.objects.all(),
   #     pk_field=serializers.IntegerField()
   # ) 
    
    class Meta:
        model = ItemPedido
        fields = ['livro', 'pedido', 'qtd', 'preco']

        extra_kwargs = {
            'pedido': {'read_only': True}  # Corrige o erro
        }


""" pedido = serializers.PrimaryKeyRelatedField(queryset=Pedido.objects.all())
    livro = serializers.PrimaryKeyRelatedField(queryset=Livro.objects.all())

class ItemPedidoSerializer(serializers.ModelSerializer):

    pedido = serializers.StringRelatedField()  # Mostra o nome da editora

    class Meta:
        model = ItemPedido
        fields = '__all__'

        """
