import AiReview from "../generated-ai/AiReview.jsx";
import PageHeader from "../components/PageHeader";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
export default function AssistantPage() {
  useDocumentTitle("المساعد الذكي | OncoCare");
  return <><PageHeader crumbTop="المساعد الذكي" crumbLabel="المساعد الذكي" title="المساعد الذكي" /><AiReview /></>;
}
