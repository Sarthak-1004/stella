import { useEffect, useState } from 'react';
import { Check, MessageCircle, Send, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function WhatsAppModal() {
  const { whatsAppModal, closeWhatsAppModal } = useStore();
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (whatsAppModal) {
      setMessage(whatsAppModal.prefilledMessage);
      setSent(false);
    }
  }, [whatsAppModal]);

  if (!whatsAppModal) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
    >
      <div
        onClick={closeWhatsAppModal}
        className="fixed inset-0 bg-charcoal-black/55"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden shadow-xl">
        <div className="px-5 py-4 bg-charcoal-black text-on-primary flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-5 h-5 text-accent" aria-hidden="true" />
            <div>
              <h3 id="wa-modal-title" className="font-title text-base font-semibold">
                {whatsAppModal.title}
              </h3>
              <p className="font-body text-xs text-surface-container">
                Design District Showroom · Typically replies in 10 mins
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeWhatsAppModal}
            aria-label="Close WhatsApp concierge"
            className="w-9 h-9 rounded-full hover:bg-dark-grey flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {sent ? (
          <div className="p-6 flex flex-col items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-terracotta-soft text-terracotta-deep flex items-center justify-center">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="font-headline text-xl font-medium text-charcoal-black">
              Message Sent to Concierge
            </h4>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              Our seating specialists received your enquiry{phone ? ` for ${phone}` : ''}. We will share wood &amp; fabric swatch photos shortly.
            </p>
            <button
              type="button"
              onClick={closeWhatsAppModal}
              className="mt-2 min-h-[44px] px-6 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSend} className="p-5 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="wa-phone" className="font-label text-xs font-semibold text-charcoal-black">
                Your WhatsApp Number
              </label>
              <input
                id="wa-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 234-8910"
                className="min-h-11 px-3.5 rounded-lg bg-surface border border-outline-variant font-mono text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="wa-msg" className="font-label text-xs font-semibold text-charcoal-black">
                Enquiry Message
              </label>
              <textarea
                id="wa-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="p-3.5 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <button
              type="submit"
              className="min-h-12 px-5 rounded-full bg-terracotta-deep text-on-terracotta-deep font-label text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-charcoal-black transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Send WhatsApp Enquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
