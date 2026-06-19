import { NavLink, Link, Route, Routes, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Castle, Home, Map, Sparkles } from "lucide-react";
import NameGenerator from "./components/NameGenerator.jsx";
import PixelScene from "./components/PixelScene.jsx";
import PixelSprite from "./components/PixelSprite.jsx";
import MillerColumns from "./components/MillerColumns.jsx";
import { getCategory, getEntity, getPopularGenerators, loreCategories } from "./data/lore.js";

const primaryCategory = loreCategories.find((category) => !category.disabled);
const popularGenerators = getPopularGenerators();

function SiteShell({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/">
          <span className="brand-mark">LF</span>
          <span>Loreforge Names</span>
        </Link>
        <nav aria-label="Primary navigation">
          <NavLink to="/">
            <Home aria-hidden="true" />
            Home
          </NavLink>
          <NavLink to="/lore/middle-earth">
            <Map aria-hidden="true" />
            Middle-earth
          </NavLink>
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <span>Loreforge Names</span>
        <span>Pixel fantasy generator foundation</span>
      </footer>
    </div>
  );
}

function PageIntro({ eyebrow, title, summary, icon: Icon = Sparkles }) {
  return (
    <motion.div
      className="page-intro"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="page-intro__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{summary}</p>
      </div>
      <div className="page-intro__seal" aria-hidden="true">
        <Icon />
      </div>
    </motion.div>
  );
}

function HomePage() {
  return (
    <SiteShell>
      <main>
        <section className="home-hero">
          <PixelScene />
          <div className="home-hero__content">
            <motion.div
              className="home-hero__copy"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48 }}
            >
              <p className="eyebrow">Fantasy name generators</p>
              <h1>Loreforge Names</h1>
              <p>
                A scalable pixel-art name forge for lore-accurate fantasy names, pronunciation
                notes, and naming guides.
              </p>
              <div className="hero-actions">
                <Link className="primary-button" to="/lore/middle-earth/elves">
                  <Sparkles aria-hidden="true" />
                  Try Elves
                </Link>
                <Link className="secondary-button" to="/lore/middle-earth">
                  <Castle aria-hidden="true" />
                  Browse Middle-earth
                </Link>
              </div>
            </motion.div>
            <NameGenerator generator={primaryCategory.generator} />
          </div>
        </section>

        <MillerColumns categories={loreCategories} />
      </main>
    </SiteShell>
  );
}

function CategoryPage() {
  const { categorySlug } = useParams();
  const category = getCategory(categorySlug);

  if (!category || category.disabled) {
    return <NotFoundPage />;
  }

  return (
    <SiteShell>
      <main className="page-stack">
        <PageIntro eyebrow={category.eyebrow} title={category.title} summary={category.summary} icon={Map} />

        <NameGenerator generator={category.generator} />

        <section className="entity-grid-section" aria-labelledby="entity-list-heading">
          <div className="section-heading">
            <p className="eyebrow">Category</p>
            <h2 id="entity-list-heading">Popular in {category.title}</h2>
          </div>
          <div className="entity-grid">
            {category.entities.map((entity, index) => (
              <motion.article
                className="entity-card"
                key={entity.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.05, duration: 0.28 }}
              >
                <div className="entity-card__topline">
                  <PixelSprite type={entity.sprite} size="md" />
                  <span>{entity.popularity}</span>
                </div>
                <h3>{entity.shortTitle}</h3>
                <p>{entity.blurb}</p>
                <div className="tag-row">
                  {entity.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link className="text-link" to={`/lore/${category.slug}/${entity.slug}`}>
                  Open generator
                  <ArrowRight aria-hidden="true" />
                </Link>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

function EntityPage() {
  const { categorySlug, entitySlug } = useParams();
  const category = getCategory(categorySlug);
  const entity = getEntity(categorySlug, entitySlug);

  if (!category || !entity) {
    return <NotFoundPage />;
  }

  return (
    <SiteShell>
      <main className="page-stack entity-page">
        <div className="entity-hero">
          <PageIntro eyebrow={category.title} title={entity.title} summary={entity.blurb} icon={BookOpen} />
          <motion.div
            className="entity-hero__sprite"
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.1 }}
          >
            <PixelSprite type={entity.sprite} size="xl" />
          </motion.div>
        </div>

        <NameGenerator generator={entity.generator} />

        <section className="guide-section" aria-labelledby="guide-heading">
          <div className="section-heading">
            <p className="eyebrow">Naming guide</p>
            <h2 id="guide-heading">{entity.shortTitle} do&apos;s and don&apos;ts</h2>
            <p>{entity.guide.intro}</p>
          </div>

          <div className="guide-grid">
            <GuideList title="Do" items={entity.guide.dos} tone="good" />
            <GuideList title="Don't" items={entity.guide.donts} tone="caution" />
            <GuideList title="Patterns" items={entity.guide.patterns} tone="neutral" />
          </div>

          <div className="example-strip" aria-label="Example names">
            {entity.guide.examples.map((example) => (
              <span key={example}>{example}</span>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

function GuideList({ title, items, tone }) {
  return (
    <article className={`guide-list guide-list--${tone}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function NotFoundPage() {
  return (
    <SiteShell>
      <main className="page-stack">
        <PageIntro
          eyebrow="Not found"
          title="This generator is still beyond the map."
          summary="The current foundation includes the homepage, Middle-earth category, and entity generator pages."
          icon={Map}
        />
        <section className="entity-grid">
          {popularGenerators.map((entity) => (
            <Link
              className="entity-card entity-card--link"
              key={`${entity.categorySlug}-${entity.slug}`}
              to={`/lore/${entity.categorySlug}/${entity.slug}`}
            >
              <PixelSprite type={entity.sprite} size="sm" />
              <span>{entity.title}</span>
            </Link>
          ))}
        </section>
      </main>
    </SiteShell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/lore/:categorySlug" element={<CategoryPage />} />
      <Route path="/lore/:categorySlug/:entitySlug" element={<EntityPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
