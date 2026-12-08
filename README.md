NovaBreeze Móveis

É um projéto acadêmico de e-commerce de móveis, decoração e ambientes. O objetivo é simular a experiência de uma loja virtual, demonstrando HTML5, CSS3, Web Standards, design responsivo e JavaScript. Não se trata de uma loja operacional: não há API, servidor de aplicação, banco de dados, pagamento ou autentição verdadeira.

Tecnologias e recursos:

- HTML5: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `figcaption`, `footer`, `fieldset`, `legend`, links e âncoras. Título principal `h1`, descrição e viewport. Não há tabelas, frames ou templates prontos.
- CSS próprio: Flexbox, Grid, layout fluido, media queries `min-width` em 540, 768, 992 e 1200 px, variáveis CSS, gradientes, múltiplos backgrounds, sombras, transições, transformações, keyframes e suporte a movimento reduzido.
- Google Fonts: Urbanist (400, 500, 600, 700), única família de texto externa.
- Bootstrap **5.3.6**, CSS e JS bundle locais (MIT): Carousel, Collapse, Accordion, Modal, Tab, Toast, botões, formulários, cards e utilitários. A versão foi alterada da 5.3.3 para a cópia local disponível, para permitir demonstração offline.
- Bootstrap Icons: fonte/CSS local distribuída junto ao ambiente de desenvolvimento (versão exata não identificada; classes utilizadas conferidas). O símbolo X é representado por `𝕏` em texto. Não há jQuery nem Flatpickr: o calendário é implementação própria, com campo nativo `date` como alternativa.
- JavaScript puro: eventos, funções, DOM, delegação de eventos, filtros, busca, ordenação, carrinho, favoritos, avaliações, perfil, date picker, validação e tratamento de imagens.

Funcionalidades e roteiro de demonstração:

1. Abra o menu no modo mobile, navegue e verifique o fechamento automático.
2. Use setas, indicadores e reprodução/pausa no carrossel de três imagens.
3. No catálogo de 16 itens, pesquise, selecione categoria/material, ajuste o preço, ordene e limpe os filtros.
4. Abra detalhes de dois produtos diferentes; confira foto, nome, preço e descrição; abra as especificações no accordion.
5. Salve um favorito, abra a seção e remova-o; adicione um produto ao carrinho, altere quantidades e observe o subtotal e notificações.
6. Envie uma avaliação demonstrativa e confira a média do produto. Recarregue para verificar a persistência local.
7. Abra uma imagem da galeria e navegue com setas ou teclado; feche com Esc.
8. Use login/cadastro demonstrativo com dados fictícios e senha inventada. O perfil é apenas da sessão e não autentica ninguém. Simule a finalização do carrinho e saia da conta.
9. Na seção Contato, abra o calendário, selecione uma data válida e experimente telefone incorreto antes do envio simulado. São oito campos (nome, e-mail, telefone, ambiente, data, assunto, mensagem, checkbox).

Limitações e privacidade:

- Não existe backend, banco de dados, autenticação real, envio de mensagem, cálculo de frete, cobrança ou pedidos reais. Os valores, materiais, contatos e fotos são exemplos do protótipo, não uma oferta comercial. Favoritos, carrinho e avaliações são mantidos no `localStorage` do navegador, com fallback em memória se indisponível. Não use dados pessoais reais em avaliações; senhas/e-mails do login não são armazenados nem enviados. Avaliações não têm selo de compra verificada e iniciam vazias; a média é calculada com base nos comentários adicionados.
- Os links de redes sociais abrem as páginas iniciais, pois não foram fornecidos perfis oficiais. O mapa foi substituído por um link externo, evitando `iframe`.
- As fotos originais do repositório são mantidas como ilustrativas; sua origem/licença comercial não foi comprovada.


