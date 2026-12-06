// Shared heading block for inner pages.
export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="text-center max-w-2xl mx-auto">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="section-title">{title}</h1>
      {children && <p className="mt-4 text-lg text-ink/65">{children}</p>}
    </header>
  );
}
