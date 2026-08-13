export function StaticPage({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pb-20 lg:pt-8">
      <h1 className="text-ink text-[2.15rem] uppercase tracking-[0.04em] sm:text-4xl">
        {title}
      </h1>
      {lead ? (
        <p className="text-secondary mt-4 max-w-2xl text-sm leading-relaxed">
          {lead}
        </p>
      ) : null}
      <div className="text-ink mt-8 max-w-2xl space-y-4 text-sm leading-relaxed">
        {children}
      </div>
    </article>
  );
}
