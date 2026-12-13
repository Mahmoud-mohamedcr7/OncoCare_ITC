
const {
  loadKnowledgeBase
} = require("./medicalKnowledge");

// ==========================================
// REPORT PARSER V2
// Educational use only
// ==========================================

// Escape special regex characters
function escapeRegex(text) {
  return text.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}

// ==========================================
// SUPPORTED UNIT PATTERNS
// ==========================================

const concentrationUnits = [
  /^g\/dL$/i,
  /^g\/L$/i
];

const percentageUnits = [
  /^%$/
];

const absoluteCountUnits = [
  /^[x×]\s*10(?:\^9|⁹)\s*\/\s*L$/i,
  /^[x×]\s*10(?:\^3|³)\s*\/\s*[µμu]L$/i,
  /^cells\s*\/\s*[µμu]L$/i,
  /^K\s*\/\s*[µμu]L$/i,
  /^\/[µμu]L$/i
];

const redBloodCellUnits = [
  /^[x×]\s*10(?:\^12|¹²)\s*\/\s*L$/i,
  /^[x×]\s*10(?:\^6|⁶)\s*\/\s*[µμu]L$/i,
  /^M\s*\/\s*[µμu]L$/i,
  /^cells\s*\/\s*[µμu]L$/i
];

const volumeUnits = [
  /^fL$/i
];

const massUnits = [
  /^pg$/i
];

const hematocritUnits = [
  /^%$/,
  /^L\/L$/i
];

const differentialIds = new Set([
  "neutrophils",
  "lymphocytes",
  "monocytes",
  "eosinophils",
  "basophils"
]);

// ==========================================
// UNIT VALIDATION
// ==========================================

function matchesUnit(unit, patterns) {
  return patterns.some(
    (pattern) => pattern.test(unit)
  );
}

function classifyMeasurement(termId, alias, unit) {
  const normalizedAlias = alias.trim().toLowerCase();

  switch (termId) {

    case "hemoglobin":
    case "mchc":
      return matchesUnit(unit, concentrationUnits)
        ? "concentration"
        : null;

    case "white_blood_cells":
    case "platelets":
    case "anc":
      return matchesUnit(unit, absoluteCountUnits)
        ? "absolute_count"
        : null;

    case "red_blood_cells":
      return matchesUnit(unit, redBloodCellUnits)
        ? "absolute_count"
        : null;

    case "hematocrit":

      if (!matchesUnit(unit, hematocritUnits)) {
        return null;
      }

      return unit === "%"
        ? "percentage"
        : "volume_fraction";

    case "mcv":
      return matchesUnit(unit, volumeUnits)
        ? "cell_volume"
        : null;

    case "mch":
      return matchesUnit(unit, massUnits)
        ? "cell_mass"
        : null;

    case "rdw":

      if (normalizedAlias === "rdw-cv") {
        return matchesUnit(unit, percentageUnits)
          ? "rdw_cv"
          : null;
      }

      if (normalizedAlias === "rdw-sd") {
        return matchesUnit(unit, volumeUnits)
          ? "rdw_sd"
          : null;
      }

      // Do not guess the RDW subtype.
      if (
        matchesUnit(unit, percentageUnits) ||
        matchesUnit(unit, volumeUnits)
      ) {
        return "rdw_unspecified";
      }

      return null;

    default:

      if (differentialIds.has(termId)) {

        const explicitPercentage =
          normalizedAlias.includes("%");

        const explicitAbsolute =
          normalizedAlias.includes("#") ||
          /\bcount\b/.test(normalizedAlias) ||
          /\babsolute\b/.test(normalizedAlias);

        if (explicitPercentage && explicitAbsolute) {
          return null;
        }

        if (matchesUnit(unit, percentageUnits)) {
          return explicitAbsolute
            ? null
            : "percentage";
        }

        if (matchesUnit(unit, absoluteCountUnits)) {
          return explicitPercentage
            ? null
            : "absolute_count";
        }

        return null;
      }

      return null;
  }
}

// ==========================================
// BUILD ALIAS INDEX
// ==========================================

function buildAliasIndex(knowledgeBase) {

  const entries = [];

  for (const term of knowledgeBase.terms) {

    if (!Array.isArray(term.aliases)) {
      continue;
    }

    for (const alias of term.aliases) {

      if (
        typeof alias !== "string" ||
        !alias.trim()
      ) {
        continue;
      }

      entries.push({
        term,
        alias: alias.trim()
      });
    }
  }

  // Prefer longer, more specific aliases.
  entries.sort(
    (a, b) => b.alias.length - a.alias.length
  );

  return entries;
}

// ==========================================
// MAIN REPORT PARSER
// ==========================================

function parseReport(extractedText) {

  if (
    typeof extractedText !== "string" ||
    !extractedText.trim()
  ) {
    return {
      success: false,
      results: [],
      unparsedLines: [],
      warning: "No report text provided."
    };
  }

  const knowledgeBase = loadKnowledgeBase();

  const aliasIndex = buildAliasIndex(
    knowledgeBase
  );

  const lines = extractedText
    .split(/[\r\n;]+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const results = [];
  const unparsedLines = [];

  for (const line of lines) {

    let matched = false;

    // Do not parse explicitly uncertain OCR lines.
    if (/\[unclear\]/i.test(line)) {
      unparsedLines.push(line);
      continue;
    }

    for (const entry of aliasIndex) {

      const { term, alias } = entry;

      const escapedAlias = escapeRegex(alias);

      const pattern = new RegExp(
        `^${escapedAlias}` +
        `(?:\\s*[:=]\\s*|\\s+)` +
        `(\\d+(?:\\.\\d+)?)` +
        `\\s*(.+)$`,
        "i"
      );

      const match = line.match(pattern);

      if (!match) {
        continue;
      }

      const value = match[1];
      const unit = match[2].trim();

      const measurementType = classifyMeasurement(
        term.id,
        alias,
        unit
      );

      // Reject unsupported or conflicting units.
      if (!measurementType) {
        continue;
      }

      results.push({
        id: term.id,
        name: term.name,
        arabicName: term.arabicName,

        value: value,
        unit: unit,

        matchedAlias: alias,
        measurementType: measurementType,

        originalLine: line,

        verificationStatus: "unverified",
        requiresVerification: true,

        interpretation: null
      });

      matched = true;
      break;
    }

    if (!matched) {
      unparsedLines.push(line);
    }
  }

  return {
    success: true,
    results,
    unparsedLines,
    warning:
      "Extracted values must be verified against the original report."
  };
}

// ==========================================
// EXPORTS
// ==========================================

module.exports = {
  parseReport
};
