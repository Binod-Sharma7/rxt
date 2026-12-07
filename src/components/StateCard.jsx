const StateCard = ({ title, description, action, tone = 'default', icon }) => {
  const toneClasses = {
    default: 'border-stone-200 bg-white text-stone-700',
    error: 'border-rose-200 bg-rose-50 text-rose-700',
    success: 'border-emerald-200 bg-emerald-50 text-emerald-700'
  };

  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-3xl border p-8 text-center shadow-sm ${toneClasses[tone] || toneClasses.default}`}>
      {icon ? <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-stone-50">{icon}</div> : null}
      <p className="text-base font-semibold">{title}</p>
      {description ? <p className="mx-auto mt-2 max-w-xl text-sm leading-6 opacity-85">{description}</p> : null}
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
};

export default StateCard;
