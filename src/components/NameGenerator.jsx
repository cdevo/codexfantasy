import { useState } from "react";
import { motion } from "motion/react";
import { Copy, Sparkles, Volume2 } from "lucide-react";

const genderOptions = [
  { value: "neutral", label: "Neutral" },
  { value: "feminine", label: "Feminine" },
  { value: "masculine", label: "Masculine" },
];

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function phoneticize(name) {
  const firstName = name.split(" ")[0].replace(/[^a-zA-Z]/g, "");
  const normalized = firstName.toLowerCase();
  const chunks = normalized.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))?/g);

  if (!chunks?.length) {
    return firstName.toUpperCase();
  }

  return chunks.map((chunk) => chunk.toUpperCase()).join("-");
}

function forgeName(generator, gender) {
  const pool = generator.genders[gender] ?? generator.genders.neutral;
  const prefix = pick(pool.prefixes);
  const core = pick(pool.cores);
  const suffix = pick(pool.suffixes);
  const epithet = pick(pool.epithets);
  const firstName = `${prefix}${core}${suffix}`.replace(/([aeiou])\1+/gi, "$1");
  const name = `${titleCase(firstName)} ${epithet}`;

  return {
    id: `${name}-${Math.random().toString(16).slice(2)}`,
    name,
    pronunciation: phoneticize(firstName),
    description: pool.sound,
  };
}

export default function NameGenerator({ generator, compact = false }) {
  const [gender, setGender] = useState("neutral");
  const [names, setNames] = useState(() =>
    Array.from({ length: compact ? 3 : 5 }, () => forgeName(generator, "neutral")),
  );
  function generate(count = compact ? 3 : 5) {
    setNames(Array.from({ length: count }, () => forgeName(generator, gender)));
  }

  async function copyName(name) {
    try {
      await navigator.clipboard.writeText(name);
    } catch {
      // Clipboard access can be unavailable in some local preview contexts.
    }
  }

  return (
    <section className={`generator-panel ${compact ? "generator-panel--compact" : ""}`}>
      <div className="generator-panel__header">
        <div>
          <p className="eyebrow">Generator</p>
          <h2>{generator.title}</h2>
          <p>{generator.subtitle}</p>
        </div>
      </div>

      <div className="generator-controls">
        <div className="segmented-control" aria-label="Gender">
          {genderOptions.map((option) => (
            <button
              key={option.value}
              className={gender === option.value ? "is-active" : ""}
              type="button"
              onClick={() => {
                setGender(option.value);
                setNames(Array.from({ length: compact ? 3 : 5 }, () => forgeName(generator, option.value)));
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="name-list" aria-label="Generated names">
        {names.map((name) => (
          <motion.div
            layout
            className="name-row"
            key={name.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.22 }}
          >
            <span>
              <strong>{name.name}</strong>
              <small>
                <Volume2 aria-hidden="true" />
                {name.pronunciation}
              </small>
            </span>
            <button
              className="icon-button icon-button--small"
              type="button"
              aria-label={`Copy ${name.name}`}
              title="Copy name"
              onClick={() => copyName(name.name)}
            >
              <Copy aria-hidden="true" />
            </button>
          </motion.div>
        ))}
      </div>

      <div className="generator-actions">
        <motion.button
          className="primary-button generator-actions__button"
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => generate()}
        >
          <Sparkles aria-hidden="true" />
          Generate
        </motion.button>
      </div>
    </section>
  );
}
