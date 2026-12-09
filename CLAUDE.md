# CLAUDE.md — Oásis Photography

> Manual do projeto. Leia este arquivo inteiro no início de **toda** thread antes de qualquer ação.
> Ele guarda objetivo, regras, preferências e **lições** de cada thread.
> A fonte da verdade sobre o código são **os arquivos reais**. Se este arquivo disser que algo foi feito e o arquivo não mostrar, vale o arquivo.
> Itens marcados com **[PENDENTE]** ainda precisam ser confirmados. Não invente o conteúdo deles.

---

## 1. Visão geral

**Oásis Photography** é o site de um estúdio fotográfico. Ele apresenta os serviços, o portfólio, os álbuns e as informações sobre o estúdio.

- Público: [PENDENTE — não definido pelo usuário]
- Idioma do site e da comunicação: português (Brasil)

---

## 2. Objetivo geral da refatoração (vale para TODAS as threads)

Corrigir, reorganizar e padronizar **todo o projeto**, uma parte por vez, com **uma thread para cada parte**.

O que buscamos:

- código **legível, organizado e padronizado**;
- relação clara entre HTML e CSS;
- **cascata CSS limpa**: cada propriedade (padding, margin, width, gap) com **um único lugar de controle** no desktop e no celular;
- eliminar só as sobreposições desnecessárias, mantendo as intencionais e as responsivas.

O que **não** é o objetivo: redesenhar o site ou adicionar funcionalidades sem pedido explícito.

---

## 3. Stack e estrutura

- **Pasta principal do projeto (no computador do usuário, SSD secundário):**
  `D:\FullStack\OasisPhotography\OasisPhotography(Antes_do_BACK_e_DB)\NovoProjeto-Fotos`
  As alterações precisam ser gravadas **nessa pasta**. Uma cópia enviada ao Claude não é o projeto real.
- **Angular 21** (componentes standalone), **Angular Material 21**, **TypeScript 5.9**. SSR configurado (`server.ts`).
- Componentes em `src/app/features/<parte>/` e layouts compartilhados em `src/app/shared/layouts/` (header, footer).
- Rotas (`app.routes.ts`): `home` (padrão), `servicos`, `orcamento`, `catalogo-fotos`, `login`.
- Estilos globais carregados no `angular.json`: `src/material-theme.scss` e `src/styles.css`.

### CSS global (`src/styles.css`)

Contém hoje: o reset (`*`), `a, button:hover { cursor: pointer; }`, o `:root` com as variáveis, **um segundo reset `*` duplicado** e uma regra para `main` (fundo e cor do texto).
**Não existe** regra global para `.section` nem para `.conteudo-interno`: o estilo delas vem do CSS de cada componente.

---

## 4. Regras globais

Valem para qualquer parte, salvo se o usuário autorizar outra coisa na thread.

1. **Não alterar a aparência sem explicar antes** e receber autorização.
2. **Não usar `!important`.**
3. **Não alterar** textos, imagens, caminhos (`src`, `href`, assets) nem `routerLink`.
4. **Não remover nem adicionar** elementos HTML ou propriedades CSS, e não excluir regras, sem autorização. Comentários podem ser adicionados livremente.
5. **Renomear classes/IDs** só depois de apresentar a tabela de correspondências HTML ↔ CSS e receber aprovação.
6. **Não mexer em partes do site fora da parte da thread atual.**
7. O CSS global só pode ser alterado com autorização explícita.
8. **Nenhuma alteração silenciosa.** Tudo o que mudar aparece no relatório.
9. Quando o usuário pedir uma resposta "só em texto", **não rodar comandos**.
10. **Cópia para rollback:** antes de alterar qualquer arquivo, salvar a versão antiga em `_backups\AAAA-MM-DD_<parte>\` na raiz do projeto, com o mesmo caminho relativo (ex.: `_backups\2026-12-06_home\src\app\features\home\home\home.css`). Para voltar atrás, basta copiar o arquivo de volta.

---

## 5. Forma de trabalho

1. **Diagnóstico** — ler os arquivos reais da parte (HTML, CSS, TS) e o CSS global. Não alterar nada.
2. **Plano** — mudanças agrupadas (Bloco 1, D1, D2...) com opções nomeadas e **uma recomendação clara**.
3. **Autorização** — parar e esperar o usuário escolher.
4. **Aplicação** — só o que foi autorizado, com comentários simples dizendo o que cada parte faz. O antes e depois fica só no relatório.
5. **Relatório** — para cada alteração: antes, depois, motivo, benefício e risco. Incluir a tabela de onde alterar padding, margin, width e gap.
6. **Verificação final** — conferir que só o aprovado mudou.

### Manutenção deste arquivo

- Quando o usuário corrigir algo, aprovar/recusar uma abordagem ou mostrar uma preferência, atualize as seções 6 e 7.
- Ao fim de cada thread, registre **só as lições** (seção 7), o status (seção 8) e as pendências (seção 9). Não guarde históricos detalhados: o código já mostra o que foi feito.

---

## 6. Preferências do usuário

- **Recomendações diretas e fáceis de entender**: linguagem simples, uma recomendação clara, detalhes técnicos só depois.
- Trabalho em etapas, com parada para autorização antes de aplicar.
- Ver antes e depois de cada alteração, com motivo, benefício e risco.
- **Comentários no código simples**: só dizem o que cada parte faz e onde mexer. **Nunca** colocar códigos do plano ("B1 + C6", "D1-B"), "ALTERADO", "ADICIONADO" ou "antes era..." nos comentários: isso confunde.
- Explicações que ensinem onde controlar cada propriedade no desktop e no celular.
- Decisões como opções nomeadas para escolher.
- Respostas organizadas e fáceis de copiar.
- Idioma: português.

---

## 7. Lições aprendidas

- **Base = arquivos atuais.** Uma "fase 2" da Home foi descrita aqui mas nunca salva. Sempre conferir o código antes de assumir que algo descrito foi aplicado. (Home)
- **ID vence classe.** Uma regra mobile em `.section` não funciona se a seção também tem padding definido por `#id`. Para a mesma propriedade, use um único seletor no desktop e o mesmo seletor no celular. (Home)
- **Classe própria em vez de "desfazer".** Se um bloco precisa anular uma classe genérica (`max-width: none; margin: 0`), troque por uma classe própria. (Home)
- **Caixa de layout é `<div>`.** `<section>` só para seções de conteúdo com título. (Home)
- **Conferir classes mortas.** Classe no HTML sem regra em nenhum CSS (ex.: `imagempb`) é sinal de nome antigo. (Home)
- **CLAUDE.md guarda lições, não diários.** (pedido do usuário)
- **Comentário não é histórico.** Códigos do plano nos comentários ("ALTERADO (D1-B)") confundem; o histórico vai no relatório. (Home)
- **Caminhos de imagem e vídeo sem "/" no início.** Use `img/...` e `video/...`, não `/img/...`. No GitHub Pages o site fica em `/NovoProjeto-Fotos/` (`baseHref` no `angular.json`), e o "/" faz o navegador procurar na raiz do domínio, onde as imagens não existem. (correção do site todo)
- **Gravar na pasta real.** Na Home, as mudanças foram feitas primeiro numa cópia enviada ao Claude e não apareceram no VS Code. Sempre gravar no caminho da seção 3 e confirmar. (Home)

