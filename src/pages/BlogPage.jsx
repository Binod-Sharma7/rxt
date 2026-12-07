import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StateCard from '../components/StateCard';
import { getBlogs } from '../services/api';

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [loadedQuery, setLoadedQuery] = useState(null);
  const loading = loadedQuery !== query;

  useEffect(() => {
    let active = true;
    getBlogs(query)
      .then((response) => {
        if (!active) return;
        setBlogs(response.data || []);
        setError('');
      })
      .catch((fetchError) => {
        if (active) setError(fetchError.message || 'Could not load stories.');
      })
      .finally(() => {
        if (active) setLoadedQuery(query);
      });
    return () => { active = false; };
  }, [query]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Stories & ideas"
        title="Notes from a more circular way to make."
        description="Explore ReforgedX stories on materials, design, and sustainable manufacturing."
      />
      <label className="relative block max-w-xl">
        <span className="sr-only">Search stories</span>
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search stories" className="brand-field pl-11" />
      </label>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2">
          {[0, 1, 2, 3].map((item) => <div key={item} className="animate-pulse rounded-3xl border border-stone-200 bg-white p-5"><div className="aspect-[16/8] rounded-2xl bg-stone-100" /><div className="mt-5 h-3 w-1/3 rounded-full bg-stone-100" /><div className="mt-3 h-6 w-2/3 rounded-full bg-stone-100" /><div className="mt-3 h-4 w-full rounded-full bg-stone-100" /></div>)}
        </div>
      ) : error ? (
        <StateCard tone="error" title="Unable to load stories" description={error} />
      ) : blogs.length === 0 ? (
        <StateCard title="No stories yet" description="New stories and design notes will appear here when available." />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {blogs.map((blog) => (
            <article key={blog.id || blog._id || blog.title} className="overflow-hidden rounded-3xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
              {blog.image ? <img src={blog.image} alt="" loading="lazy" className="aspect-[16/8] w-full object-cover" /> : null}
              <div className="p-5 sm:p-6">
                {blog.category ? <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">{blog.category}</p> : null}
                <h2 className="mt-2 text-xl font-semibold leading-snug text-stone-900">{blog.title}</h2>
                {blog.excerpt ? <p className="mt-3 text-sm leading-6 text-stone-600">{blog.excerpt}</p> : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogPage;
