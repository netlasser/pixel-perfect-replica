import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Start a trip brief and an Eagle advisor will follow up. Direct contact details will be published here once confirmed."),
  component: () => <InfoPage eyebrow="GET IN TOUCH" title="Contact" intro="Start a trip brief and an Eagle advisor will follow up. Direct contact details will be published here once confirmed."  />,
});
