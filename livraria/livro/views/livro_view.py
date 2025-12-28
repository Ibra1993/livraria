
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from livraria.livro.serializers.livro_serializer import LivroSerializer
from livraria.livro.serializers.livro_serializer import LivroReadSerializer
from livraria.livro.services import livro_service
from livraria.livro.models.livro import Livro  # ajuste conforme a estrutura real do seu projeto
from django.core.exceptions import ObjectDoesNotExist
from livraria.livro.models import CapaDoLivro
from livraria.livro.models import Livro

from rest_framework.decorators import parser_classes
from rest_framework.parsers import MultiPartParser, FormParser

@api_view(['GET'])
def listar_livros(request):
    livros = livro_service.listar_todos_livros()
    #serializer = LivroSerializer(livros, many = True)
    serializer = LivroReadSerializer(livros, many=True)  # Usando o ReadSerializer para listagem

    return Response(serializer.data)


@api_view(['GET'])
def obter_livro(request, pk):
    
    try:
        livro = livro_service.buscar_livro(pk)
    except Exception:
        return Response({'erro' : 'Livro não encontrado'}, status=status.HTTP_404_NOT_FOUND)
    

    #serializer = LivroSerializer(livro)
    serializer = LivroReadSerializer(livro)  # Usando o ReadSerializer para detalhes
    return Response(serializer.data)
        


@api_view(['POST'])        
def criar_livro(request):

    serializer = LivroSerializer(data = request.data)
    if serializer.is_valid():
        livro_service.criar_novo_livro(serializer.validated_data)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
def atualizar_livro(request, pk):
    try:
        livro = livro_service.buscar_livro(pk)  # Recupera o objeto Livro
    except Livro.DoesNotExist:
        return Response({'erro': 'Livro não encontrado'}, status=status.HTTP_404_NOT_FOUND)

    serializer = LivroSerializer(livro, data=request.data, partial=True)
    if serializer.is_valid():
        livro_service.editar_livro(pk, serializer.validated_data)
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)





@api_view(['DELETE'])
def deletar_livro(request, pk):
    try:
        livro_service.excluir_livro(pk)
        return Response({'Mensagem': 'Livro excluído com sucesso'}, status=status.HTTP_200_OK)
    except ObjectDoesNotExist:
        return Response({'erro': 'Livro não encontrado'}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({'erro': f'Erro interno: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


