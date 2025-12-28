
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from django.core.exceptions import ObjectDoesNotExist

from livraria.livro.serializers.item_pedido_serializer import ItemPedidoSerializer
from livraria.livro.services import ItemPedido_service
@api_view(['POST'])
def cadastro_dos_itens(request):

    serializer = ItemPedidoSerializer(data=request.data)

    if serializer.is_valid():
        item = ItemPedido_service.crirar_itens(serializer.validated_data)
        return Response({
            "message": "Item cadastrado com sucesso",
            "data": ItemPedidoSerializer(item).data
        }, status=status.HTTP_201_CREATED)

    return Response({
        "message": "Erro de validação",
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

"""        
    serializer = ItemPedidoSerializer(data = request.data)

    if serializer.is_valid():

        ItemPedido_service.crirar_itens(serializer.validated_data)
        return Response({ "message": "Item cadastrado com sucesso", "data": serializer.data }, status=status.HTTP_201_CREATED)
    
    return Response({ "message": "Erro de validação", "errors": serializer.errors }, status=status.HTTP_400_BAD_REQUEST)
"""    


@api_view(['GET'])
def getAll_itens(request):

    itensPedido = ItemPedido_service.listarTodosItens()
    serializer = ItemPedidoSerializer(itensPedido, many = True)
    return Response(serializer.data)


