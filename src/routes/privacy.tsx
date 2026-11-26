import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy", "Our full privacy policy is being prepared and will be published here. Trip brief details you enter stay in your browser until you choose to send them."),
  component: () => <InfoPage eyebrow="LEGAL" title="Privacy Policy" intro="Our full privacy policy is being prepared and will be published here. Trip brief details you enter stay in your browser until you choose to send them."  />,
});
