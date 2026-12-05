import { Card, Section } from "../../../ui";

/** Phase 0 placeholder. Replaced by the real home page in Phase 1. */
export function HomePage() {
  return (
    <Section
      eyebrow="Coming soon"
      title="Our new website is on its way"
      intro="We're putting the finishing touches on our new site. In the meantime, call or text us to book."
    >
      <Card className="max-w-md">
        <p className="text-stone-600">Services, prices, our team and opening hours will be here shortly.</p>
      </Card>
    </Section>
  );
}
