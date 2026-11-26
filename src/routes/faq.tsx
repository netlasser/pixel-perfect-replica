import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("Frequently asked questions", "Short answers about how planning with Eagle Travel works."),
  component: () => <InfoPage eyebrow="FAQ" title="Frequently asked questions" intro="Short answers about how planning with Eagle Travel works."  items={[["Is a trip brief a booking?", "No. A trip brief is an inquiry. Nothing is booked or paid until you confirm an option with our team."], ["Can you guarantee a visa?", "No. Visa decisions rest solely with the relevant authorities. We help you prepare."], ["Do I need exact dates?", "No. Share a flexible period and we will work from there."], ["What should I not send?", "Do not include passport numbers, identity documents or payment details in your brief."]]} />,
});
