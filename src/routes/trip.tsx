import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/trip")({
  head: () => pageHead("Open my trip", "Returning traveler? Online trip lookup is coming soon. For now, start a new trip brief and mention your earlier request so an advisor can continue the conversation."),
  component: () => <InfoPage eyebrow="RETURNING TRAVELERS" title="Open my trip" intro="Returning traveler? Online trip lookup is coming soon. For now, start a new trip brief and mention your earlier request so an advisor can continue the conversation."  />,
});
