# Rota Brasil – Guia de turismo acessível

Projeto acadêmico de desenvolvimento web (HTML, CSS e JavaScript puros, sem frameworks) que simula um guia de turismo pelo Brasil. O foco é **acessibilidade (WCAG 2.2 AA)**, **usabilidade (heurísticas de Nielsen)** e **escolha consciente de paletas de cores**.

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Estrutura de pastas](#2-estrutura-de-pastas)
3. [Construção passo a passo](#3-construção-passo-a-passo)
4. [Paletas de cores e contraste](#4-paletas-de-cores-e-contraste)
5. [Checklist WCAG aplicado](#5-checklist-wcag-aplicado)
6. [Como adicionar um destino](#6-como-adicionar-um-destino)
7. [Versionamento com GitHub](#7-versionamento-com-github)
8. [Limitações conhecidas](#8-limitações-conhecidas)

## 1. Visão geral

| Requisito | Onde está no projeto |
|---|---|
| Cartões | Seção "Destinos em destaque" (`#destinos`), 10 destinos gerados a partir de `destinos.js` |
| Informações do destino | Janela de detalhes (`<dialog>`): sobre, melhor época, como chegar, duração, clima, o que fazer e dica |
| Opções de hotéis | Dois hotéis reais por destino, na janela de detalhes, com tipo, faixa de preço e comodidades |
| Abas de pesquisa | Painel com abas Destinos / Passeios / Hospedagem no topo (`.search-box`) |
| Seção de contato com formulário | `#contato`, com validação em JavaScript |
| Carrossel | Seção "Galeria de paisagens" (`#galeria`), um slide por destino |
| Imagens | Pasta `img/` (5 fotografias JPEG e 5 ilustrações SVG, todas com texto alternativo) |
| Cartões explicativos | Seção "Como planejar sua viagem" (`#dicas`) |
| Modo escuro/claro | Botão dentro da aba de acessibilidade |
| Rodapé | `<footer class="site-footer">` |
| Página de login | `login.html`, com link para criar conta |
| Criar conta | `cadastro.html` (simulado), com confirmação de senha e link para o login |
| Aba de acessibilidade | Escondida por padrão: só aparece ao clicar no botão "Acessibilidade" do cabeçalho. Tema, alto contraste, fonte A+/A−, reduzir animações e restaurar |

## 2. Estrutura de pastas

```
rota-brasil/
├── index.html        # página inicial
├── login.html        # página de login (simulada)
├── cadastro.html     # página de criar conta (simulada)
├── style.css         # estilos, tokens de cor e temas
├── destinos.js       # dados dos destinos, informações e hotéis
├── script.js         # conteúdo, acessibilidade, abas, filtro, carrossel, formulários
├── README.md
└── img/
    ├── praia.jpg
    ├── chapada.jpg
    ├── amazonia.jpg
    ├── cidade-historica.jpg
    ├── pantanal.jpg
    ├── lencois.svg
    ├── foz.svg
    ├── rio.svg
    ├── salvador.svg
    └── gramado.svg
```

## 3. Construção passo a passo

### Passo 1 – Planejamento
Definição do tema (turismo no Brasil), público (viajantes de todas as idades e habilidades), objetivos (descobrir destinos, filtrar, entrar em contato) e lista de requisitos do enunciado. Escolha das paletas (seção 4).

### Passo 2 – Estrutura semântica em HTML
Em `index.html` foram usados elementos semânticos: `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`. Cada seção possui um `h2` e a hierarquia de títulos não pula níveis. O `lang="pt-BR"` está declarado e há um link **"Pular para o conteúdo"** logo no início.

### Passo 3 – Tokens de design no CSS
Todas as cores ficam em variáveis CSS (`--bg`, `--text`, `--primary`, `--accent`…) no `:root`. Os temas escuro e de alto contraste apenas **redefinem** essas variáveis via atributos `data-theme` e `data-contrast` no `<html>`. Assim, nenhum componente precisa de código específico por tema.

### Passo 4 – Layout responsivo
Flexbox centralizado para os cartões (três por linha em telas largas), CSS Grid para as listas de informação e de hotéis, `clamp()` para títulos fluidos e uma *media query* em 860 px que empilha o hero e o contato. Um `scroll-padding-top` evita que o cabeçalho fixo cubra o título das seções ao usar os links de âncora.

### Passo 5 – Aba de acessibilidade retrátil
O cabeçalho tem um botão **"Acessibilidade"** com `aria-expanded` e `aria-controls`. O painel começa com o atributo `hidden` e só aparece depois do clique; a tecla Esc fecha o painel e devolve o foco ao botão. Dentro dele, botões com `aria-pressed` alternam: modo claro/escuro, alto contraste, aumento/diminuição da fonte (80% a 150%, alterando o tamanho-base do `html`, então tudo que usa `rem` escala) e redução de animações. As escolhas são salvas em `localStorage` e continuam valendo mesmo com o painel fechado. Um pequeno script no `<head>` as aplica antes da primeira pintura, evitando "piscar" de tema. O sistema também respeita `prefers-color-scheme` e `prefers-reduced-motion`. O mesmo painel existe em `login.html` e `cadastro.html`.

### Passo 6 – Abas de pesquisa
Implementadas com o padrão ARIA *Tabs*: `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected` e `aria-controls`. O teclado funciona com ← → Home End. Cada aba tem um formulário que filtra os cartões por `data-*` (nome, região, tipo de experiência, faixa de orçamento). O resultado é anunciado por uma região `aria-live` ("3 destinos encontrados.").

### Passo 7 – Dados e cartões
Todo o conteúdo dos destinos fica em `destinos.js` (um objeto por destino). O `script.js` lê esses dados e cria os cartões e os slides da galeria com `createElement` (sem `innerHTML`). Os atributos `data-nome`, `data-regiao`, `data-exp` e `data-orc` alimentam o filtro. A busca ignora acentos e maiúsculas (`normalize("NFD")`). Cada botão "Ver detalhes e hotéis" tem `aria-label` com o nome do destino, para que leitores de tela diferenciem os dez botões.

### Passo 8 – Janela de detalhes e hotéis
O elemento nativo `<dialog>` (aberto com `showModal()`) mostra as informações completas do destino e dois hotéis. O navegador prende o foco dentro da janela, a tecla Esc fecha e o foco volta ao botão que a abriu. Também fecha pelo botão "Fechar" e ao clicar no fundo escuro. A rolagem da página ao fundo é travada enquanto a janela está aberta.

### Passo 9 – Carrossel acessível
Um slide por destino, com `figure`/`figcaption`, botões anterior/próximo, indicadores e botão **Pausar** (WCAG 2.2.2). A reprodução automática para ao passar o mouse, ao receber foco e quando o usuário prefere movimento reduzido. As setas do teclado também navegam.

### Passo 10 – Cartões explicativos
Três cartões numerados com dicas de planejamento (época, orçamento, viagem consciente), cada um com cor de borda distinta, mas sem depender só da cor para transmitir informação.

### Passo 11 – Formulário de contato
Campos com `<label>` visível, `autocomplete`, mensagens de erro associadas por `aria-describedby`, `aria-invalid` ao falhar e foco movido ao primeiro erro. A validação roda no `submit` com `novalidate`, para que as mensagens sejam em português e estilizadas. Há caixa de aceite (LGPD) e mensagem de sucesso em `role="status"`.

### Passo 12 – Login e criar conta
`login.html` reutiliza os estilos, tem botão "Mostrar/Ocultar senha" (com `aria-label` que muda junto com o texto) e validação equivalente. Logo abaixo do formulário há a pergunta "Ainda não tem uma conta?" com o botão **Criar conta**, que leva a `cadastro.html`. O cadastro pede nome, e-mail, senha (mínimo de 8 caracteres, com letras e números), confirmação de senha e aceite dos termos; ao concluir, redireciona ao login. Na página de cadastro há o caminho de volta ("Já tem uma conta? Entrar"). **A autenticação e o cadastro são apenas simulados** no navegador: nada é enviado ou guardado, e a senha nunca é armazenada. Um sistema real exigiria servidor, HTTPS e armazenamento seguro de senhas.

### Passo 13 – Rodapé
Três colunas: sobre o projeto, navegação e nota de acessibilidade.

### Passo 14 – Testes e análise de contraste
Razões de contraste calculadas pela fórmula de luminância relativa da WCAG para todos os pares texto/fundo (seção 4). Na primeira análise, a borda dos campos de formulário não atingia 3:1; foi criada a variável `--border-ui` e o problema foi corrigido. A mensagem de sucesso dos formulários também ganhou cor própria no alto contraste (texto preto sobre o verde `#00ff7f`, 15,61:1). Também foram verificados: navegação só por teclado, zoom de 200%, leitura de títulos e ordem de foco.

## 4. Paletas de cores e contraste

As razões abaixo são do texto ou componente contra o fundo da página.

| Papel | Claro | Escuro |
|---|---|---|
| Fundo | `#FFFFFF` | `#0D1815` |
| Superfície | `#F2F7F4` | `#14231F` |
| Texto | `#12201B` (16,82:1) | `#EEF5F2` (16,38:1) |
| Texto secundário | `#3D4C46` (9,05:1) | `#AABDB5` (9,20:1) |
| Primária (verde-floresta) | `#0B5D4B` (7,83:1) | `#5EE0B4` (11,05:1) |
| Destaque (âmbar escuro / âmbar) | `#8A3B00` (7,76:1) | `#FFC94D` (11,84:1) |
| Verde natureza | `#14532D` (9,11:1) | `#7AE8B0` (12,08:1) |
| Borda de componentes | `#5B6E66` (5,43:1) | `#7F9990` (5,92:1) |
| Foco | `#5B21B6` (8,98:1) | `#FFD84D` (13,10:1) |

Razão mínima exigida pela WCAG 2.2 nível AA: **4,5:1** para texto normal, **3:1** para texto grande e componentes de interface.

## 5. Checklist WCAG aplicado

- 1.1.1 Conteúdo não textual: todas as imagens têm `alt` descritivo (as ilustrações SVG dizem que são ilustrações).
- 1.3.1 Informação e relações: HTML semântico, `label` ligado a `input`, listas de definição (`dl`) nas informações do destino.
- 1.4.1 Uso de cor: erros trazem texto, não apenas cor.
- 1.4.3 Contraste mínimo e 1.4.11 Contraste não textual: ver seção 4.
- 1.4.4 Redimensionar texto: fonte em `rem`, botões A+/A−, funciona a 200%.
- 2.1.1 Teclado: tudo operável por teclado, inclusive a janela de detalhes e o painel de acessibilidade.
- 2.2.2 Pausar, parar, ocultar: botão de pausa no carrossel.
- 2.3.3 Animação a partir de interações: opção "Reduzir animações" (inclusive na rolagem suave feita por JavaScript).
- 2.4.1 Ignorar blocos: link "Pular para o conteúdo".
- 2.4.7 Foco visível: contorno de 3 px com cor própria por tema.
- 2.5.3 Rótulo no nome: o `aria-label` dos botões "Ver detalhes e hotéis" começa com o texto visível.
- 2.5.8 Tamanho do alvo: botões com no mínimo 44 × 44 px.
- 3.1.1 Idioma da página: `lang="pt-BR"`.
- 3.3.1 / 3.3.2 Identificação de erros e rótulos: mensagens específicas e rótulos visíveis.
- 4.1.2 Nome, função, valor: ARIA nas abas, no carrossel, no painel retrátil e nos botões alternáveis.

Esta lista é uma autoavaliação. Uma conformidade completa exige testes com leitores de tela (NVDA, VoiceOver) e com pessoas usuárias.

## 6. Como adicionar um destino

1. Salve a imagem na pasta `img/` (JPG, PNG ou SVG).
2. Abra `destinos.js`, copie um bloco `{ ... }` existente para o fim da lista e troque os textos. Os campos estão explicados no comentário no topo do arquivo.
3. Mantenha `regiao`, `exp` e `orc` com os valores aceitos pelos filtros (por exemplo, `"Sul"`, `"natureza"` e `"$$"`).
4. Abra `index.html` no navegador: o cartão, o slide da galeria e a janela de detalhes são criados automaticamente.

## 7. Versionamento com GitHub

Histórico inicial do projeto:

```bash
git init
git add index.html && git commit -m "feat: estrutura semântica da página inicial"
git add style.css && git commit -m "feat: tokens de cor e tema claro/escuro"
git add script.js img && git commit -m "feat: abas, filtro, carrossel e acessibilidade"
git add login.html && git commit -m "feat: página de login"
git add README.md && git commit -m "docs: README e análise de contraste"
git branch -M main
git remote add origin https://github.com/Jp-abs/rota-brasil.git
git push -u origin main
```

Atualização com mais destinos, hotéis, cadastro e painel de acessibilidade retrátil:

```bash
git checkout -b feat/mais-destinos
git add destinos.js img index.html login.html cadastro.html script.js style.css
git commit -m "feat: mais destinos, hotéis, cadastro e painel de acessibilidade retrátil"
git add README.md && git commit -m "docs: atualiza README"
git push -u origin feat/mais-destinos
```

Depois, abra um *pull request* no GitHub e faça o *merge* na `main`.

## 8. Limitações conhecidas

- As cinco fotografias originais foram fornecidas pelo autor apenas para fins educacionais. Antes de uso público, é preciso confirmar a origem e a licença de cada uma e incluir os créditos. A foto do Pantanal tem resolução baixa (739 × 415 px).
- Os cinco destinos novos usam **ilustrações originais em SVG**, não fotografias. Podem ser trocadas por fotos reais ajustando o campo `img` em `destinos.js`.
- Os **hotéis são reais**, escolhidos a partir de guias de viagem e blogs de turismo (não dos sites dos próprios hotéis). Algumas fontes são antigas. As faixas de preço ($, $$, $$$) são aproximadas e o projeto não mostra valores em reais. Confira dados, preços e disponibilidade nos sites oficiais antes de reservar. O projeto não tem vínculo com nenhuma das hospedagens.
- As informações dos destinos (épocas, distâncias, atrações) são resumos gerais e devem ser conferidas em fontes oficiais antes de uma viagem real.
- Formulários de contato, login e cadastro não enviam dados a nenhum servidor.
- Os dados de e-mail e telefone são fictícios.
- Não foram feitos testes com leitores de tela reais.
