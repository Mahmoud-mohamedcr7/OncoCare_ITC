const {
  getPatientEducation,
  loadKnowledgeBase,
} = require("./medicalKnowledge");

const {
  searchRelevantKnowledge,
} = require("./semanticSearch");

// ==========================================
// Validate medical approval
// ==========================================

function isKnowledgeApproved(knowledge) {
  return (
    knowledge.patientDisplayAllowed === true &&
    knowledge.reviewStatus === "approved"
  );
}

function isTermApproved(term) {
  return (
    term.reviewStatus === "approved" &&
    Boolean(term.reviewedBy) &&
    Boolean(term.reviewedAt)
  );
}

// ==========================================
// Safe empty response
// ==========================================

function emptyResponse(status, retrievalMode = "none") {
  return {
    success: true,
    status,
    retrievalMode,
    terms: [],
    explanation: null,
  };
}

// ==========================================
// Hybrid report education retrieval
// ==========================================

async function retrieveReportEducation(parsedReport) {
  if (
    !parsedReport ||
    parsedReport.success !== true ||
    !Array.isArray(parsedReport.results)
  ) {
    throw new Error("Invalid parsed report");
  }

  const knowledge = loadKnowledgeBase();

  // Block unapproved medical knowledge.
  if (!isKnowledgeApproved(knowledge)) {
    return emptyResponse("needs_medical_review");
  }

  // Only use measurements recognized by the parser.
  const recognizedIds = new Set(
    parsedReport.results
      .map(result => result.id)
      .filter(id => typeof id === "string")
  );

  if (recognizedIds.size === 0) {
    return emptyResponse("no_relevant_knowledge");
  }

  const recognizedTerms = knowledge.terms.filter(
    term => recognizedIds.has(term.id)
  );

  const approvedTerms = recognizedTerms.filter(
    isTermApproved
  );

  if (approvedTerms.length === 0) {
    return emptyResponse("no_approved_terms");
  }

  // Direct matching is the primary retrieval method.
  const directEducation = getPatientEducation(
    approvedTerms
      .map(term => term.name)
      .join("\n")
  );

  const directTerms = Array.isArray(
    directEducation.terms
  )
    ? directEducation.terms.filter(
        term => recognizedIds.has(term.id)
      )
    : [];

  const directIds = new Set(
    directTerms.map(term => term.id)
  );

  // Semantic retrieval is supplementary only.
  // It cannot introduce measurements not in the report.
  const missingTerms = approvedTerms.filter(
    term => !directIds.has(term.id)
  );

  const semanticIds = new Set();

  let retrievalMode = "direct";

  if (missingTerms.length > 0) {
    try {
      for (const term of missingTerms) {
        // Search using medical terminology only.
        // Do not send patient values or raw report text.
        const query = [
          term.name,
          term.arabicName,
        ]
          .filter(Boolean)
          .join(" ");

        const search = await searchRelevantKnowledge(
          query,
          3
        );

        for (const candidate of search.results) {
          if (
            candidate.id === term.id &&
            recognizedIds.has(candidate.id) &&
            candidate.patientDisplayAllowed === true &&
            candidate.isRelevant === true
          ) {
            semanticIds.add(candidate.id);
          }
        }
      }

      if (semanticIds.size > 0) {
        retrievalMode = "hybrid";
      }
    } catch {
      // Preserve direct retrieval if Ollama is unavailable.
      retrievalMode = "direct_fallback";
    }
  }

  // Recheck knowledge after asynchronous retrieval.
  const latestKnowledge = loadKnowledgeBase();

  if (
    JSON.stringify(latestKnowledge) !==
    JSON.stringify(knowledge)
  ) {
    return emptyResponse("knowledge_changed");
  }

  if (!isKnowledgeApproved(latestKnowledge)) {
    return emptyResponse("needs_medical_review");
  }

  const selectedIds = new Set([
    ...directIds,
    ...semanticIds,
  ]);

  // Final independent approval and report membership checks.
  const finalTerms = latestKnowledge.terms.filter(
    term =>
      selectedIds.has(term.id) &&
      recognizedIds.has(term.id) &&
      isTermApproved(term)
  );

  if (finalTerms.length === 0) {
    return emptyResponse(
      "no_approved_terms",
      retrievalMode
    );
  }

  // Return approved educational fields only.
  const terms = finalTerms.map(term => ({
    id: term.id,
    name: term.name,
    arabicName: term.arabicName,
    summary: term.summary,
    details: term.details,
    limitations: term.limitations,
    questionsForDoctor: Array.isArray(
      term.questionsForDoctor
    )
      ? term.questionsForDoctor
      : [],
    source: term.source,
    reviewStatus: term.reviewStatus,
  }));

  return {
    success: true,
    status: "educational_only",
    retrievalMode,
    terms,
    explanation: terms,
  };
}

// ==========================================
// Exports
// ==========================================

module.exports = {
  retrieveReportEducation,
};