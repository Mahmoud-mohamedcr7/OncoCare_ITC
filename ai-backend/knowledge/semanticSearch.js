const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const OLLAMA_URL = "http://127.0.0.1:11434";
const EMBEDDING_MODEL = "embeddinggemma";
const EMBEDDING_DIMENSION = 768;
const SIMILARITY_THRESHOLD = 0.35;

const KNOWLEDGE_PATH = path.join(
  __dirname,
  "medical_terms.json"
);

let cachedIndex = null;

// ==========================================
// Load medical knowledge
// ==========================================

function loadKnowledge() {
  const raw = fs
    .readFileSync(KNOWLEDGE_PATH, "utf8")
    .replace(/^\uFEFF/, "");

  const knowledge = JSON.parse(raw);

  if (!Array.isArray(knowledge.terms)) {
    throw new Error("Invalid medical knowledge format");
  }

  const hash = crypto
    .createHash("sha256")
    .update(raw)
    .digest("hex");

  return { knowledge, hash };
}

// ==========================================
// Validate vectors
// ==========================================

function isValidVector(vector) {
  return (
    Array.isArray(vector) &&
    vector.length === EMBEDDING_DIMENSION &&
    vector.every(Number.isFinite) &&
    vector.some(value => value !== 0)
  );
}

// ==========================================
// Generate embeddings
// ==========================================

async function createEmbeddings(texts) {
  if (
    !Array.isArray(texts) ||
    texts.length === 0 ||
    !texts.every(
      text => typeof text === "string" && text.trim()
    )
  ) {
    throw new Error("Invalid embedding input");
  }

  const cloud = require("./cloudProvider");
  if (cloud.enabled()) {
    const vectors = await cloud.embed(texts);
    if (!Array.isArray(vectors) || vectors.length !== texts.length || !vectors.every(isValidVector)) throw Error("Invalid cloud embeddings");
    return vectors;
  }
  const response = await fetch(
    `${OLLAMA_URL}/api/embed`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: EMBEDDING_MODEL,
        input: texts,
        truncate: false,
      }),
      signal: AbortSignal.timeout(180000),
    }
  );

  if (!response.ok) {
    throw new Error(
      `Embedding request failed: ${response.status}`
    );
  }

  const data = await response.json();

  if (
    !Array.isArray(data.embeddings) ||
    data.embeddings.length !== texts.length ||
    !data.embeddings.every(isValidVector)
  ) {
    throw new Error("Invalid embedding response");
  }

  return data.embeddings;
}

// ==========================================
// Cosine similarity
// ==========================================

function cosineSimilarity(vectorA, vectorB) {
  if (
    !isValidVector(vectorA) ||
    !isValidVector(vectorB)
  ) {
    throw new Error("Invalid vectors");
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];
    normA += vectorA[i] ** 2;
    normB += vectorB[i] ** 2;
  }

  const denominator =
    Math.sqrt(normA) * Math.sqrt(normB);

  if (denominator === 0) {
    return 0;
  }

  return Math.max(
    -1,
    Math.min(1, dotProduct / denominator)
  );
}

// ==========================================
// Prepare searchable medical text
// ==========================================

function buildTermText(term) {
  return [
    `title: ${term.name || ""}`,
    `text: ${term.arabicName || ""}`,
    ...(Array.isArray(term.aliases)
      ? term.aliases
      : []),
    term.category || "",
    term.summary || "",
    term.details || "",
    term.limitations || "",
  ]
    .flat(Infinity)
    .filter(value => typeof value === "string")
    .join("\n");
}

// ==========================================
// Build and cache semantic index
// ==========================================

async function buildIndex() {
  const { knowledge, hash } = loadKnowledge();

  if (cachedIndex && cachedIndex.hash === hash) {
    return cachedIndex;
  }

  const terms = knowledge.terms;

  if (terms.length === 0) {
    return {
      hash,
      knowledge,
      documents: [],
    };
  }

  const texts = terms.map(buildTermText);
  const embeddings = await createEmbeddings(texts);

  const documents = terms.map((term, index) => ({
    term,
    embedding: embeddings[index],
  }));

  const latest = loadKnowledge();

  if (latest.hash !== hash) {
    cachedIndex = null;
    throw new Error(
      "Knowledge base changed during indexing"
    );
  }

  cachedIndex = {
    hash,
    knowledge,
    documents,
  };

  return cachedIndex;
}

// ==========================================
// Medical approval checks
// ==========================================

function isKnowledgeApproved(knowledge) {
  return (
    knowledge.patientDisplayAllowed === true &&
    knowledge.reviewStatus === "approved"
  );
}

