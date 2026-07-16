import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Where to Buy | King Mauri Honey",
};

// Placeholder markets — update with real, current locations/dates.
const markets = [
  {
    name: "San Ramon Farmers Market",
    schedule: "Saturdays, 9am–1pm",
    address: "[Address placeholder]",
  },
];

export default function WhereToBuyPage() {
  return (
    <section className="py-24">
      <div className="container-narrow max-w-3xl">
        <SectionHeading eyebrow="Find Us" title="Where to Buy" />

        <p className="mt-8 text-base leading-relaxed text-ink/70">
          As a California Cottage Food Operation, King Mauri Honey sells
          directly to customers — at farmers markets, by direct order, and
          soon online (California residents only). We don&apos;t sell
          through retail stockists.
        </p>

        <div className="mt-14 space-y-6">
          {markets.map((market) => (
            <div
              key={market.name}
              className="flex flex-col justify-between gap-2 border-t border-gold/30 pt-6 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-serif text-xl text-ink">{market.name}</h3>
                <p className="mt-1 text-sm text-ink/60">{market.address}</p>
              </div>
              <p className="text-sm uppercase tracking-widest2 text-gold-dark">
                {market.schedule}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 border border-gold/30 bg-parchment/40 p-10 text-center">
          <p className="font-serif text-2xl text-ink">Prefer a direct order?</p>
          <p className="mt-3 text-sm text-ink/70">
            Reach out and we&apos;ll arrange local pickup or delivery.
          </p>
          <a href="/contact" className="btn-primary mt-6 inline-flex">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
