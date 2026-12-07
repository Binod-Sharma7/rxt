import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => (
  <Link to={`/products?category=${encodeURIComponent(category.id)}`} className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md">
    <div className="overflow-hidden bg-stone-100">
      {category.banner ? (
        <img src={category.banner} alt={category.name} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
      ) : (
        <div className="flex aspect-[16/10] items-center justify-center text-sm text-stone-500">Collection</div>
      )}
    </div>
    <div className="flex items-start justify-between gap-3 p-4">
      <div>
        <h3 className="text-base font-semibold text-stone-900">{category.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-5 text-stone-600">{category.description}</p>
      </div>
      <ArrowRight className="mt-1 shrink-0 text-emerald-700 transition group-hover:translate-x-1" size={18} />
    </div>
  </Link>
);

export default CategoryCard;
