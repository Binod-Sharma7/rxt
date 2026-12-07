import { Recycle } from 'lucide-react';

const AuthPanel = ({ eyebrow = 'Circular technology', title = 'Materials with a new future.', description = 'ReforgedX brings recycling, material innovation, and additive manufacturing together.' }) => (
  <aside className="auth-brand-panel">
    <div>
      <div className="auth-brand-header">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-white">
          <Recycle size={23} />
        </span>
        <span>
          <span className="block font-bold tracking-tight">ReforgedX</span>
          <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.18em] text-stone-300">Technologies</span>
        </span>
      </div>
      <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">{eyebrow}</p>
      <h2 className="auth-brand-heading max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{title}</h2>
      <p className="auth-brand-description max-w-sm text-sm leading-6 text-stone-300">{description}</p>
    </div>
    <p className="mt-10 text-xs font-medium uppercase tracking-[0.18em] text-stone-400">Rethink. Recycle. Recreate.</p>
  </aside>
);

export default AuthPanel;
