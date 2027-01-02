---
name: create-recipe
description: Create or rewrite a recipe in docs/ using professional culinary technique and this repo's Markdown style guide. Use when adding a new recipe, adapting notes or a source into a recipe, or upgrading an existing recipe.
---

Create recipes in `docs/` that lead with professional cooking and baking technique and match this repository's Markdown conventions.

## Steps

1. **Locate and classify.** Inspect `docs/` (`baking/`, `sweet/`, `savoury/`, `drinks/`) to pick an existing subcategory folder and a lowercase `kebab-case.md` filename. Check whether a recipe for the dish already exists before creating a new file. Done when the target path is chosen and confirmed unique (or confirmed as an intentional update).
2. **Design the professional method.** Before drafting Markdown, lock in the professional technique for the dish: exact metric weights, target temperatures in °C, ratios or baker's percentages, critical control points, and physical doneness cues. Base the recipe on how a restaurant kitchen, bakery, or patisserie executes it. Place any home-kitchen adaptations in `:::tip[Tips]`. Done when every major stage has a named technique and a measurable or sensory cue.
3. **Write the recipe.** Draft the file using the Style guide below. Every rule in that section applies.
4. **Verify.** Audit the finished file against every rule in the Style guide and Professional technique standards, then run `yarn build`. Done when every rule holds and `yarn build` exits 0 with no MDX or frontmatter errors.

## Professional technique standards

Apply the standards for the recipe's discipline. State the mechanism briefly inside a step when skipping it causes a specific failure (splitting an emulsion, scorching milk solids, overdeveloping gluten).

- **Measurement and heat.** Express ingredients by weight (`g`, `kg`) and liquids by volume (`ml`, `L`) or weight (`g`). Use teaspoons or tablespoons only for small quantities of spices, leaveners, or extracts, paired with grams when precision matters. State all temperatures in °C, including oven settings, oil or syrup temperatures, emulsion thresholds, and core doneness temperatures.
- **Baking and bread.** Formulate doughs around flour weight with baker's percentages. Use professional fermentation and gluten methods where appropriate: autolyse, poolish, biga, levain, cold retardation, stretch-and-folds, windowpane checks, steam baking, and core temperature checks. Specify flour strength or type (for example, T65, bread flour, or Manitoba) when it changes the result.
- **Pastry and chocolate.** Specify chocolate cocoa percentage and couverture or bar recommendations when relevant. Control emulsions by temperature (for example, steeping cream without boiling, cooling ganache to about 35 °C before mounting butter, melting over a bain-marie at 40 to 45 °C). Name exact mixing stages (ribbon stage, soft peaks, sablage, creaming) and chilling or resting intervals.
- **Savoury cooking.** Build flavour with professional fundamentals: dry-brining, patting proteins dry for Maillard browning, fond development and deglazing, proper stock reductions, mounting sauces with cold butter off the heat, parchment cartouches, mandoline uniformity, and post-cook resting. State pan material and heat level when they govern the outcome.
- **Drinks.** Specify exact ratios, dilution method (dry shake, wet shake, stir over large ice, build), straining technique (double strain, Hawthorne), glassware, and garnish oils or prep.

## Style guide

### Frontmatter and tags

Start every recipe with YAML frontmatter containing `title` and `tags`:

```md
---
title: Recipe Name
tags: ["french", "dessert", "chocolate"]
---
```

- Use lowercase strings in an inline array for `tags`.
- Include at least two tags: one for the country or region of origin (for example, `"french"`, `"irish"`, `"italian"`, `"japanese"`) and one for the dish type (for example, `"cake"`, `"bread"`, `"stew"`, `"dessert"`, `"tart"`). Add key ingredient or dietary tags when useful.

### Opening block

- Follow the frontmatter with 1 to 2 sentences stating what the dish is, its defining technique or flavour profile, and any source attribution with a link.
- Follow with a yield and timing line (for example, `Yields 20 to 24 truffles (20 min prep, 2 to 3 hours chill).` or `Serves 4.`).

### Ingredients (`### Ingredients`)

- Use dash bullets (`- `), matching `.markdownlint.jsonc`.
- Format each line as `Ingredient name (prep or spec): quantity unit`, for example:
  - `- Belgian dark chocolate (70% cocoa, finely chopped): 200 g`
  - `- Unsalted butter (softened and cubed): 30 g`
  - `- Fine sea salt: 1 tsp`
- Group multi-component recipes with `#### Component` headings or bold labels (`**For the sauce:**`).
- For breads and enriched doughs, include baker's percentages, either inline or with `<Percent reference={...} value={...} showSign />` and an `export const` ingredient object.

### Method (`### Method`)

- Write ordered steps using `1.` for every item (never increment to `2.`, `3.`).
- Lead each step with a bold action label when it aids scanning (`1. **Emulsify the ganache:** ...`).
- Split multi-stage recipes under `#### 1. Stage name`, `#### 2. Stage name`.
- Keep variations or alternate versions in separate `###` sections after the main method, or use `<Tabs>` / `<TabItem>` from `@theme/Tabs` and `@theme/TabItem` for parallel dough formulas.

### MDX components

`BakingStep`, `Percent`, and `YouTube` are globally registered in `src/theme/MDXComponents/index.tsx` and require no imports.

- **Oven steps:** Use `<BakingStep temp="180" time="30 minutes" preheat />` (add `fan` for convection; `preheat` defaults to `true`, pass `preheat={false}` for a cold start).
- **Baker's percentages:** Use `<Percent value={i.water} reference={i.flour} showSign />`.
- **Videos:** Wrap `<YouTube id="VIDEO_ID" />` in `<div class="youtube-video-container">...</div>`.

### Tips (`:::tip[Tips]`)

End with a `:::tip[Tips]` admonition for storage, serving temperature, make-ahead timing, ingredient sourcing, and home-kitchen substitutions that do not belong in the professional base method.
