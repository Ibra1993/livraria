
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.core.exceptions import ValidationError

from livraria.livro.services import PrecoLivro_service
from livraria.livro.serializers.preco_livro_serializer import PrecoLivroSerializer


@api_view(['POST'])
def cadastrar_preco_livro(request):

    serializer = PrecoLivroSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        preco_livro = PrecoLivro_service.cadastrarPrecoDosLivros({
            'livro': serializer.validated_data['livro'].id,
            'preco': serializer.validated_data['preco'],
            'data_inicio': serializer.validated_data['data_inicio'],
            'data_fim': serializer.validated_data.get('data_fim')
        })
        return Response(
            PrecoLivroSerializer(preco_livro).data,
            status=status.HTTP_201_CREATED
        )
    except ValidationError as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response(
            {'error': 'Erro interno no servidor'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )




@api_view(['GET'])
def listar_precos_livros(request):
    
    precos = PrecoLivro_service.exibirOsPrecos()
    serializer = PrecoLivroSerializer(precos, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
def buscar_preco_livro_view(request, livro_id):
    try:
        preco_info = PrecoLivro_service.buscar_preco_livro(livro_id)
        return Response(preco_info, status=status.HTTP_200_OK)
    except ValidationError as e:
        return Response({'error': str(e)}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response(
            {'error': f'Erro interno: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )