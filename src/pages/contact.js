import { useState } from 'react';
import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import {
  FaEnvelope, FaPhoneAlt, FaFacebookF, FaMapMarkerAlt, FaClock,
} from 'react-icons/fa';

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', msg: '' });

    if (!form.firstName || !form.lastName || !form.email || !form.subject || !form.message) {
      setStatus({ type: 'error', msg: 'Please complete all fields.' });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus({ type: 'success', msg: 'Thanks! Your message has been sent.' });
        setForm({ firstName: '', lastName: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', msg: data.error || 'Something went wrong. Please try again.' });
      }
    } catch {
      setStatus({ type: 'error', msg: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      <Seo title="Contact Golden Nails | Golden Valley, MN" description="Questions or special requests? Call (763) 746-4049, email goldennailsgv@gmail.com, or send us a message. Golden Nails, 7752 Hwy 55, Golden Valley." path="/contact" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-28 md:pt-36 pb-10">
        <div className="mb-12">
          <PageHeader eyebrow="Say hello" title="Contact us">
            Have a question or special request? Send us a message or reach us directly.
          </PageHeader>
        </div>

        {/* 2-column: form + info card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="card p-6 md:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-ink mb-1.5">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  className="field"
                  placeholder="Jane"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink mb-1.5">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  className="field"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink mb-1.5">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="field"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink mb-1.5">Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="field"
                placeholder="Booking question, special request, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink mb-1.5">Message</label>
              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                className="field"
                placeholder="Write your message here..."
              />
            </div>

            {status.msg && (
              <div
                className={`rounded-xl px-4 py-3 text-sm ${
                  status.type === 'success'
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}
              >
                {status.msg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? 'Sending…' : 'Send Message'}
            </button>
          </form>

          {/* INFO CARD */}
          <div className="card p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold mb-6">Contact details</h2>
            <div className="space-y-4 text-neutral-800">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-brand-deep" />
                <span>goldennailsgv@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-brand-deep" />
                <span>(763) 746-4049</span>
              </div>
              <a
                href="https://www.facebook.com/golden.nails.96"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-brand-deep"
              >
                <FaFacebookF className="text-brand-deep" />
                <span>Facebook Page</span>
              </a>
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-brand-deep" />
                <span>7752 Hwy 55, Golden Valley, MN 55427</span>
              </div>
              <div className="flex items-start gap-3">
                <FaClock className="text-brand-deep mt-1" />
                <div className="space-y-1">
                  <div>Mon–Fri: 10 AM–8 PM</div>
                  <div>Sat: 9 AM–6 PM</div>
                  <div>Sun: 12 PM–5 PM</div>
                </div>
              </div>
            </div>

            {/* Optional map embed — remove if you don’t want it */}
            <div className="mt-6">
              <iframe
                title="Golden Nails Map"
                className="w-full h-56 rounded-2xl border border-ink/10"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=7752%20Hwy%2055,%20Golden%20Valley,%20MN%2055427&output=embed"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
