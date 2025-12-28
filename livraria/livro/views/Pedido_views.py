
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from livraria.livro.services import pedido_service
from livraria.livro.serializers.Pedido_serializer import PedidoReadSerializer, PedidoSerializer

@api_view(['GET'])
def getAll_Pedidos(request):

    pedidos = pedido_service.listarTodosPedidos()
    serializer = PedidoReadSerializer(pedidos, many = True)

    return Response( serializer.data)


@api_view(['POST'])
def cadastro_de_pedidos(request):

    serializer = PedidoSerializer(data=request.data)

    if serializer.is_valid():
        pedido = pedido_service.cadastrar_pedido_com_itens(serializer.validated_data)
        pedido_serializado = PedidoSerializer(pedido)  # Serializa a instância salva

        return Response({"message": "Cadastrado com sucesso", "data": pedido_serializado.data}, status=status.HTTP_201_CREATED)
    return Response({"message": "Erro de validação","errors": serializer.errors }, status=status.HTTP_400_BAD_REQUEST)