import { Link } from 'react-router-dom';
import { ArrowUpRight, Recycle } from 'lucide-react';

const Footer = ({ compact = false }) => {
  if (compact) {
    return (
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-stone-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>ReforgedX Technologies · Rethink. Recycle. Recreate.</p>
          <Link to="/contact" className="font-semibold text-emerald-700 transition hover:text-emerald-800">Need help? Contact us</Link>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-stone-950 text-white">
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:px-8 lg:py-16">
      <div>
        <Link to="/" className="inline-flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-white">
            <Recycle size={23} />
          </span>
          <span>
            <span className="block text-lg font-bold tracking-tight">ReforgedX</span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-stone-400">Technologies</span>
          </span>
        </Link>
        <p className="mt-5 max-w-md text-sm leading-7 text-stone-300">
          Reimagining plastic waste through material innovation, recycling, and additive manufacturing.
        </p>
        <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
          Rethink. Recycle. Recreate.
        </p>
      </div>
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">Explore</h3>
        <div className="mt-5 flex flex-col gap-3 text-sm text-stone-200">
          <Link to="/products" className="transition hover:text-emerald-300">Products</Link>
          <Link to="/custom-order" className="transition hover:text-emerald-300">Custom orders</Link>
          <Link to="/about" className="transition hover:text-emerald-300">About ReforgedX</Link>
          <Link to="/blog" className="transition hover:text-emerald-300">Stories</Link>
          <Link to="/faq" className="transition hover:text-emerald-300">FAQs</Link>
        </div>
      </div>
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">Connect</h3>
        <p className="mt-5 text-sm text-stone-200">Lamachaur, Pokhara, Kaski, Nepal</p>
        <a href="tel:+9779708669389" className="mt-2 inline-block text-sm text-stone-300 transition hover:text-emerald-300">+977 9708669389</a>
        <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-white">
          Contact our team <ArrowUpRight size={16} />
        </Link>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://www.facebook.com/profile.php?id=61592229504780" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-stone-200 transition hover:border-emerald-400 hover:text-emerald-300">Facebook</a>
          <a href="https://www.instagram.com/reforgedx/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-stone-200 transition hover:border-emerald-400 hover:text-emerald-300">Instagram</a>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>ReforgedX Technologies</p>
        <p>Designing value from recovered materials.</p>
      </div>
    </div>
    </footer>
  );
};

export default Footer;
