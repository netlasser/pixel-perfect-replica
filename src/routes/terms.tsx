import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms and Conditions", "Our full terms and conditions are being prepared and will be published here. A trip brief is an inquiry, not a confirmed booking or payment."),
  component: () => <InfoPage eyebrow="LEGAL" title="Terms and Conditions" intro="Our full terms and conditions are being prepared and will be published here. A trip brief is an inquiry, not a confirmed booking or payment."  />,
});
