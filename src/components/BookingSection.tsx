import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT_PHONE, buildWhatsAppUrl } from '../data/pujas';

export function BookingSection() {
  const defaultWhatsappHref = buildWhatsAppUrl(
    'नमस्ते पंडित गौतम गुरु जी 🙏 मुझे पूजा की बुकिंग करनी है। कृपया जानकारी दें।'
  );

  return (
    <section
      id="booking"
      className="bg-[#fafafa] border-t border-stone-200 text-stone-900 py-20 lg:py-24"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-sm font-medium text-[#b45309] mb-2.5">
          सीधा संपर्क एवं परामर्श
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[#6d1a04]">
          पूजा एवं अनुष्ठान बुकिंग
        </h2>
        <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-stone-600 max-w-2xl mx-auto">
          पूजा की तिथि, मुहूर्त एवं बुकिंग के लिए सीधे कॉल करें या WhatsApp पर
          संदेश भेजें।
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
          <a
            href={`tel:${CONTACT_PHONE}`}
            className="flex flex-col items-center justify-center gap-3 p-7 rounded-xl bg-white border border-stone-200 hover:border-[#6d1a04]/40 text-stone-900 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d1a04]"
          >
            <span className="w-12 h-12 rounded-full bg-[#6d1a04]/8 text-[#6d1a04] flex items-center justify-center">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl text-[#6d1a04] leading-none">
              कॉल करके बुक करें
            </span>
            <span className="text-base font-semibold tabular-nums text-stone-800">
              {CONTACT_PHONE}
            </span>
          </a>

          <a
            href={defaultWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-3 p-7 rounded-xl bg-[#15803d] hover:bg-[#116932] text-white transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803d] focus-visible:ring-offset-2"
          >
            <span className="w-12 h-12 rounded-full bg-white/15 text-white flex items-center justify-center">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl leading-none">
              WhatsApp बुकिंग
            </span>
            <span className="text-sm sm:text-base font-medium text-white/90">
              सीधे संदेश भेजें
            </span>
          </a>
        </div>

        <p className="mt-8 text-sm text-stone-500">
          श्री महाकाल की नगरी — उज्जैन, मध्य प्रदेश
        </p>
      </div>
    </section>
  );
}
