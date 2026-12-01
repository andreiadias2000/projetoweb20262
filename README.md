# NovaBreeze Móveis — projeto web

## Como executar
1. Extraia a pasta do projeto.
2. Abra a pasta `projetoweb20262` no VS Code.
3. Abra o arquivo `index.html` com a extensão Live Server (ou sirva a pasta com um servidor local).

## Bibliotecas
- Bootstrap 5.3.3 via CDN
- Bootstrap Icons 1.11.3 via CDN
- CSS próprio com Flexbox e media queries (abordagem mobile first)

## Funcionalidades adicionadas
- Logos transparentes em `imagens/logo-novabreeze-horizontal.webp` e `imagens/logo-novabreeze-vertical.webp`.
- Navegação mobile com botão de abrir/fechar.
- Layout adaptável para celular, tablet e desktop.
- Área de avaliações com comentários e notas.
- Seção de login, cadastro e perfil demonstrativo.
- Ícones Bootstrap em navegação e ações.

## Observação sobre autenticação e avaliações
Esta entrega é um protótipo front-end. Login/cadastro e envio de avaliações funcionam como demonstração no navegador, sem criar contas reais, persistir senhas ou enviar dados para servidor. Para produção, integrar uma API/backend, banco de dados, autenticação segura e moderação de avaliações.

## Revisão de interface
- Tipografia única Urbanist via Google Fonts (pesos 400, 500, 600 e 700); fallback genérico sans-serif.
- Catálogo mobile first com Flexbox, 1/2/3 colunas e filtros acima dos produtos até 991px.
- Fotos locais e referências ilustrativas do Pexels. As novas imagens são carregadas por URL externa; se falharem, é exibido um link para a fonte.
- O menu abre/fecha mesmo sem a biblioteca de ícones; a faixa de preço atualiza o valor apresentado. A filtragem/ordenação do catálogo permanece demonstrativa, sem backend.
- O ZIP não inclui `.git`: copie os arquivos para o repositório local preservando a pasta `.git` original. Exclua também `wiframe/` e `anotacoes.txt` da cópia local.
- Os ícones sociais apontam para as páginas iniciais das redes; substitua pelos perfis oficiais quando existirem.

## Fontes das novas imagens ilustrativas

Licença: https://www.pexels.com/license/ (uso ilustrativo; não representa fotografias do estoque da loja).

- Categoria Iluminação — Pușcaș Adryan: https://www.pexels.com/photo/modern-wooden-desk-lamp-with-minimalist-design-38986382/
- Categoria Acessórios — alleksana: https://www.pexels.com/photo/decorative-vase-and-accessories-7670689/
- Ambiente corporativo e recepção NOVABREEZE — Sydney Sang: https://www.pexels.com/photo/modern-lobby-with-brown-leather-sofa-and-decor-29394580/
- Mesa de Escritório / Varanda — Leticia Curvelo: https://www.pexels.com/photo/cozy-minimalist-home-office-with-wooden-desk-28668434/
- Luminária LED — Oscar Sánchez: https://www.pexels.com/photo/office-space-with-laptop-on-the-desk-11784437/
- Apoio para Pés — Lena Eggler: https://www.pexels.com/photo/minimalist-boucle-seat-with-book-27495833/
- Suporte para Monitor / Ombrelone — Alpha En: https://www.pexels.com/photo/modern-workspace-with-keyboard-and-mouse-31726724/
- Kit Teclado e Mouse / Acessórios — minhphuc .workspace: https://www.pexels.com/photo/a-desk-with-a-keyboard-and-mouse-on-it-28228014/
