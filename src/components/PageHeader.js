// Shared heading block for inner pages: one clear title and one supporting line.
export default function PageHeader({ title, children }) {
  return (
    <header className="text-center max-w-2xl mx-auto">
      <h1 className="section-title">{title}</h1>
      {children && <p className="mt-4 text-lg text-ink/75">{children}</p>}
    </header>
  );
}
