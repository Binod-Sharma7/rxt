import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import StateCard from '../components/StateCard';
import { getCategories, getProducts } from '../services/api';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popularity');
  const selectedCategory = searchParams.get('category') || '';
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getProducts(), getCategories()])
      .then(([productsResponse, categoriesResponse]) => {
        if (!active) return;
        setProducts(productsResponse.data || []);
        setCategories(categoriesResponse.data || []);
        setError('');
      })
      .catch((fetchError) => {
        if (active) setError(fetchError.message || 'Could not load products.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedCategory) result = result.filter((product) => product.category === selectedCategory);
    if (query.trim()) {
      const term = query.trim().toLowerCase();
      result = result.filter((product) => `${product.name || ''} ${product.description || ''}`.toLowerCase().includes(term));
    }
    if (sort === 'price') result.sort((a, b) => a.price - b.price);
    else if (sort === 'popularity') result.sort((a, b) => b.popularity - a.popularity);
    else if (sort === 'newest') result.sort((a, b) => String(b.id).localeCompare(String(a.id)));
    return result;
  }, [products, query, selectedCategory, sort]);

  const handleCategorySelect = (categoryId) => {
    const nextCategory = selectedCategory === categoryId ? '' : categoryId;
    if (nextCategory) setSearchParams({ category: nextCategory });
    else setSearchParams({});
  };

  const currentCategory = categories.find((category) => category.id === selectedCategory);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="The catalog"
        title="Thoughtful products, made with purpose."
        description="Browse ReforgedX designs and discover pieces made through digital fabrication and creative manufacturing."
      />

      <section className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-600">
          <SlidersHorizontal size={15} className="text-emerald-700" /> Browse collections
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {[{ id: '', name: 'All products' }, ...categories].map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id || 'all'}
                type="button"
                onClick={() => handleCategorySelect(category.id)}
                aria-pressed={active}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${active ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 bg-white text-stone-600 hover:border-emerald-300 hover:text-emerald-700'}`}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="brand-field pl-11" />
          </label>
          <label className="flex items-center gap-3 text-xs font-medium text-stone-500">
            Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="brand-field min-w-40">
              <option value="popularity">Popularity</option>
              <option value="price">Price</option>
              <option value="newest">Newest</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">{currentCategory?.name || 'Product collection'}</p>
            <h2 className="mt-1 text-xl font-semibold text-stone-900">{currentCategory ? `Explore ${currentCategory.name}` : 'All products'}</h2>
          </div>
          {!loading && !error ? <p className="text-sm text-stone-500">{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}</p> : null}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <div key={index} className="animate-pulse overflow-hidden rounded-2xl border border-stone-200 bg-white"><div className="aspect-[4/3] bg-stone-100 sm:aspect-[3/2]" /><div className="space-y-2 p-2.5 sm:p-4"><div className="h-2.5 w-1/3 rounded-full bg-stone-100" /><div className="h-4 w-2/3 rounded-full bg-stone-100" /><div className="h-3 w-1/2 rounded-full bg-stone-100" /></div></div>)}
          </div>
        ) : error ? (
          <StateCard tone="error" title="Unable to load products" description={error} />
        ) : filteredProducts.length ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <StateCard title="No products found" description="Try another search or choose a different collection." />
        )}
      </section>
    </div>
  );
};

export default ProductsPage;
