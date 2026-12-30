# Projects grid (`/projetos`)

A filterable grid of cards: "a table, but pretty". Each card carries as much useful information as fits without reading like a paragraph.

## Card anatomy, top to bottom

| Information | Form | CMS field | Exists today |
|---|---|---|---|
| Identity | icon + name | `icon`, `title` | yes |
| What it is | one line | `category` | yes |
| My role | short text | `involvement` | yes |
| Kind (open source, work...) | shape marker + word | `context` | yes |
| What it does | summary, max 2 lines | `subtitle` | yes |
| Why it matters | one concrete result or decision | `highlights[0]` | no |
| Stack | up to 4 tags + "+N" | `tags` | yes |
| State | dot + word | `status` | no |
| When | year | `year` | no |
| Proof | repo and demo icon buttons | `links.repo`, `links.demo` | no |

## Behavior
- 6 cards per page (4 on phones), so the section keeps its height.
- The card opens `/projetos/<slug>` . Repo/demo are separate targets, never nested inside the card link.
- Filtering: cards reorder with motion; the matching tag turns `primary` and moves first.
- Cover image stays on the project page: it costs too much height in a grid.
- A missing field takes no space. Never invent data.
