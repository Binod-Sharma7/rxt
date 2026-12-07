import { useRef, useState } from 'react';
import { FileUp, Layers3, Send } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { createCustomOrder } from '../services/api';
import { useAuth } from '../context/AuthContext';

const initialForm = (user) => ({
  name: user?.name || '',
  email: user?.email || '',
  phone: user?.phone || '',
  address: user?.address || '',
  selectedColor: '',
  description: '',
  quantity: 1,
  colors: '',
  category: 'custom-products'
});

const CustomOrderPage = () => {
  const { token, user } = useAuth();
  const [form, setForm] = useState(() => initialForm(user));
  const [files, setFiles] = useState({ imageFile: null, stlFile: null });
  const [feedback, setFeedback] = useState({ tone: '', text: '' });
  const [sending, setSending] = useState(false);
  const formRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleFileChange = (event) => {
    const { name, files: fileList } = event.target;
    setFiles((current) => ({ ...current, [name]: fileList[0] || null }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback({ tone: '', text: '' });
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, String(value)));
    if (files.imageFile) formData.append('imageFile', files.imageFile);
    if (files.stlFile) formData.append('stlFile', files.stlFile);

    setSending(true);
    try {
      await createCustomOrder(formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
      });
      setFeedback({ tone: 'success', text: 'Your custom request has been submitted.' });
      setForm(initialForm(user));
      setFiles({ imageFile: null, stlFile: null });
      formRef.current?.reset();
    } catch (error) {
      setFeedback({ tone: 'error', text: error.message || 'Could not submit your request. Please try again.' });
    } finally {
      setSending(false);
    }
  };

  const fieldClass = 'brand-field';
  const labelClass = 'block space-y-1.5 text-sm font-medium text-stone-700';

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Custom manufacturing"
        title="Tell us what you want to make."
        description="Share your idea, provide the details, and upload a reference image or STL model. Our team will review your request and follow up about feasibility and pricing."
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <form ref={formRef} onSubmit={handleSubmit} className="brand-panel space-y-7 p-5 sm:p-8">
          <section>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Layers3 size={18} /></span>
              <div>
                <h2 className="font-semibold text-stone-900">Your project</h2>
                <p className="text-xs text-stone-500">A few details help us understand your idea.</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>Name
                <input name="name" value={form.name} onChange={handleChange} required className={fieldClass} autoComplete="name" />
              </label>
              <label className={labelClass}>Email
                <input name="email" type="email" value={form.email} onChange={handleChange} required className={fieldClass} autoComplete="email" />
              </label>
              <label className={labelClass}>Phone number
                <input name="phone" type="tel" value={form.phone} onChange={handleChange} className={fieldClass} autoComplete="tel" />
              </label>
              <label className={labelClass}>Product category
                <select name="category" value={form.category} onChange={handleChange} className={fieldClass}>
                  <option value="custom-products">Custom Products</option>
                  <option value="lithophanes">Lithophanes</option>
                  <option value="decorative-items">Decorative Items</option>
                  <option value="lamps">Lamps</option>
                </select>
              </label>
              <label className={`${labelClass} sm:col-span-2`}>Describe your idea
                <textarea name="description" value={form.description} onChange={handleChange} rows={5} required className={`${fieldClass} min-h-32 resize-y`} placeholder="Tell us about the intended use, dimensions, and any details that matter." />
              </label>
            </div>
          </section>

          <section className="border-t border-stone-200 pt-6">
            <h2 className="font-semibold text-stone-900">Specifications</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <label className={labelClass}>Quantity
                <input name="quantity" type="number" min={1} value={form.quantity} onChange={handleChange} required className={fieldClass} />
              </label>
              <label className={labelClass}>Preferred color
                <input name="selectedColor" value={form.selectedColor} onChange={handleChange} placeholder="Optional" className={fieldClass} />
              </label>
              <label className={labelClass}>Other colors
                <input name="colors" value={form.colors} onChange={handleChange} placeholder="Optional" className={fieldClass} />
              </label>
              <label className={`${labelClass} sm:col-span-3`}>Delivery address
                <input name="address" value={form.address} onChange={handleChange} className={fieldClass} autoComplete="street-address" />
              </label>
            </div>
          </section>

          <section className="border-t border-stone-200 pt-6">
            <h2 className="font-semibold text-stone-900">Reference files</h2>
            <p className="mt-1 text-sm text-stone-600">Add a reference image for a lithophane or an STL file for a custom model.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                { name: 'imageFile', label: 'Reference image', accept: 'image/*', hint: 'Image file' },
                { name: 'stlFile', label: '3D model', accept: '.stl,model/stl', hint: 'STL model' }
              ].map((file) => (
                <label key={file.name} className="cursor-pointer rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-5 transition hover:border-emerald-400 hover:bg-white">
                  <span className="flex items-center gap-3 text-sm font-semibold text-stone-800">
                    <FileUp size={18} className="text-emerald-700" /> {file.label}
                  </span>
                  <span className="mt-2 block truncate text-xs text-stone-500">{files[file.name]?.name || `Choose ${file.hint}`}</span>
                  <input name={file.name} type="file" accept={file.accept} onChange={handleFileChange} className="sr-only" />
                </label>
              ))}
            </div>
          </section>

          {feedback.text ? (
            <p role={feedback.tone === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${feedback.tone === 'error' ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-emerald-200 bg-emerald-50 text-emerald-800'}`}>
              {feedback.text}
            </p>
          ) : null}
          <button type="submit" disabled={sending} className="brand-btn brand-btn-primary w-full sm:w-auto">
            <Send size={16} /> {sending ? 'Submitting request...' : 'Submit custom request'}
          </button>
        </form>

        <aside className="rounded-3xl bg-stone-900 p-6 text-white lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">What happens next</p>
          <ol className="mt-5 space-y-5">
            {[
              ['01', 'We review your request and any files.'],
              ['02', 'We follow up to confirm the design and requirements.'],
              ['03', 'Pricing and production details are shared before you proceed.']
            ].map(([number, text]) => (
              <li key={number} className="flex gap-3 border-t border-white/10 pt-4">
                <span className="text-xs font-semibold text-emerald-300">{number}</span>
                <span className="text-sm leading-6 text-stone-200">{text}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
};

export default CustomOrderPage;
