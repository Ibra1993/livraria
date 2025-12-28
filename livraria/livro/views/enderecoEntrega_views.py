

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from livraria.livro.serializers.enderecoEntrega_serializer import EnderecoEntregaSerializer
from livraria.livro.services import enderecoEntrega_services

@api_view(['POST'])
def registrar_endereco(request):

    serializer = EnderecoEntregaSerializer(data = request.data)
    if serializer.is_valid():
        enderecoEntrega_services.registrar_endereco(serializer.validated_data)
        return Response({"mensagem": "endereço da entrega registrado com sucesso"}, status=status.HTTP_201_CREATED)


    print("Erros de validação:", serializer.errors)  # <- Adicione isto!    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def listar_enderecos(request):

    enderecos = enderecoEntrega_services.listar_enderecosEntrega()
    serializer = EnderecoEntregaSerializer(enderecos, many = True)
    return Response(serializer.data)

