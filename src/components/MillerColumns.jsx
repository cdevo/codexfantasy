import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import PixelSprite from "./PixelSprite.jsx";

export default function MillerColumns({ categories }) {
  const firstAvailableCategory = categories.find((category) => !category.disabled);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState(firstAvailableCategory?.slug);
  const selectedCategory = useMemo(
    () => categories.find((category) => category.slug === selectedCategorySlug) ?? firstAvailableCategory,
    [categories, firstAvailableCategory, selectedCategorySlug],
  );
  const [selectedEntitySlug, setSelectedEntitySlug] = useState(selectedCategory?.entities[0]?.slug);
  const selectedEntity =
    selectedCategory?.entities.find((entity) => entity.slug === selectedEntitySlug) ??
    selectedCategory?.entities[0];

  function selectCategory(category) {
    setSelectedCategorySlug(category.slug);
    setSelectedEntitySlug(category.entities[0]?.slug);
  }

  return (
    <section className="miller" aria-labelledby="popular-generators">
      <div className="section-heading">
        <p className="eyebrow">Browse</p>
        <h2 id="popular-generators">Popular name generators</h2>
      </div>
      <div className="miller-grid">
        <div className="miller-column">
          <h3>Worlds</h3>
          <div className="miller-list">
            {categories.map((category) => (
              <button
                key={category.slug}
                className={`miller-item ${selectedCategory?.slug === category.slug ? "is-active" : ""}`}
                type="button"
                disabled={category.disabled}
                onClick={() => selectCategory(category)}
              >
                <span>
                  <small>{category.eyebrow}</small>
                  <strong>{category.title}</strong>
                </span>
                {category.disabled ? <LockKeyhole aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>

        <div className="miller-column">
          <h3>Peoples</h3>
          <div className="miller-list">
            {selectedCategory?.entities.map((entity) => (
              <button
                key={entity.slug}
                className={`miller-item ${selectedEntity?.slug === entity.slug ? "is-active" : ""}`}
                type="button"
                onClick={() => setSelectedEntitySlug(entity.slug)}
              >
                <span className="miller-item__sprite">
                  <PixelSprite type={entity.sprite} size="xs" />
                  <span>
                    <small>{entity.popularity}</small>
                    <strong>{entity.shortTitle}</strong>
                  </span>
                </span>
                <ArrowRight aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <div className="miller-column miller-column--feature">
          <h3>Selected</h3>
          {selectedEntity ? (
            <motion.div
              className="miller-feature"
              key={selectedEntity.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
            >
              <PixelSprite type={selectedEntity.sprite} size="md" />
              <small>{selectedCategory.title}</small>
              <h4>{selectedEntity.title}</h4>
              <p>{selectedEntity.blurb}</p>
              <div className="tag-row">
                {selectedEntity.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <Link className="text-link" to={`/lore/${selectedCategory.slug}/${selectedEntity.slug}`}>
                Open generator
                <ArrowRight aria-hidden="true" />
              </Link>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
