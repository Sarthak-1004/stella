import { useState } from 'react';
import { Check, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ContactUsPage() {
  const { openWhatsAppModal } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
      <div>
        <h1 className="font-display text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] font-semibold text-charcoal-black">
          Contact &amp; Enquiry
        </h1>
        <p className="font-body text-sm text-on-surface-variant mt-1 text-pretty">
          Message us on WhatsApp for fabric swatches, bulk dining sets, or showroom visits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Direct WhatsApp & Showroom Info */}
        <section className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-6 h-6 text-terracotta-deep" aria-hidden="true" />
              <h2 className="font-headline text-2xl font-medium text-charcoal-black">
                WhatsApp Concierge
              </h2>
            </div>
            <p className="font-body text-sm text-on-surface leading-relaxed">
              Get real-time chair photos, dimension checks, and friendly recommendations.
            </p>
            <button
              type="button"
              onClick={() => openWhatsAppModal()}
              className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-terracotta-deep text-on-terracotta-deep font-label text-sm font-semibold hover:bg-charcoal-black transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-title text-[15px] font-semibold text-charcoal-black">Showroom</h3>
                <p className="font-body text-xs text-on-surface-variant">
                  214 Mercer St, Design District
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-title text-[15px] font-semibold text-charcoal-black">Hours</h3>
                <p className="font-body text-xs text-on-surface-variant tabular-nums">
                  Mon–Sat, 10:00 AM – 7:00 PM
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-title text-[15px] font-semibold text-charcoal-black">Email</h3>
                <p className="font-mono text-xs text-on-surface-variant">
                  hello@sellaseating.com
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Enquiry Form */}
        <section
          id="contact-form"
          className="lg:col-span-7 p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant"
        >
          <h2 className="font-headline text-2xl font-medium text-charcoal-black mb-4">
            Send an Enquiry
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="c-name" className="font-label text-xs font-semibold text-charcoal-black">
                Full Name
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Elena Rossi"
                className="min-h-11 px-3.5 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="c-phone" className="font-label text-xs font-semibold text-charcoal-black">
                Phone or WhatsApp Number
              </label>
              <input
                id="c-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 234-8910"
                className="min-h-11 px-3.5 rounded-lg bg-surface border border-outline-variant font-mono text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="c-msg" className="font-label text-xs font-semibold text-charcoal-black">
                Which chair or space can we help with?
              </label>
              <textarea
                id="c-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Looking for 6 dining chairs in natural oak..."
                className="p-3.5 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <button
              type="submit"
              className="min-h-12 px-6 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors"
            >
              Send Message
            </button>

            {submitted && (
              <div className="p-3.5 rounded-xl bg-terracotta-soft text-on-terracotta-soft flex items-center gap-2 font-body text-sm">
                <Check className="w-4 h-4 text-terracotta-deep shrink-0" aria-hidden="true" />
                <span>Thank you — our showroom team will reply shortly.</span>
              </div>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}
