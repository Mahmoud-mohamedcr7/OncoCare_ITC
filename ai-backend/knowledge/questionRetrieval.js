// Internal retrieval. Semantic-only candidates require clarification, never automatic answers.
const {loadKnowledgeBase} = require('./medicalKnowledge');
const {rerankLexicalCandidates} = require('./candidateReranker');
const {semanticSearch} = require('./semanticSearch');
const approved = k => k.patientDisplayAllowed === true && k.reviewStatus === 'approved';
const termApproved = t => t.reviewStatus === 'approved' && Boolean(t.reviewedBy) && Boolean(t.reviewedAt);
const empty = status => ({success:true,status,answer:null,terms:[],explanation:null});
async function retrieveQuestion(query, deps = {}) {
  if (typeof query !== 'string' || !query.trim() || query.length > 2000) throw new Error('Invalid question');
  const load = deps.load || loadKnowledgeBase;
  const search = deps.search || semanticSearch;
  const initial = load();
  if (!approved(initial)) return empty('needs_medical_review');
  // Only explicit definition requests can return reviewed content; other intents require clarification.
  const lexical = rerankLexicalCandidates(query, initial.terms, 15);
  if (!lexical.results.length) {
    let matches;
    try { matches = await search(query, 3); } catch { return empty('retrieval_unavailable'); }
    const latest = load();
    if (JSON.stringify(initial) !== JSON.stringify(latest)) return empty('knowledge_changed');
    // No semantic-only answer: scores are not calibrated clinical confidence.
    return empty(matches.some(m => m.score >= 0.35) ? 'clarification_required' : 'no_relevant_knowledge');
  }
  const results = lexical.results;
  // Strict containment does not resolve shared aliases or partially overlapping phrases.
  const overlap = results.some((a,i) => results.slice(i+1).some(b => a.spans.some(x => b.spans.some(y => x.start < y.end && y.start < x.end))));
  // Restrict output to standalone known aliases or simple definition requests.
  const {normalizeText} = require('./lexicalSearch');
  const normalized = normalizeText(query);
  const definition = /^(what is|what are|define|explain|ما هو|ما هي|ما معني|يعني ايه) /u;
  const remainder = normalized.replace(definition, '');
  const exact = results.length === 1 && results[0].spans.some(s => s.length === remainder.split(' ').length && normalized.endsWith(remainder) && s.end === normalized.split(' ').length);
  if (overlap || !exact || lexical.truncated) return empty('clarification_required');
  const latest = load();
  if (JSON.stringify(initial) !== JSON.stringify(latest)) return empty('knowledge_changed');
  const term = latest.terms.find(t => t.id === results[0].id);
  if (!approved(latest) || !term || !termApproved(term)) return empty('no_approved_terms');
  // Extractive RAG: verbatim reviewed text, no free-form generation.
  const content = {id:term.id,name:term.name,arabicName:term.arabicName,summary:term.summary,details:term.details,limitations:term.limitations,source:term.source};
  return {success:true,status:'educational_only',answer:term.summary,terms:[content],explanation:[content]};
}
module.exports = {retrieveQuestion};
