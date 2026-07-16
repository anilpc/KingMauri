export default function SectionHeading({
  eyebrow,
  title,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 font-serif text-4xl leading-tight text-ink md:text-5xl">
        {title}
      </h2>
      <div className={`divider-gold mt-5 ${center ? "mx-auto" : ""}`} />
    </div>
  );
}
