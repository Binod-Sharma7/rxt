const SectionHeading = ({ eyebrow, title, description, center = false }) => (
  <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
    {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">{eyebrow}</p> : null}
    <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">{title}</h2>
    {description ? <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">{description}</p> : null}
  </div>
);

export default SectionHeading;
