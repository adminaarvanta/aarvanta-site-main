import PageHero from "@/components/ui/PageHero";
import { PillLink } from "@/components/site/blocks";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Error 404"
      title="This page took a wrong turn."
      accent="a wrong turn."
      subtitle="The page you're looking for has moved or never existed. Let's get you back on track."
    >
      <div className="cx-acts">
        <PillLink href="/">Back to home</PillLink>
        <PillLink href="/contact" variant="ghost" icon={false}>
          Contact us
        </PillLink>
      </div>
    </PageHero>
  );
}
