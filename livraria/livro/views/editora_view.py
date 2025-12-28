
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from livraria.livro.serializers.editora_serializer import EditoraSerializer
from livraria.livro.services import editora_service
from livraria.livro.models import Editora

from django.core.exceptions import ObjectDoesNotExist

@api_view(['POST'])
def cadastro_da_editora(request):

    serializer = EditoraSerializer(data = request.data)
    if serializer.is_valid():
        editora_service.cadastrar_editora(serializer.validated_data)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    print("Erros de validação:", serializer.errors)  # <- Adicione isto!
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def obterTodasEditoras(request):

    editoras = editora_service.listarTodasEditoras()
    serializer = EditoraSerializer(editoras, many = True)
    return Response(serializer.data)


