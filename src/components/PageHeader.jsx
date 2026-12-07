const PageHeader = ({ title, description, eyebrow }) => (
  <section className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">
    <div className="absolute inset-y-0 left-0 w-1 bg-emerald-500" />
    {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">{eyebrow}</p> : null}
    <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">{title}</h1>
    {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">{description}</p> : null}
  </section>
);

export default PageHeader;
