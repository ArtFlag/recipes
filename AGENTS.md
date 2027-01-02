# AGENTS.md

Personal recipe book built with Docusaurus and deployed to GitHub Pages.

## Commands

```bash
yarn install    # Install dependencies
yarn start      # Local dev server with live reload
yarn build      # Build static site into build/ and validate MDX
yarn serve      # Serve the built site locally
yarn typecheck  # Run TypeScript type checking
yarn deploy     # Deploy to GitHub Pages
```

## Architecture and conventions

- `docs/` holds all recipes and guides as lowercase `kebab-case.md` files under `baking/`, `sweet/`, `savoury/`, `drinks/`, and `guides/`.
- `sidebars.ts` autogenerates sidebars per top-level section. Each subcategory folder configures its label and order in `_category_.json` and appears in the sidebar automatically.
- `src/redirects.ts` manages client-side redirects through `@docusaurus/plugin-client-redirects`. Add a redirect whenever you move or rename a published recipe.
- `static/img/` separates assets into `ui/`, `guides/`, and `recipes/`.
- `src/components/` defines custom React components (`<BakingStep />`, `<Percent />`, `<YouTube />`), globally registered in `src/theme/MDXComponents/index.tsx` so recipes use them without imports.
- Search runs locally via `@cmfcmf/docusaurus-search-local` (no Algolia key required).

## Writing recipes

Follow the `create-recipe` skill at `.agents/skills/create-recipe/SKILL.md` whenever you add a new recipe, adapt notes or a source into a recipe, or upgrade an existing recipe. It defines the professional technique standards, frontmatter tags, metric ingredient format, `1.`-only step numbering, MDX components, and `yarn build` verification step.
