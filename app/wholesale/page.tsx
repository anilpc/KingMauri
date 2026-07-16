import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Wholesale Inquiries | King Mauri Honey",
};

export default function WholesalePage() {
  return (
    <section className="py-24">
      <div className="container-narrow grid gap-16 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Partnerships" title="Wholesale Inquiries" />
          <p className="mt-8 text-base leading-relaxed text-ink/70">
            Interested in carrying King Mauri Honey? We&apos;re currently a
            Class A Cottage Food Operation, which means our wholesale
            capacity is limited today — but we&apos;d love to hear from cafes,
            gift shops, and event planners as we grow.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/70">
            Tell us about your business below and we&apos;ll follow up.
          </p>
        </div>

        <ContactForm type="wholesale" />
      </div>
    </section>
  );
}
