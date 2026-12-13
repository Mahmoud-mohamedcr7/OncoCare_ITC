// ==========================================
// OncoCare - Candidate Reranker V2
// Internal retrieval only
// ==========================================

const {
  normalizeText,
  getTermAliases,
  buildArabicPrefixVariants,
  lexicalSearch
} = require("./lexicalSearch");

// ==========================================
// Find complete phrase positions
// ==========================================

function findPhraseSpans(query, phrase) {

  const normalizedQuery = normalizeText(query);
  const normalizedPhrase = normalizeText(phrase);

  if (!normalizedQuery || !normalizedPhrase) {
    return [];
  }

  const queryWords = normalizedQuery.split(" ");
  const phraseWords = normalizedPhrase.split(" ");

  const spans = [];

  for (
    let start = 0;
    start <= queryWords.length - phraseWords.length;
    start++
  ) {

    const matched = phraseWords.every(
      (word, index) =>
        queryWords[start + index] === word
    );

    if (matched) {
      spans.push({
        start,
        end: start + phraseWords.length,
        length: phraseWords.length
      });
    }
  }

  return spans;
}

// ==========================================
// Detect strict containment
// ==========================================

function isStrictlyContained(inner, outer) {

  return (
    inner.start >= outer.start &&
    inner.end <= outer.end &&
    inner.length < outer.length
  );
}

// ==========================================
// Attach lexical evidence
// ==========================================

function attachEvidence(query, candidates, terms = []) {
  return candidates.map(candidate => {
    const term = terms.find(t => t.id === candidate.id);
    const aliases = term ? getTermAliases(term) : [candidate.matchedText || candidate.matchedAlias];
    const phrases = new Set(aliases.flatMap(alias => [alias, ...buildArabicPrefixVariants(alias)]));
    const spans = [...new Map([...phrases].flatMap(phrase => findPhraseSpans(query, phrase)).map(span => [`${span.start}:${span.end}`, span])).values()];
    return {...candidate, spans, wordCount: Math.max(0, ...spans.map(span => span.length))};
  });
}

// ==========================================
// Resolve overlapping medical aliases
// ==========================================

function resolveOverlappingCandidates(
  query,
  candidates,
  terms = []
) {

  if (!Array.isArray(candidates)) {
    throw new Error("Invalid lexical candidates");
  }

  const evidence = attachEvidence(
    query,
    candidates, terms
  );

  const selected = [];
  const suppressed = [];

  for (const candidate of evidence) {

    // Preserve candidates if position evidence
    // is unavailable.

    if (candidate.spans.length === 0) {
      selected.push(candidate);
      continue;
    }

    const containingCandidates = evidence.filter(
      other =>
        other.id !== candidate.id &&
        other.spans.length > 0
    );

    const coveringTerms = new Set();

    const allOccurrencesCovered =
      candidate.spans.every(innerSpan => {

        const containers =
          containingCandidates.filter(other =>
            other.spans.some(outerSpan =>
              isStrictlyContained(
                innerSpan,
                outerSpan
              )
            )
          );

        for (const container of containers) {
          coveringTerms.add(container.id);
        }

        return containers.length > 0;
      });

    if (allOccurrencesCovered) {

      suppressed.push({
        ...candidate,
        suppressionReason: "overlapping_alias",
        coveredBy: [...coveringTerms]
      });

    } else {

      selected.push(candidate);
    }
  }

  return {
    selected,
    suppressed
  };
}

// ==========================================
// Rank lexical candidates
// ==========================================

function rankLexicalCandidates(candidates) {

  return [...candidates].sort((a, b) => {

    const scoreDifference =
      b.lexicalScore - a.lexicalScore;

    if (scoreDifference !== 0) {
      return scoreDifference;
    }

    const specificityDifference =
      b.wordCount - a.wordCount;

    if (specificityDifference !== 0) {
      return specificityDifference;
    }

    return a.id.localeCompare(b.id);
  });
}

// ==========================================
// Detect retrieval mode
// ==========================================

function detectRetrievalMode(candidates) {

  if (candidates.length === 0) {
    return "no_lexical_match";
  }

  if (candidates.length === 1) {
    return "single_term_candidate";
  }

  return "multiple_term_candidates";
}

// ==========================================
// Main lexical reranking function
// ==========================================

function rerankLexicalCandidates(
  query,
  terms,
  limit = 3
) {

  if (
    typeof query !== "string" ||
    !query.trim() ||
    query.length > 2000
  ) {
    throw new Error("Invalid reranking query");
  }

  if (!Array.isArray(terms)) {
    throw new Error("Invalid medical terms");
  }

  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 15
  ) {
    throw new Error("Invalid reranking limit");
  }

  // Retrieve all supported lexical candidates
  // before applying the output limit.

  const rawCandidates = lexicalSearch(
    query,
    terms,
    Math.max(1, terms.length)
  );

  const {
    selected,
    suppressed
  } = resolveOverlappingCandidates(
    query,
    rawCandidates, terms
  );

  const ranked = rankLexicalCandidates(
    selected
  );

  const retrievalMode =
    detectRetrievalMode(ranked);

  return {

    success: true,

    status: ranked.length > 0
      ? "lexical_candidates"
      : "no_lexical_match",

    retrievalMode,

    rawCandidateCount:
      rawCandidates.length,

    selectedCandidateCount:
      ranked.length,

    suppressedCandidateCount:
      suppressed.length,

    results: ranked.slice(0, limit),

    suppressed,

    truncated: ranked.length > limit,

    explanation: null
  };
}

// ==========================================
// Exports
// ==========================================

module.exports = {
  findPhraseSpans,
  isStrictlyContained,
  attachEvidence,
  resolveOverlappingCandidates,
  rankLexicalCandidates,
  detectRetrievalMode,
  rerankLexicalCandidates
};