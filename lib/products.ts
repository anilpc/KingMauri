export type Product = {
  slug: string;
  name: string;
  size: string;
  price: string;
  description: string;
};

// Placeholder catalog — replace with real products, pricing, and photography.
export const products: Product[] = [
  {
    slug: "wildflower-raw-honey",
    name: "Wildflower Raw Honey",
    size: "8 oz jar",
    price: "$16",
    description:
      "Our signature harvest — raw and unfiltered, drawn from backyard hives foraging across San Ramon's wildflower bloom. Light, floral, and gently golden.",
  },
  {
    slug: "sage-blossom-honey",
    name: "Sage Blossom Honey",
    size: "8 oz jar",
    price: "$18",
    description:
      "A rare single-source harvest with a delicate, buttery sweetness. Limited quantities each season.",
  },
  {
    slug: "royal-gift-set",
    name: "The Royal Gift Set",
    size: "Two 4 oz jars, gift-boxed",
    price: "$32",
    description:
      "Our honey presented in a gold-foiled keepsake box — designed for gifting, thank-yous, and celebrations.",
  },
];
