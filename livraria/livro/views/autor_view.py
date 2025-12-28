
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from livraria.livro.serializers.autor_serializer import AutorSerializer
from livraria.livro.services import autor_service
from livraria.livro.models.Autor import Autor

from django.core.exceptions import ObjectDoesNotExist

@api_view(['POST'])
def cadastro_do_autor(request):

    serializer = AutorSerializer(data = request.data)
    if serializer.is_valid():
        autor_service.cadastrar_autor(serializer.validated_data)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
@api_view(['GET'])
def getAllAutores(request):
    
    autores = autor_service.obterTodosAutores()
    serializer = AutorSerializer(autores, many = True)
    return Response(serializer.data)


