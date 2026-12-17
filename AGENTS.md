# Casa Fátima

Site estático em HTML, CSS e JS puro, publicado na Vercel a cada push na `main`.
Vitrine de produtos artesanais; o pedido é enviado pelo WhatsApp, sem checkout nem pagamento no site.

## Público

Mulheres de 40+ anos, acessando quase sempre pelo celular, muitas vezes por um link recebido no WhatsApp ou no Instagram.

- Mobile-first: projete e teste primeiro em ~375px de largura; desktop só não pode quebrar.
- Texto de 17 a 18px, nada abaixo de 15px, alto contraste.
- Botões grandes, com texto claro; nada de ícone sozinho sem legenda.
- Páginas leves: muitas abrem pelo 4G.

## Regras

- Não crie `package.json` nem etapa de build: o deploy quebra (a Vercel passa a procurar uma pasta `public`).
- Os dados dos produtos ficam só em `produtos.js`.
- O número do WhatsApp está em `produtos.js` e também nos links do `index.html`.
- O domínio `casa-fatima.vercel.app` aparece no `index.html` (canonical e og:image); atualize se mudar.
- Não invente preços, sabores, depoimentos ou alegações de saúde. O que não foi informado fica "sob consulta".
- As imagens atuais são ilustrações; o site avisa isso aos clientes.
- Textos em português do Brasil, simples e diretos.
- Commits com o e-mail pessoal configurado no repositório, nunca o do trabalho.

## Futuro

Quando houver fotos reais ou cerca de 10 produtos, migrar para Astro, ainda estático, e redesenhar junto:

- Dezenas de produtos em 3 a 6 categorias, com uma página por produto e por categoria.
- Cada produto numa pasta, com um arquivo de dados e as fotos ao lado; vídeos fora do Git.
- O dono do repositório cadastra os produtos e tira as fotos: sem CMS, banco de dados ou backend.
- Manter a identidade (framboesa, listras, fonte Caprasimo, foto da Fátima), mas com fundo neutro atrás das fotos reais.
