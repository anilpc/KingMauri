import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | King Mauri Honey",
};

export default function ContactPage() {
  return (
    <section className="py-24">
      <div className="container-narrow grid gap-16 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Get in Touch" title="Contact Us" />
          <p className="mt-8 text-base leading-relaxed text-ink/70">
            Questions about a direct order, a farmers market appearance, or
            just want to say hello? Send us a note and we&apos;ll get back to
            you soon.
          </p>
          <p className="mt-6 text-sm text-ink/60">San Ramon, California</p>
          <a
            href="mailto:contact@kingmauri.com"
            className="mt-2 inline-block text-sm text-gold-dark hover:underline"
          >
            contact@kingmauri.com
          </a>
        </div>

        <ContactForm type="general" />
      </div>
    </section>
  );
}
