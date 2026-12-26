import React from 'react'
import clsx from 'clsx'
import Layout from '@theme/Layout'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import { usePluginData } from '@docusaurus/useGlobalData'
import type { RecentRecipe } from '@site/src/plugins/recent-recipes'
import styles from './styles.module.css'

interface ShortcutSection {
  title: string
  links: Array<{ id: string; title: string }>
}

const shortcutsBaking: ShortcutSection = {
  title: 'Baking & Viennoiserie',
  links: [
    { id: 'baking/breads/baguettes', title: 'Baguettes' },
    { id: 'baking/enriched/croissant', title: 'Croissants' },
    { id: 'baking/enriched/rugelach', title: 'Rugelach' },
    { id: 'baking/enriched/pains-aux-raisins', title: 'Pains aux raisins' },
    { id: 'baking/enriched/kanelsnurrer', title: 'Kanelsnurrer' },
    { id: 'baking/breads/pain', title: 'Pain au levain' },
    { id: 'baking/breads/cornbread', title: 'Cornbread' },
    { id: 'baking/enriched/brioche', title: 'Brioche' },
    { id: 'baking/enriched/brioche-feuilletee', title: 'Brioche feuilletée' },
    { id: 'baking/enriched/brioche-suisse', title: 'Brioche suisse' },
    { id: 'baking/enriched/cinnamon-buns', title: 'Cinnamon buns' },
    { id: 'baking/breads/bagels', title: 'Bagels' },
  ],
}

const shortcutsSweet: ShortcutSection = {
  title: 'Sweet',
  links: [
    { id: 'sweet/cookies/chocolate-chip-cookies', title: 'Chocolate chip cookies' },
    { id: 'sweet/cookies/cantucci', title: 'Cantucci' },
    { id: 'sweet/desserts/canneles', title: 'Canelés' },
    { id: 'sweet/tarts-pies/tarte-regent', title: 'Tarte du regent' },
    { id: 'sweet/tarts-pies/tarte-fine-pommes', title: 'Tarte aux pommes fine' },
    { id: 'sweet/tarts-pies/tarte-supreme-choco', title: 'Tarte chocolat suprême' },
    { id: 'sweet/cookies/palets-bretons', title: 'Palets bretons' },
    { id: 'sweet/cookies/sables-diamant', title: 'Sablés diamant' },
    { id: 'sweet/basics/pate-feuilletee', title: 'Pâte feuilletée' },
    { id: 'sweet/basics/pate-sablee', title: 'Pâte sablée' },
    { id: 'sweet/basics/pate-sucree', title: 'Pâte sucrée' },
  ],
}

const shortcutsSavoury: ShortcutSection = {
  title: 'Savoury',
  links: [
    { id: 'savoury/soups-stews/chicken-adobo', title: 'Chicken adobo' },
    { id: 'savoury/mains/galettes', title: 'Galettes' },
    { id: 'savoury/pies-tarts/gougere', title: 'Gougère' },
    { id: 'savoury/mains/white-wine-chicken', title: 'White wine chicken' },
    { id: 'savoury/pasta-noodles/cacio-e-pepe', title: 'Cacio e pepe' },
    { id: 'savoury/basics/vegetable-stock', title: 'Vegetable stock' },
    { id: 'savoury/basics/chicken-stock', title: 'Chicken stock' },
    { id: 'savoury/sides-veg/marinated-zucchini', title: 'Marinated zucchini' },
    { id: 'savoury/mains/chicken-broccoli', title: 'Chicken and broccoli' },
    { id: 'savoury/fermented/kimchi', title: 'Kimchi' },
    { id: 'baking/flatbreads-pizza/pizza', title: 'Pizza' },
    { id: 'savoury/pies-tarts/quiche-lorraine', title: 'Quiche lorraine' },
    { id: 'savoury/pies-tarts/tarte-thon', title: 'Tarte au thon' },
  ],
}

const shortcutsDrinks: ShortcutSection = {
  title: 'Drinks',
  links: [
    { id: 'drinks/spirits/amaretto-sour', title: 'Amaretto sour' },
    { id: 'drinks/spirits/pisco-sour', title: 'Pisco sour' },
    { id: 'drinks/whiskey/old-fashioned', title: 'Old fashioned' },
    { id: 'drinks/gin/negroni', title: 'Negroni' },
    { id: 'drinks/whiskey/whiskey-smash', title: 'Whiskey smash' },
    { id: 'drinks/gin/gin-basil-smash', title: 'Gin basil smash' },
    { id: 'drinks/non-alcoholic/ginger-ale', title: 'Ginger ale' },
    { id: 'drinks/spirits/chicha-sour', title: 'Chicha sour' },
  ],
}

function Shortcuts({ contents }: { contents: ShortcutSection }) {
  return (
    <div className={styles.shortcutBlock}>
      <h2>{contents.title}</h2>
      <div>
        <ul>
          {contents.links.map((link) => (
            <li key={link.id}>
              <Link to={'/' + link.id}>{link.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function LatestRecipes({ recipes }: { recipes: RecentRecipe[] | undefined }) {
  if (!recipes || recipes.length === 0) {
    return null
  }
  return (
    <section className={clsx(styles.shortcutBlock, styles.latestBlock)}>
      <h2>Latest recipes</h2>
      <ul className={styles.latestGrid}>
        {recipes.map((recipe) => (
          <li key={recipe.id}>
            <Link to={'/' + recipe.id} title={recipe.title}>
              {recipe.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext()
  const recentRecipes = usePluginData('recent-recipes') as RecentRecipe[] | undefined

  return (
    <Layout description=''>
      <header className={clsx(styles.heroBanner)}>
        <div className='container'>
          <h1 className='hero__title'>{siteConfig.title}</h1>
          <p className='hero__subtitle'>{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link
              className={clsx(
                'button button--outline button--secondary button--lg',
                styles.getStarted,
                styles.button
              )}
              to='/baking'
            >
              Baking
            </Link>
            <Link
              className={clsx(
                'button button--outline button--secondary button--lg',
                styles.getStarted,
                styles.button
              )}
              to='/sweet'
            >
              Sweet
            </Link>
            <Link
              className={clsx(
                'button button--outline button--secondary button--lg',
                styles.getStarted,
                styles.button
              )}
              to='/savoury'
            >
              Savoury
            </Link>
            <Link
              className={clsx(
                'button button--outline button--secondary button--lg',
                styles.getStarted,
                styles.button
              )}
              to='/drinks'
            >
              Drinks
            </Link>
          </div>
        </div>
      </header>
      <main>
        <div className={styles.container}>
          <LatestRecipes recipes={recentRecipes} />
          <div className={styles.grid}>
            <Shortcuts contents={shortcutsBaking} />
            <Shortcuts contents={shortcutsSweet} />
            <Shortcuts contents={shortcutsSavoury} />
            <Shortcuts contents={shortcutsDrinks} />
          </div>
        </div>
      </main>
    </Layout>
  )
}