---

## 8. Mapa do projeto

| Parte | Arquivos | Status |
|---|---|---|
| Home | `features/home/home/` | Concluída (dez/2026) — aguardando conferência visual do usuário |
| Catálogo de fotos (álbuns) | `features/fotos/catalogo-fotos/`, `features/fotos/foto/` | Não iniciada |
| Serviços | `features/servicos/` | Não iniciada |
| Orçamento | `features/orcamento/` | Não iniciada |
| Login | `features/login/login/` | Não iniciada |
| Header e footer | `shared/layouts/` | Não iniciada |
| Estilos globais | `src/styles.css`, `src/material-theme.scss` | Não iniciada — só com autorização |

---

## 9. Pendências

1. **Home:** conferir no navegador (desktop e celular) as mudanças visuais aprovadas: padding nas seções História e Estúdio, Álbuns com 20px laterais no celular, História em 1 coluna no celular, vídeo com proporção natural no celular.
2. **Home (fora do escopo, só se pedir):** botões com `routerLink` → `<a>`; subtítulo do banner em `<h2>`; cores fixas → variáveis; contraste baixo do texto do Estúdio (`#666` sobre fundo escuro); unificar o estilo dos dois botões.
3. **Header/layout:** há dois `<main>` aninhados (`app.html` e `home.html`). Resolver na thread de componentes compartilhados.
4. **Estilos globais:** reset `*` duplicado no `styles.css`.
5. Escolher a próxima parte e abrir uma thread para ela.

---

## 10. Guia rápido — onde alterar espaçamentos

Breakpoints da Home: **900px** (tablet), **700px** (celular), **420px** (celular pequeno).

| Parte / elemento | Propriedade | Desktop | Celular |
|---|---|---|---|
| Home › todas as seções | padding | `.section` → `30px 20px` | o mesmo (vale para todas as telas) |
| Home › Álbuns | padding | `#albuns` → `30px 70px 0` | `#albuns` em `@media 700px` → `30px 20px 0` |
| Home › grade de álbuns | gap / colunas | `.grade-albuns` → gap 20px, 5 colunas | 2 colunas (900px), 1 coluna (420px) |
| Home › História | gap / colunas | `.grade-historia` → gap 25px, 3 colunas | 1 coluna (700px) |
| Home › imagens da História | width / altura | `.imagem-historia` → 100%, máx. 300px | o mesmo |
| Home › Estúdio | largura máxima | `.conteudo-interno` → 1200px | o mesmo |
| Home › Estúdio | gap | `.conteudo-estudio` → 30px | o mesmo (em coluna a partir de 900px) |
| Home › vídeo | width / height | `#estudio video` → máx. 650px, altura 300px | sem limite de largura (900px), altura automática (700px) |
| Home › banner | altura | `#imagem-inicial` → 520px | 420px (700px) |
