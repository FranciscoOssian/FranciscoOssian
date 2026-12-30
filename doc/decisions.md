# Decisions

## D-01: projects become a card grid
Context: the master-detail list grows with every project.
Decision: filterable card grid, details on a page per project.
Consequence: needs `/projetos/<slug>`; see `projects-grid.md`.

## D-02: agent skills adapted from lgtm-bot
Context: agents had no quality bar for this repo.
Decision: copy ux-guardrails, browser-verify and spec-maintenance; keep the portfolio identity.
Consequence: api-contract-sync and new-tool were left out (no API contract, no agent tools).

## D-03: the home is a showcase, `/projetos` lists everything
Context: showing every project on the home grows without bound.
Decision: up to 3 featured cards with a detail panel, up to 5 "Outros projetos", and `/projetos` with the filterable grid. Phones keep the original accordion with featured projects only. Replaces the home grid of D-01.
Consequence: `featured` field in the CMS; hand-drawn marks in `components/common/Sparks`.

## Projetos na home: seleção sem navegar

- Sem seletor sob o título; "ver todos" fica no fim de "Outros projetos".
- Clicar em "Outros" só atualiza o painel grande no desktop e tablet. No celular, onde o painel não aparece, abre um resumo no próprio item.
- O painel usa a capa (`image`); o ícone fica só nos cards e na lista.
- Os traços seguem o mouse; sem mouse sobre os destaques, ficam no selecionado.

## Polimento (skill `web-craft`)

- Sem fade ao rolar nas seções: o conteúdo não depende de animação.
- Títulos de seção da home com o mesmo estilo.
- Datas legíveis, um `h1` por página, link "Pular para o conteúdo" e página 404 própria.
- Space Grotesk e verde sobre quase preto são identidade, mesmo aparecendo em listas de "cara de IA".
