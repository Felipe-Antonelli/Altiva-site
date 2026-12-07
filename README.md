# ALTIVA — Site institucional

Site de apresentação da **ALTIVA**, empresa de gestão empresarial, processos comerciais e transformação digital de Campo Mourão – PR.

> ALTIVA. Gestão, estratégia e tecnologia para empresas que querem evoluir.

## Sobre o projeto

Página única com visual escuro, tipografia grande e as cores da marca, pensada para passar solidez e respeito. As referências de estilo foram [Assessor Alpha](https://assessorialpha.com/), [V4 Company](https://www.v4company.com/) e [Brightscout](https://www.brightscout.com/).

Seções, na ordem:

0. **Abertura animada:** ícones que se juntam e formam a logo sobre um fundo de tecido vermelho (cerca de 4 s). Sai em cortina e o título do topo entra palavra por palavra. Dá para pular pelo botão no canto ou com Esc
1. **Abertura (hero):** chamada principal, logo ao fundo e botões para o diagnóstico
2. **Faixa animada** com as frentes de atuação
3. **Quem somos:** história, fundação (07.08.2026), 3 sócios fundadores e base em Campo Mourão
4. **O que fazemos:** os três pilares (Gestão empresarial, Processos comerciais, Transformação digital)
5. **O problema que resolvemos:** os cinco obstáculos ao crescimento
6. **Como trabalhamos:** Diagnóstico → Estruturação → Crescimento
7. **Nossa visão:** Campo Mourão → Paraná → Brasil, começando pelo setor automotivo
8. **No que acreditamos:** princípios, qualidade e estrutura "antes de" resultados, quantidade e expansão
9. **Contato:** formulário que abre o WhatsApp com a mensagem já preenchida

O layout é responsivo: no celular o menu vira um botão e as seções ficam em uma coluna. As animações respeitam a opção de "reduzir movimento" do sistema.

## Paleta de cores

| Nome         | Hex       | Uso principal                               |
|--------------|-----------|---------------------------------------------|
| Cotton White | `#EDEBDD` | Textos sobre fundo escuro, seções claras    |
| Cherry Red   | `#810100` | Botões, faixa animada, seção de crenças     |
| Deep Maroon  | `#630000` | Seção do problema, brilho da abertura       |
| Noir Black   | `#1B1717` | Fundo principal                             |

As cores ficam como variáveis no início de [`styles.css`](styles.css).

Fontes (Google Fonts): [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) nos textos e títulos e [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) em itálico nas palavras de destaque.

## Logo

| Arquivo                         | Uso                                                  |
|---------------------------------|------------------------------------------------------|
| `assets/logo-original.png`      | Logo original (creme sobre fundo vinho)              |
| `assets/altiva-mark.svg`        | Símbolo creme em SVG (topo, abertura, rodapé)        |
| `assets/altiva-mark-cherry.svg` | Símbolo vermelho em SVG (ícone da aba)               |

Os SVGs foram vetorizados a partir da logo original e ficam nítidos em qualquer tamanho. Eles reproduzem a silhueta do símbolo, sem as dobras sombreadas da fita. A marca d'água da seção de crenças usa o mesmo SVG como máscara CSS, pintado com Noir Black.

## Estrutura

```
├── index.html   # conteúdo e estrutura da página
├── styles.css   # visual, cores e responsividade
├── script.js    # menu, animações de entrada e formulário → WhatsApp
├── assets/      # logos
├── altiva-abertura/  # animação de abertura (iframe sobre o site)
└── README.md
```

Não há dependências nem etapa de build: é HTML, CSS e JavaScript puro.

## Como rodar localmente

Dentro da pasta do projeto:

```bash
python3 -m http.server 5600
```

Depois abra http://localhost:5600 no navegador.

## Abertura animada

Fica em `altiva-abertura/`:

- `altiva-iridescence.html`: a animação (WebGL + SVG), sem alterações
- `iniciar.js`: coloca a animação numa camada por cima do site, espera ela e a página terminarem de carregar e então tira a camada. Há um limite de 12 s para nunca travar o acesso
- `incorporar.css`: a camada e a saída em cortina

Quando a abertura termina, o `iniciar.js` dispara o evento `altiva:abertura-fim`, e o `script.js` usa esse evento para começar a entrada do topo. Quem usa "reduzir movimento" no sistema não vê a abertura.

## Logo que acompanha a página

A logo grande do topo é levada pelo `script.js` para um elemento fixo (`.flogo`). Ao rolar, ela viaja girando até o canto inferior direito e vira um selo que fica visível o site inteiro:

- o anel em volta mostra quanto da página já foi lido
- o selo fica vinho nas seções claras e escuro nas demais
- as três peças do "A" se abrem quando o mouse passa por cima, quando a página é rolada rápido ou ao tocar nela no celular
- clicar no selo volta ao topo

O `.hero__logo` no HTML só marca o ponto de partida (tamanho e posição no topo).

## Formulário de contato

O formulário não envia e-mail: ele monta uma mensagem com nome, empresa, segmento e desafio e abre o WhatsApp. O número fica na constante `WHATSAPP` no início de [`script.js`](script.js) (só dígitos, com DDI e DDD).

## Deploy

Hospedado na [Vercel](https://vercel.com) como site estático (projeto `altiva-site`).

🔗 **Site no ar:** https://agencialtiva.com.br (o `www` redireciona para o domínio principal; o endereço da Vercel https://altiva-site-delta.vercel.app continua funcionando)

Domínio registrado no Registro.br, com os servidores DNS da Vercel (`ns1.vercel-dns.com` e `ns2.vercel-dns.com`). O certificado HTTPS é renovado automaticamente pela Vercel.

Código no GitHub: [Felipe-Antonelli/Altiva-site](https://github.com/Felipe-Antonelli/Altiva-site). Com o repositório ligado ao projeto na Vercel, cada push na `main` publica o site automaticamente.

## Pendências

- [ ] **Logo vetorial oficial** (se o designer tiver o arquivo com as dobras da fita)
- [ ] **Contatos extras:** e-mail, Instagram e LinkedIn no rodapé
- [x] **Domínio próprio** (agencialtiva.com.br) apontando para a Vercel
- [x] **Repositório no GitHub**
- [x] **Repositório ligado à Vercel** (publica a cada push na `main`)
