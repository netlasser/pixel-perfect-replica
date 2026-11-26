import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/visa-assistance")({
  head: () => pageHead("Visa assistance", "Guidance on organizing your application file. Final visa decisions always rest with the relevant authorities."),
  component: () => <InfoPage eyebrow="SERVICE · VSA" title="Visa assistance" intro="Guidance on organizing your application file. Final visa decisions always rest with the relevant authorities." service="Visa assistance" items={[["Understand the requirements", "We help you understand what your destination typically asks for."], ["Organize your file", "Practical guidance on preparing and checking your documents before you apply."], ["No guarantees", "We never promise an outcome. Decisions are made only by the issuing authority."], ["Keep documents private", "Do not send passport numbers or identity documents through the trip brief."]]} />,
});
