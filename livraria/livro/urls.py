
from django.urls import path
from livraria.livro.views import livro_view
from livraria.livro.views import capa_do_livro_view
from livraria.livro.views import autor_view
from livraria.livro.views import editora_view
from livraria.livro.views import Pedido_views
from livraria.livro.views import ItemPedido_views
from livraria.livro.views import pagamento_views
from livraria.livro.views import enderecoEntrega_views
from livraria.livro.views import ItemPedido_views
from livraria.livro.views import PrecoLivro_views


from livraria.livro.views.pagamento_webhook import webhook_mercado_pago

urlpatterns = [
    path('listar/', livro_view.listar_livros),
    path('<int:pk>/', livro_view.obter_livro),
    path('criar/', livro_view.criar_livro),
    path('<int:pk>/atualizar/', livro_view.atualizar_livro),
    path('<int:pk>/deletar/', livro_view.deletar_livro),

    # Cadastro das capas
     path('criarCapa/', capa_do_livro_view.criar_capa),
     path('<int:livro_id>/update/', capa_do_livro_view.atualizar_capa),

    # cadastros dos dados do Autor
     path('cadastrar/', autor_view.cadastro_do_autor),

    # cadastros dos dados da Editora
     path('cadastro/', editora_view.cadastro_da_editora),

    path('livro/<int:livro_id>/', capa_do_livro_view.buscar_capa_por_livro),  # 👈 Aqui está o endpoint que você quer

    path('mostrar/', editora_view.obterTodasEditoras),
    path('exibir/', autor_view.getAllAutores),

    path('getAll_Pedidos/', Pedido_views.getAll_Pedidos),
    path('registrar_pedidos/', Pedido_views.cadastro_de_pedidos),

    path('obterItens/', ItemPedido_views.getAll_itens),
    path('registrar_itens/', ItemPedido_views.cadastro_dos_itens),
    path('registrar_pagamentos/', pagamento_views.registrar_pagamento),
    path('listar_pagamentos/', pagamento_views.listar_pagamentos),
    path('registrarEndereco/', enderecoEntrega_views.registrar_endereco),
    path('listarEnderecos/', enderecoEntrega_views.listar_enderecos),
    path("itensPedido/", ItemPedido_views.cadastro_dos_itens),
    path("cadastrarPrecos/", PrecoLivro_views.cadastrar_preco_livro),
    path("listarPrecosDosLivros/", PrecoLivro_views.listar_precos_livros),
    path('<int:livro_id>/precoLivro/', PrecoLivro_views.buscar_preco_livro_view),

    path("webhookPagamento/", webhook_mercado_pago),



   
    

  
  
]

