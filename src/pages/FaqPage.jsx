import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import StateCard from '../components/StateCard';
import { getFaqs } from '../services/api';

const FaqPage = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getFaqs()
      .then((response) => {
        setFaqs(response.data || []);
        setError('');
      })
      .catch((fetchError) => {
        setFaqs([]);
        setError(fetchError.message || 'Could not load FAQs');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Help center" title="Frequently asked questions" description="Find answers about ordering, shipping, materials, and working with ReforgedX." />
      <div className="grid gap-3">
        {loading ? <p className="rounded-2xl border border-stone-200 bg-white p-5 text-sm text-stone-600">Loading FAQs...</p> : null}
        {error ? <StateCard tone="error" title="Unable to load FAQs" description={error} /> : null}
        {!loading && !error && faqs.length === 0 ? <StateCard title="No FAQs available" description="Frequently asked questions will appear here when available." /> : null}
        {!loading && !error && faqs.map((faq, index) => (
          <details key={`${faq.question}-${index}`} className="group rounded-2xl border border-stone-200 bg-white p-5 transition open:border-emerald-200 sm:p-6">
            <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-stone-900 marker:hidden sm:text-lg">
              <span className="flex items-center justify-between gap-4">
                {faq.question}
                <span className="text-xl font-normal text-emerald-700 transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-4 max-w-3xl border-t border-stone-100 pt-4 text-sm leading-7 text-stone-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
};

export default FaqPage;
