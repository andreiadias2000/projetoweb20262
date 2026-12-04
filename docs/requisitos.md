# Matriz de requisitos acadêmicos

| Critério | Evidência na V4 |
|---|---|
| 8 páginas ou seções | Início, Categorias, Destaques, Produtos, Sobre, Favoritos, Carrinho, Login e Contato; 9 seções mesmo excluindo Galeria |
| Galeria de fotos adicional | Galeria de Ambientes, 4 imagens com lightbox |
| Formulário com 8 elementos | Contato: 5 inputs (nome, email, tel, date, assunto), 1 select, 1 textarea, 1 checkbox |
| Menu responsivo | Flexbox e Bootstrap Collapse; botão 44 px e navegação por âncoras |
| Fontes externas | Urbanist, Google Fonts |
| Otimização | WebP, redução de tamanho, 25 imagens com srcset, width/height, lazy loading, decoding async, scripts defer, dependências locais |
| HTML5 e semântica | Sectioning tags, headings, navegação, figures, formulário e metadados; sem tabelas ou frames |
| CSS3 | Flexbox, Grid, media queries min-width, layout fluido, sombras, gradientes, backgrounds, animações e transições |
| Web Standards | HTML/CSS/JS separados, sem estilos inline nos arquivos próprios, indentação consistente, organização de assets |
| Validação de campos | HTML5 required, minlength, maxlength, type, pattern, min/max; JS trim, reportValidity, setCustomValidity e datas |
| Documentação | README, matriz, fontes e testes |
| Validação oficial HTML/CSS | PENDENTE de submissão aos validadores W3C. Inspeção estática não substitui certificado oficial. |
| Chrome e responsividade | Teste em Chromium com conteúdo local injetado devido à política de navegação; validar no Chrome real antes de entregar |

## Componentes e funcionalidades JavaScript (mais de cinco)

| Recurso | Tecnologia | Onde demonstrar |
|---|---|---|
| Carousel | Bootstrap Carousel | Banner inicial, setas, indicadores, play/pause |
| Menu colapsável | Bootstrap Collapse | Cabeçalho mobile |
| Accordion | Bootstrap Collapse/Accordion | Especificações no modal de detalhes |
| Modal/lightbox | Bootstrap Modal + JS | Detalhes individuais e galeria com navegação |
| Abas | Bootstrap Tab | Login e cadastro |
| Toast | Bootstrap Toast | Carrinho, favoritos, validações e perfil |
| Date picker | JavaScript próprio + input date | Calendário no formulário de contato |
| Filtros e ordenação | JS próprio | Catálogo, preço, categorias, materiais |
| Busca | JS próprio | Campo de busca e atualização de resultados |
| Carrinho | JS próprio, localStorage | Quantidades, remoção, subtotal, finalização simulada |
| Favoritos | JS próprio, localStorage | Adicionar/remover/ordenar |
| Avaliações | JS próprio, localStorage | Comentários individuais e média dinâmica |
| Perfil | JS próprio | Sessão demonstrativa, cadastro/login e logout |
| Erro de imagem | JS, evento error | Mensagem e link de fonte quando possível |

O Accordion usa o mesmo plugin Collapse; mesmo sem contá-lo separadamente há cinco APIs Bootstrap distintas (Carousel, Collapse, Modal, Tab e Toast), além de funcionalidades JS próprias.

## Classes Bootstrap

- Componentes: `carousel`, `carousel-item`, `carousel-indicators`, `collapse`, `accordion`, `accordion-button`, `modal`, `modal-dialog-scrollable`, `nav-tabs`, `tab-pane`, `toast`, `card`, `card-body`.
- Formulários e botões: `form-control`, `form-select`, `form-check`, `form-range`, `btn`, `btn-primary`, `btn-outline-primary`, `btn-outline-secondary`, `btn-outline-light`, `btn-close`.
- Utilitários: `d-grid`, `d-flex`, `d-inline-flex`, `gap-2`, `w-100`, `mt-3`, `my-3`, `rounded-circle`, `align-items-center`, `justify-content-center`, `position-fixed`, `bottom-0`, `end-0`, `visually-hidden`, `visually-hidden-focusable`.

A composição estrutural é própria; não há template Bootstrap pronto. A folha `css/style.css` controla o layout responsivo e a personalização da identidade visual. O Bootstrap Icons fornece a iconografia de navegação, busca, carrinho, favoritos, filtros, calendário, redes sociais, contato e demais ações. O X é um símbolo textual.

## JavaScript — fundamentos utilizados

Eventos `click`, `input`, `change`, `submit`, `blur`, `focusin`, `keydown`, `error`, `DOMContentLoaded` e eventos Bootstrap. Funções reutilizáveis, arrays, Map, objetos, filtros e ordenação, `querySelector`, `querySelectorAll`, `createElement`, `textContent`, `classList`, `setAttribute`, `replaceChildren`, `append`, `preventDefault`, `JSON`, `Intl.NumberFormat`, `localStorage` e delegação de eventos. Dados fornecidos pelo usuário são inseridos via `textContent`, sem interpolação HTML. Os valores de compra são mantidos em centavos.

Áudio/vídeo e jQuery não foram acrescentados: o enunciado pede vários recursos, não obriga cada um; não há material audiovisual fornecido. O protótipo mantém a proposta exclusivamente front-end.