function isApproved(knowledge, term) {
  return (
    isKnowledgeApproved(knowledge) &&
    term.reviewStatus === "approved" &&
    Boolean(term.reviewedBy) &&
    Boolean(term.reviewedAt)
  );
}

// ==========================================
// Validate search parameters
// ==========================================

function validateSearch(query, limit) {
  if (
    typeof query !== "string" ||
    !query.trim() ||
    query.length > 2000
  ) {
    throw new Error("Invalid search query");
  }

  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 10
  ) {
    throw new Error("Invalid search limit");
  }
}

// ==========================================
// Rank knowledge documents
// ==========================================

async function rankDocuments(query) {
  const index = await buildIndex();

  if (index.documents.length === 0) {
    return {
      hash: index.hash,
      matches: [],
    };
  }

  const [queryEmbedding] = await createEmbeddings([
    `task: search result | query: ${query.trim()}`,
  ]);

  const latest = loadKnowledge();

  if (latest.hash !== index.hash) {
    cachedIndex = null;
    throw new Error(
      "Knowledge base changed during search"
    );
  }

  const matches = index.documents
    .map(({ term, embedding }) => ({
      id: term.id,
      name: term.name,
      arabicName: term.arabicName,
      score: cosineSimilarity(
        queryEmbedding,
        embedding
      ),
      reviewStatus: term.reviewStatus,
      patientDisplayAllowed: isApproved(
        index.knowledge,
        term
      ),
    }))
    .sort((a, b) => b.score - a.score);

  return {
    hash: index.hash,
    matches,
  };
}

// ==========================================
// Format search result
// ==========================================

function formatMatch(match) {
  return {
    ...match,
    score: Number(match.score.toFixed(6)),
    isRelevant:
      match.score >= SIMILARITY_THRESHOLD,
  };
}

// ==========================================
// Internal semantic search
// Debugging and evaluation only
// ==========================================

async function semanticSearch(query, limit = 3) {
  validateSearch(query, limit);

  const { matches } = await rankDocuments(query);

  return matches
    .slice(0, limit)
    .map(formatMatch);
}

// ==========================================
// Filter relevant search results
// Internal use only
// ==========================================

async function searchRelevantKnowledge(
  query,
  limit = 3
) {
  validateSearch(query, limit);

  const { matches } = await rankDocuments(query);

  const results = matches
    .filter(
      match => match.score >= SIMILARITY_THRESHOLD
    )
    .slice(0, limit)
    .map(formatMatch);

  return {
    success: true,
    status: results.length
      ? "relevant_candidates"
      : "no_relevant_knowledge",
    threshold: SIMILARITY_THRESHOLD,
    results,
    explanation: null,
  };
}

// ==========================================
// Patient-facing retrieval safety gate
// ==========================================

async function retrievePatientEducation(
  query,
  limit = 3
) {
  validateSearch(query, limit);

  const initial = loadKnowledge();

  if (!isKnowledgeApproved(initial.knowledge)) {
    return {
      success: true,
      status: "needs_medical_review",
      results: [],
      explanation: null,
    };
  }

  const { hash, matches } =
    await rankDocuments(query);

  const latest = loadKnowledge();

  if (
    initial.hash !== hash ||
    latest.hash !== hash
  ) {
    cachedIndex = null;

    return {
      success: false,
      status: "knowledge_changed",
      results: [],
      explanation: null,
    };
  }

  if (!isKnowledgeApproved(latest.knowledge)) {
    return {
      success: true,
      status: "needs_medical_review",
      results: [],
      explanation: null,
    };
  }

  const relevant = matches.filter(
    match => match.score >= SIMILARITY_THRESHOLD
  );

  if (relevant.length === 0) {
    return {
      success: true,
      status: "no_relevant_knowledge",
      results: [],
      explanation: null,
    };
  }

  const results = relevant
    .filter(match => {
      const term = latest.knowledge.terms.find(
        item => item.id === match.id
      );

      return (
        term &&
        isApproved(latest.knowledge, term)
      );
    })
    .slice(0, limit)
    .map(formatMatch);

  return {
    success: true,
    status: results.length
      ? "approved_candidates"
      : "no_approved_terms",
    results,
    explanation: null,
  };
}

// ==========================================
// Clear cached index
// ==========================================

function clearIndex() {
  cachedIndex = null;
}

// ==========================================
// Exports
// ==========================================

module.exports = {
  SIMILARITY_THRESHOLD,
  createEmbeddings,
  cosineSimilarity,
  semanticSearch,
  searchRelevantKnowledge,
  retrievePatientEducation,
  clearIndex,
};