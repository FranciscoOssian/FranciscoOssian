# Campos opcionais de projeto no CMS (foln-cms-md)

A página `/projetos/<slug>` funciona só com os campos atuais. Cada campo abaixo,
quando preenchido em `pages/index/settings.yaml`, faz um bloco novo aparecer.

```yaml
- title: Nome do projeto
  featured: true # aparece em destaque na home (até 3, na ordem da lista)
  slug: nome-do-projeto # opcional; padrão: gerado a partir do título
  year: 2026
  status: Em desenvolvimento
  links:
    repo: https://github.com/usuario/repo
    demo: https://exemplo.com
  highlights:
    - Uma decisão técnica ou resultado por linha
  gallery: # hosts precisam estar em next.config.js > images.remotePatterns
    - https://firebasestorage.googleapis.com/v0/b/foln-dev.appspot.com/...
```

Texto longo (estudo de caso): `pages/projects/<slug>/content.md`.
Aceita o mesmo Markdown do blog.

Se mudar o `title` sem definir `slug`, a URL do projeto muda junto.
