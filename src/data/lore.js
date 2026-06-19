export const loreCategories = [
  {
    slug: "middle-earth",
    title: "Middle-earth",
    eyebrow: "High fantasy classic",
    summary:
      "A first playable lore set with elegant elves, stone-deep dwarves, homely hobbits, and weathered human realms.",
    palette: {
      accent: "#f6c65b",
      secondary: "#64d2c8",
      deep: "#242018",
    },
    columns: ["Realms", "Peoples", "Generators"],
    generator: {
      title: "Middle-earth Name Forge",
      subtitle: "Balanced names across the best-known peoples of the age.",
      genders: {
        feminine: {
          prefixes: ["Ael", "Bri", "Eri", "Lau", "Miri", "Nessa", "Ori", "Rhov"],
          cores: ["anor", "bel", "dwin", "gwen", "loth", "rien", "thil", "vanna"],
          suffixes: ["a", "el", "eth", "iel", "in", "ra", "wen"],
          epithets: ["of Westfold", "Underbranch", "Goldmeadow", "Starbrook"],
          sound: "open vowels, soft consonants, and a clear second syllable",
        },
        masculine: {
          prefixes: ["Ald", "Boro", "Dain", "Elen", "Fara", "Hald", "Ror", "Thal"],
          cores: ["bar", "dorn", "grim", "las", "mir", "rand", "thor", "wine"],
          suffixes: ["an", "dir", "ion", "or", "ric", "win"],
          epithets: ["Ironhand", "of the Greenway", "Stoutbrook", "Oakwarden"],
          sound: "firmer openings with an old-road cadence",
        },
        neutral: {
          prefixes: ["Ari", "Bryn", "Eld", "Lio", "Marn", "Pere", "Sarn", "Tiri"],
          cores: ["bell", "fenn", "linn", "nor", "rill", "thorn", "veth", "wold"],
          suffixes: ["en", "il", "or", "rin", "wyn"],
          epithets: ["Brightvale", "of the Riverbend", "Mossward", "Evenpath"],
          sound: "balanced syllables with a traveler's lilt",
        },
      },
    },
    entities: [
      {
        slug: "elves",
        title: "Middle-earth Elves",
        shortTitle: "Elves",
        type: "Entity",
        blurb:
          "Luminous, vowel-rich names with ancient rhythm, woodland grace, and a hint of starlight.",
        popularity: "Most played",
        sprite: "elf",
        tags: ["Starlit", "Elegant", "Ancient"],
        generator: {
          title: "Elven Name Generator",
          subtitle: "Names shaped for woodland courts, sea-longing poets, and high houses.",
          genders: {
            feminine: {
              prefixes: ["Aela", "Cala", "Elen", "Gal", "Idri", "Luth", "Miri", "Nim"],
              cores: ["driel", "lisse", "lor", "riel", "sil", "thien", "vanna"],
              suffixes: ["iel", "wen", "eth", "ith", "loth", "riel"],
              epithets: ["of the Silver Bough", "Evenstar", "Moonwell", "Willowmere"],
              sound: "musical and breath-light, with the stress near the middle",
            },
            masculine: {
              prefixes: ["Aeg", "Cele", "Ear", "Fael", "Fin", "Gwil", "Oro", "Thal"],
              cores: ["duin", "las", "mir", "nor", "rond", "thel", "vorn"],
              suffixes: ["dir", "ion", "las", "mir", "rion", "thir"],
              epithets: ["Starguard", "of Greenwood", "Silverleaf", "Dawnwatcher"],
              sound: "clear and formal, ending with a lifted final consonant",
            },
            neutral: {
              prefixes: ["Aerin", "Eli", "Lorien", "Nael", "Sere", "Tinu", "Val", "Yav"],
              cores: ["ael", "fain", "lith", "nor", "riel", "syl", "thir"],
              suffixes: ["el", "ien", "il", "or", "ren", "wyn"],
              epithets: ["Starlace", "of the Last Homely House", "Leafwhisper", "Dewsong"],
              sound: "softly joined syllables, more sung than spoken",
            },
          },
        },
        guide: {
          intro:
            "Elven names should feel old, deliberate, and phonetic. In this draft, the generator favors liquid sounds, bright vowels, and titles that point to memory, craft, trees, stars, or rivers.",
          dos: [
            "Use long vowels, soft consonants, and names that can be spoken slowly.",
            "Pair personal names with poetic epithets tied to place, craft, light, or lineage.",
            "Let the name imply age and culture without copying a canon character.",
          ],
          donts: [
            "Avoid harsh clusters that sound more dwarven or orcish.",
            "Do not stack too many apostrophes or invented marks.",
            "Avoid direct reuse of famous character names.",
          ],
          patterns: [
            "Feminine: flowing prefix + bright middle + -iel, -wen, or -eth.",
            "Masculine: formal prefix + strong middle + -ion, -dir, or -las.",
            "Neutral: lyrical two-to-three syllable names with place-like epithets.",
          ],
          examples: ["Caladriel Moonwell", "Finrondir Starguard", "Tinuthir Leafwhisper"],
        },
      },
      {
        slug: "dwarves",
        title: "Middle-earth Dwarves",
        shortTitle: "Dwarves",
        type: "Entity",
        blurb:
          "Hard-cut names with hammered consonants, clan honor, mineral imagery, and old mountain grit.",
        popularity: "Rising",
        sprite: "dwarf",
        tags: ["Forge", "Clan", "Stone"],
        generator: {
          title: "Dwarven Name Generator",
          subtitle: "Names for smiths, shield-bearers, oath-keepers, and mountain kings.",
          genders: {
            feminine: {
              prefixes: ["Bera", "Dis", "Frida", "Gim", "Hilda", "Kili", "Mora", "Thora"],
              cores: ["brim", "dun", "garn", "grit", "hild", "rak", "thrum"],
              suffixes: ["a", "dis", "hild", "in", "ra", "vi"],
              epithets: ["Copperbraid", "Deepdelver", "Ironmantle", "Stonevein"],
              sound: "compact and percussive, with a grounded final beat",
            },
            masculine: {
              prefixes: ["Balin", "Dori", "Far", "Grom", "Nori", "Thrain", "Tor", "Varr"],
              cores: ["bek", "drum", "grim", "kar", "rak", "thul", "zorn"],
              suffixes: ["ar", "ek", "in", "or", "ri", "ur"],
              epithets: ["Anvilborn", "Granitefist", "Ironroot", "Oathhammer"],
              sound: "stone-struck consonants and short, sturdy syllables",
            },
            neutral: {
              prefixes: ["Bar", "Dun", "Gris", "Karn", "Mord", "Runa", "Thol", "Vek"],
              cores: ["ak", "brun", "drim", "gar", "keld", "mur", "thain"],
              suffixes: ["a", "en", "i", "or", "un"],
              epithets: ["Emberhall", "Goldseam", "Runebrow", "Underforge"],
              sound: "plain-spoken, weighty, and suited to a clan roll",
            },
          },
        },
        guide: {
          intro:
            "Dwarven names work best when they feel carved and inherited. The first name should be brief, while the second name can carry craft, deed, or clan memory.",
          dos: [
            "Use hard consonants, short vowels, and sturdy two-syllable shapes.",
            "Give surnames the feel of craft, metal, stone, or an ancestral deed.",
            "Keep titles practical and boastful rather than ethereal.",
          ],
          donts: [
            "Avoid overly flowing vowel chains.",
            "Do not make every surname a weapon unless the character calls for it.",
            "Avoid names that feel modern or comedic by accident.",
          ],
          patterns: [
            "Given name: compact root + clipped ending.",
            "Clan name: material, tool, or deed + body, craft, or holding.",
            "Honor name: earned after a craft, vow, battle, or journey.",
          ],
          examples: ["Gromthulur Granitefist", "Hildrakvi Copperbraid", "Karnbrun Runebrow"],
        },
      },
      {
        slug: "hobbits",
        title: "Middle-earth Hobbits",
        shortTitle: "Hobbits",
        type: "Entity",
        blurb:
          "Warm country names with garden paths, family trades, cozy surnames, and merry phonetics.",
        popularity: "Comfort pick",
        sprite: "hobbit",
        tags: ["Shire", "Cozy", "Family"],
        generator: {
          title: "Hobbit Name Generator",
          subtitle: "Cheerful names for cooks, gardeners, wanderers, and respectable relations.",
          genders: {
            feminine: {
              prefixes: ["Ada", "Bell", "Cora", "Daisy", "Esme", "Lila", "Poppy", "Rosie"],
              cores: ["belle", "bina", "ella", "lily", "may", "milla", "rose"],
              suffixes: ["a", "bel", "ella", "ie", "ina", "y"],
              epithets: ["Applebrook", "Bramblebun", "Goodbarrel", "Underhill"],
              sound: "friendly, rounded, and easy to say over breakfast",
            },
            masculine: {
              prefixes: ["Albo", "Basso", "Dodo", "Ferro", "Hugo", "Milo", "Ponto", "Tobo"],
              cores: ["bert", "bo", "fast", "fred", "lo", "wise", "wick"],
              suffixes: ["o", "on", "us", "y"],
              epithets: ["Barleyfoot", "Burrowes", "Hayward", "Mugwort"],
              sound: "round and familiar, with a pleasantly domestic finish",
            },
            neutral: {
              prefixes: ["Bram", "Clover", "Fern", "Merri", "Nim", "Pip", "Robin", "Willa"],
              cores: ["bee", "bur", "cot", "field", "leaf", "lo", "moss"],
              suffixes: ["by", "en", "ie", "ley", "o"],
              epithets: ["Breezebottle", "Greenbanks", "Mallowmere", "Teaweather"],
              sound: "small, lively, and rooted in family place-names",
            },
          },
        },
        guide: {
          intro:
            "Hobbit names should feel domestic, memorable, and a little rustic. Family names can be playful, but the rhythm should still feel like a real village registry.",
          dos: [
            "Use garden, pantry, hill, and lane imagery.",
            "Make surnames friendly and place-based.",
            "Favor short names that sound natural in conversation.",
          ],
          donts: [
            "Avoid epic or overly royal tones.",
            "Do not overdo jokes in every surname.",
            "Avoid sharp, warlike sounds unless it is intentionally ironic.",
          ],
          patterns: [
            "Given name: soft country root + familiar ending.",
            "Surname: plant, food, hill, burrow, tool, or lane image.",
            "Nickname: simple, affectionate, and practical.",
          ],
          examples: ["Poppyella Goodbarrel", "Tobowise Barleyfoot", "Merrileaf Teaweather"],
        },
      },
      {
        slug: "men-of-the-west",
        title: "Men of the West",
        shortTitle: "Men",
        type: "Entity",
        blurb:
          "Noble, weathered names built for rangers, riders, stewards, and kings under fading stars.",
        popularity: "New",
        sprite: "ranger",
        tags: ["Ranger", "Kingdom", "Oath"],
        generator: {
          title: "Men of the West Name Generator",
          subtitle: "Names with old nobility, road-worn edges, and clean heraldic rhythm.",
          genders: {
            feminine: {
              prefixes: ["Alda", "Bren", "Eow", "Fara", "Hala", "Mora", "Rhea", "Ysol"],
              cores: ["dith", "fred", "lind", "mere", "neth", "rida", "wyn"],
              suffixes: ["a", "eth", "ia", "wyn"],
              epithets: ["Ashford", "Greybanner", "Southmere", "Westwatch"],
              sound: "clear and noble, with a plainsong steadiness",
            },
            masculine: {
              prefixes: ["Ald", "Bar", "Eomer", "Hald", "Leof", "Radan", "Theod", "Wulf"],
              cores: ["brand", "gar", "helm", "mar", "ric", "ward", "wine"],
              suffixes: ["an", "ard", "or", "ric", "win"],
              epithets: ["Dunwatch", "Greycloak", "Horsewarden", "Kingsroad"],
              sound: "heroic without ornament, like a name in a border chronicle",
            },
            neutral: {
              prefixes: ["Ash", "Briar", "Eld", "Hale", "Rowan", "Sable", "Vale", "Wyn"],
              cores: ["borne", "field", "ford", "helm", "mere", "ridge", "ward"],
              suffixes: ["en", "or", "ren", "wyn"],
              epithets: ["Brightford", "Oathmere", "Ridgewarden", "Windmarch"],
              sound: "plain, brave, and suited to a road song",
            },
          },
        },
        guide: {
          intro:
            "Human names in this lore lane should bridge ordinary ancestry and high destiny. The best combinations sound like they belong in records, maps, and songs.",
          dos: [
            "Use names that could belong to both a village and a royal line.",
            "Pair given names with road, banner, hill, horse, or watch imagery.",
            "Keep the rhythm direct and readable.",
          ],
          donts: [
            "Avoid too much elven ornament.",
            "Do not make every name a throne claimant.",
            "Avoid modern surname shapes.",
          ],
          patterns: [
            "Given name: old-root prefix + martial or pastoral middle.",
            "Byname: place, duty, banner, horse, road, or oath.",
            "Formal style: title can come later; the name should work without it.",
          ],
          examples: ["Eowmere Greybanner", "Theodhelm Horsewarden", "Rowanford Windmarch"],
        },
      },
    ],
  },
  {
    slug: "forgotten-realms",
    title: "Forgotten Realms",
    eyebrow: "Coming soon",
    summary: "A planned lane for arcane cities, underdark houses, tieflings, and sword coast taverns.",
    palette: {
      accent: "#e77b4e",
      secondary: "#8ecf7f",
      deep: "#231b22",
    },
    entities: [],
    disabled: true,
  },
  {
    slug: "mythic-originals",
    title: "Mythic Originals",
    eyebrow: "Coming soon",
    summary: "A flexible non-canon space for original realms, guilds, monsters, kingdoms, and campaigns.",
    palette: {
      accent: "#64d2c8",
      secondary: "#f6c65b",
      deep: "#18231e",
    },
    entities: [],
    disabled: true,
  },
];

export function getCategory(categorySlug) {
  return loreCategories.find((category) => category.slug === categorySlug);
}

export function getEntity(categorySlug, entitySlug) {
  return getCategory(categorySlug)?.entities.find((entity) => entity.slug === entitySlug);
}

export function getPopularGenerators() {
  return loreCategories
    .filter((category) => !category.disabled)
    .flatMap((category) =>
      category.entities.map((entity) => ({
        ...entity,
        categorySlug: category.slug,
        categoryTitle: category.title,
      })),
    );
}
