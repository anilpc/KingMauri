import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-ivory">
        <div className="container-narrow flex min-h-[80vh] flex-col items-center justify-center py-24 text-center">
          <p className="eyebrow text-gold-light">San Ramon, California</p>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            Honey Fit for <span className="text-gold-light">Royalty</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75">
            Small-batch, backyard-harvested honey — crafted in limited
            quantities, bottled by hand, and made to be given as a gift.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/products" className="btn-primary bg-gold-dark hover:bg-gold-light hover:text-ink">
              Explore the Honey
            </Link>
            <Link
              href="/about"
              className="btn-secondary border-ivory/40 text-ivory hover:border-gold-light hover:text-gold-light"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Intro / brand statement */}
      <section className="py-24">
        <div className="container-narrow max-w-2xl text-center">
          <SectionHeading eyebrow="A Note From the Hive" title="Crafted, Not Manufactured" center />
          <p className="mt-8 text-base leading-relaxed text-ink/70">
            Every jar of King Mauri Honey comes from a handful of backyard
            hives, harvested in small batches throughout the season. We
            don&apos;t chase volume — we chase flavor, purity, and a jar worth
            giving to someone you love.
          </p>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-parchment/40 py-24">
        <div className="container-narrow">
          <SectionHeading eyebrow="The Collection" title="Featured Honey" center />
          <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/products" className="btn-secondary">
              View Full Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Gifting callout */}
      <section className="py-24">
        <div className="container-narrow grid items-center gap-12 md:grid-cols-2">
          <div className="aspect-[4/3] bg-gradient-to-br from-gold-light/40 via-parchment to-gold/20" />
          <div>
            <SectionHeading eyebrow="Gifting" title="A Gift Worth Giving" />
            <p className="mt-6 text-base leading-relaxed text-ink/70">
              Whether it&apos;s a hostess gift, a thank-you, or a holiday
              tradition, King Mauri Honey is designed to feel special the
              moment it&apos;s unwrapped.
            </p>
            <Link href="/where-to-buy" className="mt-8 inline-block">
              <span className="btn-primary">Find Where to Buy</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
