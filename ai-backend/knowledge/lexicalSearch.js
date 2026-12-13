// ==========================================
// OncoCare - Lexical Search V2.1
// Internal retrieval only
// ==========================================

// ==========================================
// Arabic and English normalization
// ==========================================

function normalizeText(text) {
  if (typeof text !== "string") {
    return "";
  }

  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ==========================================
// Additional search aliases
// ==========================================

const EXTRA_ALIASES = {

  hemoglobin: [
    "الهيموجلوبين",
    "الهيموغلوبين",
    "هيموجلوبين",
    "هيموغلوبين",
    "خضاب الدم",
    "بروتين نقل الاكسجين",
    "البروتين اللي بينقل الاكسجين في الدم",
    "oxygen carrying protein"
  ],

  white_blood_cells: [
    "كرات الدم البيضاء",
    "كريات الدم البيضاء",
    "خلايا الدم البيضاء",
    "عدد خلايا الدم البيضاء",
    "white cell count",
    "leukocyte count"
  ],

  platelets: [
    "الصفائح الدموية",
    "صفائح الدم",
    "عدد الصفائح الدموية",
    "الخلايا اللي بتساعد على وقف النزيف",
    "blood clotting platelets"
  ],

  red_blood_cells: [
    "كرات الدم الحمراء",
    "كريات الدم الحمراء",
    "خلايا الدم الحمراء",
    "عدد كرات الدم الحمراء",
    "عدد كريات الدم الحمراء",
    "red cell count"
  ],

  hematocrit: [
    "الهيماتوكريت",
    "الهيماتوكرت",
    "هيماتوكريت",
    "نسبة حجم كرات الدم الحمراء من حجم الدم",
    "نسبة حجم كريات الدم الحمراء من حجم الدم",
    "نسبة حجم خلايا الدم الحمراء من حجم الدم",
    "red blood cell volume fraction"
  ],

  mcv: [
    "متوسط حجم كرة الدم الحمراء",
    "متوسط حجم كرية الدم الحمراء",
    "متوسط حجم كرات الدم الحمراء",
    "متوسط حجم كريات الدم الحمراء",
    "متوسط حجم خلايا الدم الحمراء",
    "average red blood cell size"
  ],

  mch: [
    "متوسط كمية الهيموجلوبين في الخلية",
    "متوسط كمية الهيموغلوبين في الخلية",
    "متوسط كمية الهيموجلوبين في كرية الدم الحمراء",
    "متوسط كمية الهيموجلوبين في كرات الدم الحمراء",
    "average amount of hemoglobin per cell"
  ],

  mchc: [
    "متوسط تركيز الهيموجلوبين",
    "متوسط تركيز الهيموغلوبين",
    "تركيز الهيموجلوبين داخل كرات الدم الحمراء",
    "تركيز الهيموجلوبين داخل كريات الدم الحمراء",
    "متوسط تركيز الهيموجلوبين داخل كرات الدم الحمراء",
    "average hemoglobin concentration in red blood cells"
  ],

  rdw: [
    "تفاوت احجام كرات الدم الحمراء",
    "تفاوت احجام كريات الدم الحمراء",
    "اختلاف احجام خلايا الدم الحمراء",
    "تباين حجم كريات الدم الحمراء",
    "عرض توزيع كريات الدم الحمراء",
    "red blood cell size variation"
  ],

  neutrophils: [
    "الخلايا المتعادلة",
    "العدلات",
    "خلايا النيوتروفيل",
    "النيوتروفيل"
  ],

  lymphocytes: [
    "الخلايا الليمفاوية",
    "الخلايا اللمفاوية",
    "اللمفاويات",
    "الليمفوسايت"
  ],

  monocytes: [
    "الخلايا الوحيدة",
    "الوحيدات",
    "المونوسايت"
  ],

  eosinophils: [
    "الخلايا الحمضية",
    "الحمضات",
    "الايوزينوفيل"
  ],

  basophils: [
    "الخلايا القاعدية",
    "القعدات",
    "البازوفيل"
  ],

  anc: [
    "العدد المطلق للخلايا المتعادلة",
    "العدد المطلق للعدلات",
    "العدد المطلق للنيوتروفيل",
    "absolute neutrophil count"
  ]
};

// ==========================================
// Build aliases for each medical term
// ==========================================

function getTermAliases(term) {

  const aliases = [
    term.name,
    term.arabicName,

    ...(Array.isArray(term.aliases)
      ? term.aliases
      : []),

    ...(EXTRA_ALIASES[term.id] || [])
  ];

  return [
    ...new Set(
      aliases
        .filter(value => typeof value === "string")
        .map(normalizeText)
        .filter(Boolean)
    )
  ];
}

// ==========================================
// Extended Arabic prefix-aware matching
// V2.1 supports aliases with and without ال
// ==========================================

function buildArabicPrefixVariants(phrase) {

  if (
    typeof phrase !== "string" ||
    !phrase.trim()
  ) {
    return [];
  }

  const words = phrase.trim().split(/\s+/);

  const firstWord = words[0];

  const remainingWords = words
    .slice(1)
    .join(" ");

  // Only expand known Arabic aliases.
  // Do not modify English abbreviations.

  if (
    !/^\p{Script=Arabic}+$/u.test(firstWord) ||
    firstWord.length < 4
  ) {
    return [];
  }

  const variants = new Set();

  const hasDefiniteArticle =
    firstWord.startsWith("ال");

  const prefixes = [
    "و",
    "ف",
    "ب",
    "ك",
    "وب",
    "فب",
    "وك",
    "فك"
  ];

  function addVariant(modifiedWord) {

    const variant = [
      modifiedWord,
      remainingWords
    ]
      .filter(Boolean)
      .join(" ");

    variants.add(variant);
  }

  // Prefixes shared by both Arabic forms.

  for (const prefix of prefixes) {
    addVariant(prefix + firstWord);
  }

  // Handle the letter ل separately.

  if (hasDefiniteArticle) {

    // ال + ل contraction
    // الحمضات -> للحمضات

    const contractedWord =
      "ل" + firstWord.slice(1);

    addVariant(contractedWord);
    addVariant("و" + contractedWord);
    addVariant("ف" + contractedWord);

  } else {

    // Arabic aliases without the definite article.
    // خلايا الدم البيضاء -> لخلايا الدم البيضاء

    addVariant("ل" + firstWord);
    addVariant("ول" + firstWord);
    addVariant("فل" + firstWord);
  }

  return [...variants];
}

// ==========================================
// Match complete words and phrases
// ==========================================

function containsPhrase(query, phrase) {

  if (!query || !phrase) {
    return false;
  }

  return ` ${query} `.includes(` ${phrase} `);
}

// ==========================================
// Detect direct and prefix-aware matches
// ==========================================

function findPhraseMatch(query, alias) {

  if (query === alias) {
    return {
      matched: true,
      matchType: "exact",
      matchedText: alias
    };
  }

  if (containsPhrase(query, alias)) {
    return {
      matched: true,
      matchType: "direct_phrase",
      matchedText: alias
    };
  }

  const variants =
    buildArabicPrefixVariants(alias);

  for (const variant of variants) {

    if (containsPhrase(query, variant)) {
      return {
        matched: true,
        matchType: "arabic_prefix",
        matchedText: variant
      };
    }
  }

  return {
    matched: false,
    matchType: "none",
    matchedText: null
  };
}

// ==========================================
// Calculate lexical evidence
// ==========================================

function calculateLexicalScore(query, alias) {

  const match = findPhraseMatch(query, alias);

  if (!match.matched) {
    return 0;
  }

  if (match.matchType === "exact") {
    return 100;
  }

  const wordCount = alias.split(" ").length;

  const baseScore = Math.min(
    95,
    50 + wordCount * 5
  );

  if (match.matchType === "arabic_prefix") {
    return baseScore - 2;
  }

  return baseScore;
}

// ==========================================
// Find lexical candidates
// ==========================================

function lexicalSearch(query, terms, limit = 3) {

  if (
    typeof query !== "string" ||
    !query.trim() ||
    query.length > 2000
  ) {
    throw new Error("Invalid lexical search query");
  }

  if (!Array.isArray(terms)) {
    throw new Error("Invalid medical terms");
  }

  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > Math.max(15, terms.length)
  ) {
    throw new Error("Invalid lexical search limit");
  }

  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) {
    return [];
  }

  const candidates = [];

  for (const term of terms) {

    if (
      !term ||
      typeof term.id !== "string"
    ) {
      continue;
    }

    const aliases = getTermAliases(term);

    let bestScore = 0;
    let matchedAlias = null;
    let bestMatch = null;

    for (const alias of aliases) {

      const score = calculateLexicalScore(
        normalizedQuery,
        alias
      );

      if (
        score > bestScore ||
        (
          score === bestScore &&
          score > 0 &&
          alias.length > (matchedAlias?.length || 0)
        )
      ) {

        bestScore = score;

        matchedAlias = alias;

        bestMatch = findPhraseMatch(
          normalizedQuery,
          alias
        );
      }
    }

    if (bestScore > 0) {

      candidates.push({
        id: term.id,
        name: term.name,
        arabicName: term.arabicName,
        lexicalScore: bestScore,
        matchedAlias,
        matchedText: bestMatch?.matchedText || null,
        matchType: bestMatch?.matchType || "none",
        reviewStatus: term.reviewStatus
      });
    }
  }

  candidates.sort((a, b) => {

    const scoreDifference =
      b.lexicalScore - a.lexicalScore;

    if (scoreDifference !== 0) {
      return scoreDifference;
    }

    return (
      b.matchedAlias.length -
      a.matchedAlias.length
    );
  });

  return candidates.slice(0, limit);
}

// ==========================================
// Exports
// ==========================================

module.exports = {
  normalizeText,
  getTermAliases,
  buildArabicPrefixVariants,
  containsPhrase,
  findPhraseMatch,
  calculateLexicalScore,
  lexicalSearch
};