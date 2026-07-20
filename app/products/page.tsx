import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = {
  title: "Honey Collection | King Mauri Honey",
};

export default function ProductsPage() {
  return (
    <section className="py-24">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="The Collection"
          title="Our Honey"
          center
        />
        <p className="mx-auto mt-6 max-w-xl text-center text-base leading-relaxed text-ink/70">
          Harvested in small batches throughout the season. Quantities are
          limited — once a batch is gone, it&apos;s gone until next bloom.
        </p>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-xl text-center text-sm leading-relaxed text-ink/60">
          Honey crystallization is natural and a sign of purity. Return it to
          liquid by placing the jar in warm water or sunlight and stirring
          gently.
        </p>

        <div className="mt-16 border border-gold/30 bg-parchment/40 p-10 text-center">
          <p className="font-serif text-2xl text-ink">
            Pickup in San Ramon, or ask about local delivery.
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm text-ink/70">
            As a California Cottage Food Operation, we sell directly —
            no retail stockists yet. See{" "}
            <a href="/where-to-buy" className="text-gold-dark underline">
              Where to Buy
            </a>{" "}
            for current locations, or{" "}
            <a href="/contact" className="text-gold-dark underline">
              contact us
            </a>{" "}
            to place a direct order.
          </p>
        </div>
      </div>
    </section>
  );
}
