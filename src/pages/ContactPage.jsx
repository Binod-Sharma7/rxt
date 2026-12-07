import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { MapPin, Phone, Mail } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const EMAILJS_SERVICE_ID = 'service_x4dpdti';
const EMAILJS_TEMPLATE_ID = 'template_pf40izc';
const EMAILJS_PUBLIC_KEY = 'EUfd2WKFqyZwehm50';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback({ type: '', text: '' });

    if (!form.name || !form.email || !form.subject || !form.message) {
      setFeedback({ type: 'error', text: 'Please fill in all contact form fields.' });
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          title: form.subject
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setFeedback({ type: 'success', text: 'Message sent successfully.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setFeedback({ type: 'error', text: error.message || 'Could not send your message. Please try again later.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeading eyebrow="Contact" title="Let's make something useful." description="Have a question or a project in mind? Get in touch with the ReforgedX team." />

      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-3xl bg-stone-900 p-5 text-white sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Contact information</p>
          <div className="mt-6 space-y-3">
            <a href="tel:+9779708669389" className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]">
              <Phone size={19} className="mt-0.5 shrink-0 text-emerald-300" />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400">Phone</p>
                <p className="mt-1 text-sm font-medium text-white">+977 9708669389</p>
              </div>
            </a>
            <a href="mailto:sharmabinod9844976377@gmail.com" className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]">
              <Mail size={19} className="mt-0.5 shrink-0 text-emerald-300" />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400">Email</p>
                <p className="mt-1 break-all text-sm font-medium text-white">sharmabinod9844976377@gmail.com</p>
              </div>
            </a>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <MapPin size={19} className="mt-0.5 shrink-0 text-emerald-300" />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400">Location</p>
                <p className="mt-1 text-sm font-medium text-white">Lamachaur, Pokhara, Kaski, Nepal</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 p-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400">Follow ReforgedX</p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61592229504780"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-stone-200 transition hover:border-emerald-400 hover:text-emerald-300"
                >
                  <span className="text-emerald-300"><FacebookIcon /></span>
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/reforgedx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-stone-200 transition hover:border-emerald-400 hover:text-emerald-300"
                >
                  <span className="text-emerald-300"><InstagramIcon /></span>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Send a message</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-900">Tell us how we can help.</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-stone-700">Name</span>
              <input name="name" value={form.name} onChange={handleChange} required className="brand-field" autoComplete="name" />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-stone-700">Email</span>
              <input name="email" type="email" value={form.email} onChange={handleChange} required className="brand-field" autoComplete="email" />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-stone-700">Subject</span>
              <input name="subject" value={form.subject} onChange={handleChange} required className="brand-field" />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-stone-700">Message</span>
              <textarea name="message" rows={5} value={form.message} onChange={handleChange} required className="brand-field min-h-32 resize-y" />
            </label>
            {feedback.text ? (
              <p role={feedback.type === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${feedback.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
                {feedback.text}
              </p>
            ) : null}
            <button type="submit" disabled={sending} className="brand-btn brand-btn-primary w-full sm:w-auto">
              {sending ? 'Sending...' : 'Send message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
