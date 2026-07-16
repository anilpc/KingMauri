import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Our Story | King Mauri Honey",
};

export default function AboutPage() {
  return (
    <section className="py-24">
      <div className="container-narrow max-w-3xl">
        <SectionHeading eyebrow="Our Story" title="Behind Every Jar" />

        <div className="mt-10 space-y-6 text-base leading-relaxed text-ink/70">
          <p>
            King Mauri Honey began in a backyard in San Ramon, California,
            with a handful of hives and a simple idea: honey should feel like
            a gift, not a commodity.
          </p>
          <p>
            [Placeholder — replace with your founding story: what drew you to
            beekeeping, why "King Mauri," and what makes your honey
            different. Anil, this is a great place for a personal, first-person
            note.]
          </p>
          <p>
            Every jar is harvested, bottled, and labeled by hand in small
            batches. We&apos;re a California Cottage Food Operation, which
            means what you&apos;re tasting was made close to home — not in a
            factory.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {[
            { label: "Backyard Hives", value: "Small-Scale" },
            { label: "Harvested", value: "By Hand" },
            { label: "Based In", value: "San Ramon, CA" },
          ].map((stat) => (
            <div key={stat.label} className="border-t border-gold/30 pt-4">
              <p className="font-serif text-2xl text-ink">{stat.value}</p>
              <p className="eyebrow mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
