
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils import timezone
import json
from livraria.integrations.mercado_pag import sdk  # <--- SDK importado do módulo
from livraria.livro.models.Pagamento import Pagamento
from livraria.livro.models.Pedido import Pedido

@csrf_exempt
def webhook_mercado_pago(request):

    if request.method == "POST":
        body = json.loads(request.body)
        payment_id = body.get("data", {}).get("id")

        if payment_id:
            payment_info = sdk.payment().get(payment_id)
            data = payment_info["response"]

            status = data.get("status", "")
            metodo = data.get("payment_method_id", "")
            pedido_id = data.get("external_reference")

            try:
                
                pedido = Pedido.objects.get(id=pedido_id)

                Pagamento.objects.create(
                    pedido=pedido,
                    status_pagamento=status,
                    metodo_de_pagamento=metodo,
                    data_pagamento=timezone.now()
                )

                return JsonResponse({"mensagem": "Pagamento registrado com sucesso!"}, status=201)

            except Pedido.DoesNotExist:
                return JsonResponse({"erro": "Pedido não encontrado"}, status=404)

    return JsonResponse({"mensagem": "Requisição inválida"}, status=400)


