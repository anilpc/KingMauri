import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col">
      <div className="aspect-[4/5] w-full overflow-hidden bg-parchment">
        {/* Replace with real product photography */}
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gold-light/40 via-parchment to-gold/20 text-gold-dark/60">
          <span className="font-serif text-lg">{product.name}</span>
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl text-ink">{product.name}</h3>
          <p className="mt-1 text-sm text-ink/60">{product.size}</p>
        </div>
        <p className="whitespace-nowrap font-serif text-lg text-gold-dark">
          {product.price}
        </p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">
        {product.description}
      </p>
    </div>
  );
}
