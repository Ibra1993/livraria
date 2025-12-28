
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from livraria.livro.serializers.capa_do_livro_serializer import CapaDoLivroSerializer
from livraria.livro.models.CapaDoLivro import CapaDoLivro
from livraria.livro.services import capa_do_livro_service


from django.core.exceptions import ObjectDoesNotExist

@api_view(['POST']) 
def criar_capa(request):

    serializer = CapaDoLivroSerializer(data = request.data)
    if serializer.is_valid():
        
        capa_do_livro_service.criar_nova_capa(serializer.validated_data)
        
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
def atualizar_capa(request, livro_id):

    try:
        # Tenta obter a capa existente
        try:
            capa = CapaDoLivro.objects.get(livro_id=livro_id)
            serializer = CapaDoLivroSerializer(capa, data=request.data, partial=True)
            action = "atualizada"
        except CapaDoLivro.DoesNotExist:
            # Cria nova capa incluindo o livro_id nos dados
            data = request.data.copy()
            data['livro'] = livro_id  # Adiciona o livro_id aos dados
            serializer = CapaDoLivroSerializer(data=data)
            action = "criada"
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                'status': 'success',
                'action': action,
                'data': serializer.data
            }, status=status.HTTP_200_OK)
            
        return Response({
            'status': 'error',
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
        
    except Exception as e:
        return Response({
            'status': 'error',
            'message': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['GET'])
def buscar_capa_por_livro(request, livro_id):
    
   capa = capa_do_livro_service.buscar_por_livro_id(livro_id)
    
   if capa is None:
        return Response({'erro': 'Capa não encontrada'}, status=status.HTTP_404_NOT_FOUND)
   serializer = CapaDoLivroSerializer(capa)
   return Response(serializer.data)





"""@api_view(['PUT'])
def atualizar_capa(request, pk):

    try:
        capa = capa_do_livro_service.buscar_capa(pk)  # Recupera o objeto Livro
    except CapaDoLivro.DoesNotExist:
        return Response({'erro': 'Capa do livro não encontrado'}, status=status.HTTP_404_NOT_FOUND)

    serializer = CapaDoLivroSerializer(capa, data=request.data, partial=True)
    if serializer.is_valid():
        capa_atualizada = capa_do_livro_service.editar_capa(pk, serializer.validated_data)

         # Re-serialize após a edição para garantir que os dados atualizados sejam retornados
        return Response(CapaDoLivroSerializer(capa_atualizada).data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
"""
