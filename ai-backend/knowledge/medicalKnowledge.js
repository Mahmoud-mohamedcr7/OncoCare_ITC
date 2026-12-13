const fs = require("fs");
const path = require("path");

// Path to the local medical knowledge base
const knowledgePath = path.join(
  __dirname,
  "medical_terms.json"
);

// Load the knowledge base
function loadKnowledgeBase() {
  const content = fs.readFileSync(
    knowledgePath,
    "utf8"
  );

  return JSON.parse(
    content.replace(/^\uFEFF/, "")
  );
}

// Normalize text before searching
function normalizeText(text) {
  return String(text || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

// Escape special regular expression characters
function escapeRegex(text) {
  return text.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}

// Match complete terms instead of partial words
function containsTerm(text, alias) {
  const normalizedAlias = normalizeText(alias);

  if (!normalizedAlias) {
    return false;
  }

  const escapedAlias = escapeRegex(normalizedAlias);

  const pattern = new RegExp(
    `\\b${escapedAlias}\\b`,
    "i"
  );

  return pattern.test(text);
}

// Search medical terms for internal testing
function findMedicalTerms(extractedText) {
  if (
    typeof extractedText !== "string" ||
    !extractedText.trim()
  ) {
    return [];
  }

  const knowledgeBase = loadKnowledgeBase();
  const normalizedText = normalizeText(extractedText);

  return knowledgeBase.terms
    .filter((term) => {
      return term.aliases.some((alias) =>
        containsTerm(normalizedText, alias)
      );
    })
    .map((term) => ({
      id: term.id,
      name: term.name,
      arabicName: term.arabicName,
      reviewStatus: term.reviewStatus
    }));
}

// Return educational content only after approval
function getPatientEducation(extractedText) {
  const knowledgeBase = loadKnowledgeBase();

  if (
    knowledgeBase.patientDisplayAllowed !== true ||
    knowledgeBase.reviewStatus !== "approved"
  ) {
    return {
      success: true,
      status: "needs_medical_review",
      terms: [],
      explanation: null
    };
  }

  const matchedTerms = findMedicalTerms(extractedText);

  const approvedTerms = knowledgeBase.terms
    .filter((term) =>
      matchedTerms.some(
        (matched) => matched.id === term.id
      )
    )
    .filter(
      (term) =>
        term.reviewStatus === "approved" &&
        term.reviewedBy &&
        term.reviewedAt
    )
    .map((term) => ({
      id: term.id,
      name: term.name,
      arabicName: term.arabicName,
      summary: term.summary,
      details: term.details,
      limitations: term.limitations,
      questionsForDoctor: term.questionsForDoctor,
      source: term.source
    }));

  return {
    success: true,
    status: approvedTerms.length
      ? "educational_only"
      : "no_approved_terms",
    terms: approvedTerms,
    disclaimer: knowledgeBase.disclaimer
  };
}

module.exports = {
  loadKnowledgeBase,
  findMedicalTerms,
  getPatientEducation
};