# CLAUDE.md — Oásis Photography

> Manual do projeto. Leia este arquivo inteiro no início de **toda** thread antes de qualquer ação.
> Ele é a fonte oficial de objetivo, regras, preferências, decisões e estado do trabalho.
> Itens marcados com **[PENDENTE]** ou **[INCERTO]** ainda precisam ser confirmados com o usuário ou nos arquivos reais do projeto. Não invente o conteúdo deles.
> O código **não** fica neste arquivo: a fonte da verdade são os arquivos reais do projeto.

---

## 1. Visão geral

**Oásis Photography** é o site de um estúdio fotográfico. Ele apresenta os serviços fotográficos, o portfólio, os álbuns e as informações sobre o estúdio.

- Público: [PENDENTE — não definido pelo usuário]
- Idioma do site e da comunicação: português (Brasil)

---

## 2. Objetivo geral da refatoração (vale para TODAS as threads)

Corrigir, reorganizar e padronizar **todo o projeto**, uma parte por vez, com **uma thread para cada parte** (Home, Portfólio, Álbuns, Estúdio, componentes compartilhados, estilos globais...).

O que buscamos:

- código **legível, organizado e padronizado**;
- hierarquia clara e seletores bem organizados;
- relação clara entre HTML e CSS;
- **cascata CSS limpa**: cada propriedade (padding, margin, width, gap etc.) com **um único lugar claro de controle** no desktop e no celular;
- eliminar só as sobreposições desnecessárias, mantendo as intencionais e as responsivas;
- facilidade de manutenção.

O que **não** é o objetivo:

- redesenhar o site;
- adicionar funcionalidades sem pedido explícito.

---

## 3. Stack e estrutura

- **Angular** (componentes, templates HTML, folhas de estilo CSS)
- **HTML5, CSS3, JavaScript, TypeScript** — sempre considerar esse contexto: são componentes Angular, não páginas estáticas isoladas.
- Versões (Angular, Node, TypeScript): [PENDENTE — ver `package.json`]
- Estrutura de pastas, nomes e caminhos reais dos componentes (ex.: `src/app/...`): [PENDENTE — mapear ao ler o projeto]

### CSS global (`style.css`)

[INCERTO — confirmar o nome e o caminho reais; em Angular costuma ser `src/styles.css`]

Contém **apenas**:

1. o reset (`*`);
2. a regra `a, button:hover { cursor: pointer; }`;
3. o `:root` com as variáveis CSS.

**Não existe** regra global para `.section` nem para `.conteudo-interno`. Qualquer estilo dessas classes vem do CSS do componente.

---

## 4. Regras globais

Valem para qualquer parte do projeto, salvo se o usuário autorizar outra coisa na thread.

1. **Não alterar a aparência sem explicar antes** e receber autorização.
2. **Não usar `!important`.**
3. **Não alterar** textos, imagens, caminhos (`src`, `href`, assets) nem `routerLink`.
4. **Não remover nem adicionar** elementos HTML ou propriedades CSS, e não excluir regras, sem autorização. Comentários podem ser adicionados livremente.
5. **Renomear classes/IDs** só depois de apresentar as mudanças e a tabela de correspondências HTML ↔ CSS e receber aprovação explícita.
6. **Não mexer em partes do site fora da parte da thread atual.**
7. O CSS global só pode ser alterado com autorização explícita. Até agora ele foi usado **apenas como referência**.
8. **Nenhuma alteração silenciosa.** Tudo o que mudar precisa aparecer no relatório.
9. Quando o usuário pedir uma resposta "só em texto", **não rodar comandos**.

---

## 5. Forma de trabalho

Toda thread segue estas etapas, nesta ordem:

1. **Diagnóstico** — analisar os arquivos da parte (HTML, CSS, TS) junto com o CSS global e listar os problemas. Não alterar nada.
2. **Plano** — propor as mudanças agrupadas (ex.: A, B, C ou Bloco 1, D1, D2...), com opções nomeadas quando houver mais de um caminho.
3. **Autorização** — **parar e esperar** o usuário aprovar (ex.: "D1 opção B").
4. **Aplicação** — aplicar só o que foi autorizado, com **comentários didáticos** em cada trecho alterado. Arquivos sempre completos, sem cortes nem "...".
5. **Relatório** — para cada alteração: código original, código novo, tipo (organizacional, reordenação, correção de cascata, comentário...), motivo, benefício e risco. Incluir a tabela-guia de onde alterar padding, margin, width e gap no desktop e no celular.
6. **Verificação final** — conferir que as regras foram respeitadas e que nada além do aprovado mudou.

### Manutenção deste arquivo

- Quando o usuário corrigir algo, aprovar ou recusar uma abordagem ou mostrar uma preferência, **proponha a atualização** das seções 6 e 7.
- Ao final de cada thread, atualize as seções 8, 9, 10 e 11.

---

## 6. Preferências do usuário

- Trabalho **em etapas**, com **parada para autorização** antes de aplicar qualquer coisa.
- Ver **antes e depois** de cada alteração, com tipo, motivo, benefício e risco.
- **Comentários didáticos** no código, para aprender onde e como mexer.
- Explicações que **ensinem** onde controlar cada propriedade (padding, margin, width, gap) no desktop e no celular.
- **Arquivos completos** nas entregas.
- Decisões apresentadas como **opções nomeadas** para escolher.
- Respostas organizadas e fáceis de copiar (o usuário às vezes leva respostas para outra IA).
- Idioma: **português**.

