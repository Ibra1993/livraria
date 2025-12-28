
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from livraria.livro.serializers.pagamento_serializer import PagamentoSerializer
from livraria.livro.services import pagamento_service

@api_view(['POST'])
def registrar_pagamento(request):

    serializer = PagamentoSerializer(data=request.data)

    if serializer.is_valid():
        
        try:
            pagamento = pagamento_service.registrar_pagamento(serializer.validated_data)
            return Response(
                PagamentoSerializer(pagamento).data,
                status=status.HTTP_201_CREATED
            )
        except Exception as e:
            return Response(
                {"erro": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    print("Erros de validação:", serializer.errors)
    return

@api_view(['GET'])
def listar_pagamentos(request):

    pagamentos = pagamento_service.listar_pagamentos()
    serializer = PagamentoSerializer(pagamentos, many = True)
    return Response(serializer.data)


