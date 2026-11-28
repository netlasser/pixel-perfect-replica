import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("Frequently asked questions", "Short answers about how planning with Eagle Travel works."),
  component: () => <InfoPage page="faq" />,
});
