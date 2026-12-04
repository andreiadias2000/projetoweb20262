# Testes e validação — V4

## Testes realizados em 04/12/2026

- Verificação estática do HTML: identificadores únicos, destinos das âncoras, labels e oito campos do formulário, referências locais e variantes `srcset`, atributos de imagens, ausência de CSS inline, frames, tabelas e aninhamento botão/link.
- CSS próprio: tokenização e leitura das declarações/regras com tinycss2; não é equivalente à validação semântica W3C.
- JavaScript: `node --check js/app.js` sem erro.
- Chromium headless: viewport de 320, 360, 390, 540, 768, 991, 992, 1200 e 1440 px; nenhum overflow horizontal detectado e textos dos filtros contidos.
- Interações: menu, carrossel, busca, filtros, ordenação, modal individual, accordion, toast, carrinho, favoritos, avaliações, lightbox, calendário, abas, perfil, checkout e validação de contato.

### Método e limitações dos testes de navegador

A política do ambiente bloqueou navegação para `localhost`, `file://` e origem de teste. Para exercitar a versão entregue, HTML, CSS, JS e imagens locais foram carregados diretamente no Chromium em uma página de teste, sem alterar os arquivos distribuídos. Recursos externos foram omitidos/simulados como indisponíveis. A persistência foi testada com um substituto em memória da interface `localStorage` durante o recarregamento simulado, não com armazenamento real de uma origem HTTP. É necessário repetir os testes via Live Server no Chrome com internet, confirmar fonte e fotos externas e conferir persistência real após fechar e reabrir a página. Nenhuma captura W3C foi produzida.

## Log dos testes

```text
STATIC: IDs únicos, âncoras, labels, imagens locais, 8 campos, CSS tokenizado; sem CSS inline ou frames.
VIEWPORT 320: sem overflow horizontal; filtros contidos
VIEWPORT 360: sem overflow horizontal; filtros contidos
VIEWPORT 390: sem overflow horizontal; filtros contidos
VIEWPORT 540: sem overflow horizontal; filtros contidos
VIEWPORT 768: sem overflow horizontal; filtros contidos
VIEWPORT 991: sem overflow horizontal; filtros contidos
VIEWPORT 992: sem overflow horizontal; filtros contidos
VIEWPORT 1200: sem overflow horizontal; filtros contidos
VIEWPORT 1440: sem overflow horizontal; filtros contidos
MENU: abre e fecha
CAROUSEL: avançar e play/pause
CATÁLOGO: busca, categoria, reset e ordenação
MODAL: detalhes, accordion, quantidade, toast e avaliação
PERSISTÊNCIA: favoritos, carrinho e avaliações após reload; quantidade e remoção
LIGHTBOX: ampliação, próxima/anterior e Escape
PERFIL: abas, cadastro demo, checkout demo, logout
CONTATO: date picker, telefone inválido/válido, envio simulado
JS: nenhum pageerror nos testes
```

## Validação oficial W3C — pendente

A tentativa de conexão aos validadores falhou por restrição de DNS/rede; não foi possível enviar os arquivos. O código foi revisado e não contém os problemas HTML identificados na V3 (botão dentro de link, iframe com atributos obsoletos, âncoras inexistentes, estilos inline), mas a aprovação oficial ainda não está comprovada.

1. Abra https://validator.w3.org/nu/ e escolha **File upload**. Selecione `index.html`, execute a verificação e corrija eventuais erros. Salve uma captura real do resultado como `docs/validacao-html.png`.
2. Abra https://jigsaw.w3.org/css-validator/ e selecione **By file upload**. Envie `css/style.css` (perfil CSS3/atual), execute e salve o resultado como `docs/validacao-css.png`. Leia os avisos sobre recursos modernos. Se solicitado, valide também os arquivos externos de `vendor/` separadamente; bibliotecas minificadas são código de terceiros, não confundir seus avisos com o CSS próprio.
3. Abra o projeto pelo Live Server em Chrome e repita o roteiro do README com internet, inclusive a persistência real, e confira o console. Faça capturas no modo responsivo.

Não apresente este log como selo W3C. Os dois validadores são independentes e a comprovação oficial é condição para declarar conformidade completa.
