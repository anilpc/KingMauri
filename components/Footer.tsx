import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink text-ivory">
      <div className="container-narrow grid gap-10 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">
            King Mauri <span className="text-gold-light">Honey</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
            Small-batch honey, backyard-harvested in San Ramon, California.
            Crafted in limited quantities. Made to be given.
          </p>
        </div>

        <div>
          <p className="eyebrow text-gold-light">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li><Link href="/about" className="hover:text-gold-light">Our Story</Link></li>
            <li><Link href="/products" className="hover:text-gold-light">Honey</Link></li>
            <li><Link href="/health-benefits" className="hover:text-gold-light">Health Benefits</Link></li>
            <li><Link href="/where-to-buy" className="hover:text-gold-light">Where to Buy</Link></li>
            <li><Link href="/wholesale" className="hover:text-gold-light">Wholesale</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold-light">Get in Touch</p>
          <p className="mt-4 text-sm text-ivory/80">San Ramon, California</p>
          <a
            href="mailto:contact@kingmauri.com"
            className="mt-2 inline-block text-sm text-ivory/80 hover:text-gold-light"
          >
            contact@kingmauri.com
          </a>
          <Link
            href="/contact"
            className="mt-4 inline-block text-sm uppercase tracking-widest2 text-gold-light hover:text-ivory"
          >
            Contact Us →
          </Link>
        </div>
      </div>

      <div className="border-t border-ivory/10 py-6 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} King Mauri Honey. All rights reserved. A California Cottage Food Operation.
      </div>
    </footer>
  );
}
