import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/tours")({
  head: () => pageHead("Tours", "Travel experiences planned around your destination, dates and interests."),
  component: () => <InfoPage eyebrow="SERVICE · TUR" title="Tours" intro="Travel experiences planned around your destination, dates and interests." service="Tours" items={[["Your interests first", "Culture, nature, a city break or a quieter pace — tell us what matters to you."], ["Practical planning", "We help connect the tour with your flights, stay and ground transport."]]} />,
});
