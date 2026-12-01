# ALTIVA — Site institucional

Site de apresentação da **ALTIVA**, empresa de gestão empresarial, processos comerciais e transformação digital de Campo Mourão – PR.

> ALTIVA. Gestão, estratégia e tecnologia para empresas que querem evoluir.

## Sobre o projeto

Página única com visual escuro, tipografia grande e as cores da marca, pensada para passar solidez e respeito. As referências de estilo foram [Assessor Alpha](https://assessorialpha.com/), [V4 Company](https://www.v4company.com/) e [Brightscout](https://www.brightscout.com/).

Seções, na ordem:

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
└── README.md
```

Não há dependências nem etapa de build: é HTML, CSS e JavaScript puro.

## Como rodar localmente

Dentro da pasta do projeto:

```bash
python3 -m http.server 5600
```

Depois abra http://localhost:5600 no navegador.

## Formulário de contato

O formulário não envia e-mail: ele monta uma mensagem com nome, empresa, segmento e desafio e abre o WhatsApp. O número fica na constante `WHATSAPP` no início de [`script.js`](script.js) (só dígitos, com DDI e DDD).

## Deploy

Hospedado na [Vercel](https://vercel.com) como site estático (projeto `altiva-site`).

🔗 **Site no ar:** https://altiva-site-delta.vercel.app

Código no GitHub: [Felipe-Antonelli/Altiva-site](https://github.com/Felipe-Antonelli/Altiva-site). Com o repositório ligado ao projeto na Vercel, cada push na `main` publica o site automaticamente.

## Pendências

- [ ] **Logo vetorial oficial** (se o designer tiver o arquivo com as dobras da fita)
- [ ] **Contatos extras:** e-mail, Instagram e LinkedIn no rodapé
- [ ] **Domínio próprio** apontando para a Vercel
- [x] **Repositório no GitHub**
- [ ] **Ligar o repositório à Vercel** (botão *Connect Git* no projeto `altiva-site`)
