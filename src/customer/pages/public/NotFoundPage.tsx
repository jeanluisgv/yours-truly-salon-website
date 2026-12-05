import { Link } from "react-router";
import { Section, buttonClasses } from "../../../ui";

export function NotFoundPage() {
  return (
    <Section title="Page not found" intro="The page you're looking for doesn't exist or has moved.">
      <Link to="/" className={buttonClasses()}>
        Back to home
      </Link>
    </Section>
  );
}
