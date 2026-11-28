import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/visa-assistance")({
  head: () => pageHead("Visa assistance", "Guidance on organizing your application file. Final visa decisions always rest with the relevant authorities."),
  component: () => <InfoPage page="visa" service="Visa assistance" />,
});
