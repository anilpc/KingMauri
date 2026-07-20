export type Product = {
  slug: string;
  name: string;
  size: string;
  price: string;
  description: string;
};

// One honey, three sizes — pure backyard-harvested honey from our hives in
// San Ramon, CA. Unpasteurized, and free from additives and preservatives.
export const products: Product[] = [
  {
    slug: "pure-raw-honey-8oz",
    name: "Pure Raw Honey",
    size: "8 fl oz jar",
    price: "$12",
    description:
      "Our backyard harvest in its classic size — raw, unpasteurized, and free from additives and preservatives. Perfect for the tea drawer or as a thoughtful gift.",
  },
  {
    slug: "pure-raw-honey-16oz",
    name: "Pure Raw Honey",
    size: "16 fl oz jar",
    price: "$18",
    description:
      "The everyday jar for honey lovers — straight from our hives in San Ramon, unpasteurized and 100% pure. Nothing added, nothing taken away.",
  },
  {
    slug: "pure-raw-honey-32oz",
    name: "Pure Raw Honey",
    size: "32 fl oz jar",
    price: "$30",
    description:
      "Our largest jar, for households that go through honey the way we do. Raw and unprocessed to preserve its natural goodness.",
  },
];
