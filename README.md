# NovaBreeze Móveis — V4, versão acadêmica

Protótipo de e-commerce responsivo para a disciplina de Desenvolvimento Web para Dispositivos Móveis. O projeto evolui a V3 do repositório `projetoweb20262`, preservando os logos transparentes, a fonte Urbanist, as cores verde-oliva e as seções de navegação. O objetivo é demonstrar Web Standards, HTML5, CSS3, responsividade e interatividade front-end, não operar uma loja real.

## Execução

1. Extraia o ZIP e abra a pasta `projetoweb20262` no VS Code.
2. Abra `index.html` com a extensão Live Server. Alternativamente, execute `python -m http.server 8000` na raiz e visite `http://localhost:8000/`.
3. Use o Google Chrome; abra as ferramentas de desenvolvimento (`F12`) para testar o modo responsivo.
4. Bootstrap, ícones e fotos locais estão no projeto. A fonte Urbanist e oito fotos do Pexels dependem de internet; em falha, há fonte alternativa genérica e mensagens de foto indisponível. Recomenda-se conexão durante a apresentação.

## Estrutura

```text
projetoweb20262/
├── index.html             # HTML5 semântico, seções, formulários e componentes
├── css/style.css          # Estilos próprios, Mobile First, sem CSS inline
├── js/app.js              # Interações, validação e estado local
├── imagens/
│   ├── logos/             # Identidade visual transparente
│   ├── produtos/          # Imagens ilustrativas e variantes menores
│   └── ambientes/         # Banner, categorias e galeria
├── vendor/                # Bootstrap, Bootstrap Icons e avisos de licença
├── docs/
│   ├── requisitos.md      # Matriz de atendimento e funcionalidades
│   ├── testes.md          # Evidências e roteiro de validação oficial
│   └── imagens.md         # Fontes e limitações das fotografias
└── README.md
```

## Tecnologias e recursos

- HTML5: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `figcaption`, `footer`, `fieldset`, `legend`, links e âncoras. Título principal `h1`, descrição e viewport. Não há tabelas, frames ou templates prontos.
- CSS próprio: Flexbox, Grid, layout fluido, media queries `min-width` em 540, 768, 992 e 1200 px, variáveis CSS, gradientes, múltiplos backgrounds, sombras, transições, transformações, keyframes e suporte a movimento reduzido.
- Google Fonts: Urbanist (400, 500, 600, 700), única família de texto externa.
- Bootstrap **5.3.6**, CSS e JS bundle locais (MIT): Carousel, Collapse, Accordion, Modal, Tab, Toast, botões, formulários, cards e utilitários. A versão foi alterada da 5.3.3 para a cópia local disponível, para permitir demonstração offline.
- Bootstrap Icons: fonte/CSS local distribuída junto ao ambiente de desenvolvimento (versão exata não identificada; classes utilizadas conferidas). O símbolo X é representado por `𝕏` em texto. Não há jQuery nem Flatpickr: o calendário é implementação própria, com campo nativo `date` como alternativa.
- JavaScript puro: eventos, funções, DOM, delegação de eventos, filtros, busca, ordenação, carrinho, favoritos, avaliações, perfil, date picker, validação e tratamento de imagens.

## Funcionalidades e roteiro de demonstração

1. Abra o menu no modo mobile, navegue e verifique o fechamento automático.
2. Use setas, indicadores e reprodução/pausa no carrossel de três imagens.
3. No catálogo de 16 itens, pesquise, selecione categoria/material, ajuste o preço, ordene e limpe os filtros.
4. Abra detalhes de dois produtos diferentes; confira foto, nome, preço e descrição; abra as especificações no accordion.
5. Salve um favorito, abra a seção e remova-o; adicione um produto ao carrinho, altere quantidades e observe o subtotal e notificações.
6. Envie uma avaliação demonstrativa e confira a média do produto. Recarregue para verificar a persistência local.
7. Abra uma imagem da galeria e navegue com setas ou teclado; feche com Esc.
8. Use login/cadastro demonstrativo com dados fictícios e senha inventada. O perfil é apenas da sessão e não autentica ninguém. Simule a finalização do carrinho e saia da conta.
9. Na seção Contato, abra o calendário, selecione uma data válida e experimente telefone incorreto antes do envio simulado. São oito campos (nome, e-mail, telefone, ambiente, data, assunto, mensagem, checkbox).

## Limitações e privacidade

- Não existe backend, banco de dados, autenticação real, envio de mensagem, cálculo de frete, cobrança ou pedidos reais. Os valores, materiais, contatos e fotos são exemplos do protótipo, não uma oferta comercial. Favoritos, carrinho e avaliações são mantidos no `localStorage` do navegador, com fallback em memória se indisponível. Não use dados pessoais reais em avaliações; senhas/e-mails do login não são armazenados nem enviados. Avaliações não têm selo de compra verificada e iniciam vazias; a média é calculada com base nos comentários adicionados.
- Os links de redes sociais abrem as páginas iniciais, pois não foram fornecidos perfis oficiais. O mapa foi substituído por um link externo, evitando `iframe`.
- As fotos originais do repositório são mantidas como ilustrativas; sua origem/licença comercial não foi comprovada. Consulte `docs/imagens.md`.
- Validação oficial W3C ainda pendente: o ambiente de execução não consegue resolver os endereços dos validadores nem carregar recursos externos. Não há selo de aprovação oficial ou capturas simuladas. Consulte `docs/testes.md`.

## GitHub

O ZIP não contém `.git`. Na pasta original, confira alterações pendentes, faça backup, selecione `art-branch`, sincronize a branch se necessário e copie a nova estrutura. Remova os antigos `style.css` e `app.js` da raiz, o diretório de wireframes e anotações, se ainda existirem, e os arquivos antigos de imagens agora movidos às subpastas. Não apague `.git`. Use `git status`, `git add -A`, revise `git diff --cached --stat`, faça commit e `git push origin art-branch`. Nenhum commit ou push foi realizado nesta entrega.
