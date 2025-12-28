
from rest_framework import serializers

from livraria.livro.models.Pedido import Pedido
from livraria.livro.models.Pagamento import Pagamento


class PagamentoSerializer(serializers.ModelSerializer):

    pedido = serializers.PrimaryKeyRelatedField(queryset=Pedido.objects.all())
    #status_pagamento = serializers.CharField(read_only=True)

    class Meta:
        model = Pagamento
        fields = '__all__'
        #read_only_fields = ['status_pagamento', 'metodo_de_pagamento', 'data_pagamento']   
