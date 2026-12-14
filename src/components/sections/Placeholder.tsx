interface PlaceholderProps {
  title: string;
}

export default function Placeholder({ title }: PlaceholderProps) {
  return (
    <section>
      <h2 style={{ fontFamily: "var(--font-title)", fontSize: "20px" }}>
        {title}
      </h2>
      <p>Sección en construcción...</p>
    </section>
  );
}