---

## 7. Lições aprendidas

Cada correção feita pelo usuário e o que deve ser feito diferente dali em diante.

- [vazio — adicionar conforme as threads avançarem]

---

## 8. Mapa do projeto

| Parte | Status | Observações |
|---|---|---|
| Home | Em andamento | Fase 1 concluída; fase 2 autorizada (ver seção 9) |
| Portfólio | Não iniciada | [PENDENTE — confirmar nome/arquivos] |
| Álbuns | Não iniciada | [INCERTO — seção da Home e/ou página própria] |
| Estúdio | Não iniciada | [INCERTO — seção da Home e/ou página própria] |
| Componentes compartilhados (header, footer etc.) | Não iniciada | [PENDENTE — mapear] |
| Estilos globais (`style.css`) | Não iniciada | Só alterar com autorização |

---

## 9. Histórico por parte

### Home

**Fase 1 — Reorganização estrutural (HTML + CSS da Home)**

- Escopo: só o HTML e o CSS da Home, com o `style.css` global apenas como referência.
- Regras extras: a única adição permitida eram comentários; nenhuma propriedade CSS adicionada ou removida.
- Plano em três listas:
  - **A** — mudanças organizacionais → **aprovada e aplicada**;
  - **B** — reordenação **sem alterar a cascata** → **aprovada e aplicada**;
  - **C** — itens adicionais → **não pedidos**, ficaram de fora de propósito. Conteúdo: [PENDENTE].
- Resultado: `home-reorganizado.html` e `home-reorganizado.css` + relatório.
- Verificação final como etapa separada: [INCERTO].

**Fase 2 — Limpeza e correção da cascata CSS da Home**

- Análise conjunta de `home-reorganizado.html`, `home-reorganizado.css` e do `style.css` completo.
- Meta: cada propriedade com um local claro de controle (ex.: padding de `#albuns` no desktop e no celular).
- Regras extras: não renomear IDs/classes (exceto as classes novas aprovadas em D4), sem `!important`, não mudar a aparência sem explicar antes, não mexer fora da Home.
- Na fase 2, as regras da fase 1 foram flexibilizadas **só** na medida das decisões aprovadas abaixo.

| # | Decisão aprovada | Motivo / observação |
|---|---|---|
| Bloco 1 | Aplicado por completo | Conteúdo exato: [PENDENTE] |
| D1 | **Opção B** — laterais de **20px no celular** na seção Álbuns | Respiro lateral no mobile |
| D2 | **Opção B** — **padding lateral de 20px** na seção Estúdio | Padronizar o espaçamento lateral |
| D3 | **Opção A** — manter a **proporção natural do vídeo**, removendo o `height: 240px` | Evitar distorção/corte por altura fixa |
| D4 | Itens **a, b, c, d** com as classes novas **`.imagem-historia`** e **`.texto-historia`** | Seletores próprios para a imagem e o texto da seção de história. Itens a–d: [PENDENTE] |

- Opções não escolhidas (D1-A, D2-A, D3-B...): [PENDENTE].
- Formato pedido: entrega só em texto, HTML e CSS completos, comentários didáticos em cada trecho alterado e relatório final com a tabela-guia.

---

## 10. Estado atual e pendências

**Onde paramos:** a fase 2 da Home foi autorizada e a entrega foi pedida.
[INCERTO — confirmar com o usuário se os arquivos da fase 2 foram entregues e já estão aplicados no projeto]

**Pendências, em ordem de prioridade:**

1. Ler os arquivos reais da Home e do CSS global no projeto.
2. Perguntar ao usuário se a fase 2 já está aplicada:
   - **sim** → fazer a verificação final da fase 2 contra as regras e as decisões acima;
   - **não** → reaplicar a fase 2 mostrando o plano antes, confirmando o conteúdo do Bloco 1 e dos itens a–d de D4.
3. Preencher a seção 11 com seletores, valores e breakpoints reais.
4. Mapear a estrutura completa do projeto e preencher as seções 3 e 8.
5. Escolher a próxima parte a refatorar e abrir uma thread para ela.
6. Lista C da fase 1 — só retomar se o usuário pedir.

---

## 11. Guia rápido — onde alterar espaçamentos

> Preenchimento parcial. Confirmar seletores, valores e breakpoints no CSS real e ampliar a cada parte refatorada.

| Parte / elemento | Propriedade | Desktop — onde alterar | Celular — onde alterar | Valor aprovado / observação |
|---|---|---|---|---|
| Home › `#albuns` | padding | [PENDENTE: regra base] | [PENDENTE: `@media` mobile] | Celular: laterais de 20px (D1-B) |
| Home › Estúdio | padding lateral | [PENDENTE: seletor] | [PENDENTE] | 20px (D2-B) |
| Home › vídeo | height / proporção | [PENDENTE: seletor] | [PENDENTE] | `height: 240px` removido; proporção natural (D3-A) |
| Home › `.imagem-historia` | width / margin | [PENDENTE] | [PENDENTE] | Classe nova (D4) |
| Home › `.texto-historia` | width / margin / padding | [PENDENTE] | [PENDENTE] | Classe nova (D4) |
| Home › `.section` | padding / margin | CSS da Home (sem regra global) | [PENDENTE] | — |
| Home › `.conteudo-interno` | width / padding | CSS da Home (sem regra global) | [PENDENTE] | — |
| Home › grids/flex | gap | [PENDENTE] | [PENDENTE] | — |

Breakpoint(s) do celular: [PENDENTE].
