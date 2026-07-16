import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Health Benefits of Honey | King Mauri Honey",
};

const benefits = [
  {
    title: "Raw & Unfiltered",
    body: "Our honey is minimally processed, retaining natural pollen, enzymes, and antioxidants often lost in mass-produced honey.",
  },
  {
    title: "Local Wildflower Sourcing",
    body: "Some people seek out local honey for its ties to the regional pollen profile. We harvest from hives foraging right here in the East Bay.",
  },
  {
    title: "A Natural Sweetener",
    body: "Honey can be used as an alternative to refined sugar in tea, baking, and everyday cooking.",
  },
  {
    title: "Antioxidant Properties",
    body: "Honey contains natural antioxidant compounds, particularly in darker, less-processed varieties like ours.",
  },
];

export default function HealthBenefitsPage() {
  return (
    <section className="py-24">
      <div className="container-narrow max-w-3xl">
        <SectionHeading eyebrow="Wellness" title="The Benefits of Raw Honey" />

        <div className="mt-12 space-y-10">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="border-t border-gold/30 pt-6">
              <h3 className="font-serif text-2xl text-ink">{benefit.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink/70">
                {benefit.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-16 text-xs leading-relaxed text-ink/50">
          These statements have not been evaluated by the Food and Drug
          Administration. King Mauri Honey is not intended to diagnose,
          treat, cure, or prevent any disease. Consult a physician before
          using honey as a remedy, and note that honey should not be given
          to children under 1 year of age.
        </p>
      </div>
    </section>
  );
}
