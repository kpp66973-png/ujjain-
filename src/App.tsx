import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Phone } from 'lucide-react';
import { BookingSection } from './components/BookingSection';
import { GallerySection } from './components/GallerySection';
import { SacredMotif } from './components/SacredMotifs';
import { SafeImage } from './components/SafeImage';
import {
  ABOUT_IMAGE,
  CONTACT_PHONE,
  HERO_SLIDES,
  PUJA_CATEGORIES,
  PUJA_SERVICES,
  WHY_ITEMS,
  buildWhatsAppUrl,
  type PujaCategory,
} from './data/pujas';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PujaCategory>('all');
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredServices =
    activeCategory === 'all'
      ? PUJA_SERVICES
      : PUJA_SERVICES.filter((item) => item.category === activeCategory);

  const photoServices = filteredServices.filter((item) => Boolean(item.image));
  const motifServices = filteredServices.filter((item) => !item.image);

  const generalWhatsApp = buildWhatsAppUrl(
    'नमस्ते पंडित गौतम गुरु जी 🙏 मुझे पूजा की जानकारी चाहिए।'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900">
      {/* Top Bar: strict 3-zone contract on pure white */}
      <header className="sticky top-0 z-50 h-14 sm:h-16 bg-white/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="font-display text-lg sm:text-xl text-[#6d1a04] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d1a04] rounded"
          >
            पंडित गौतम गुरु जी
          </a>

          <nav
            aria-label="मुख्य नेविगेशन"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
          >
            <a
              href="#home"
              className="hover:text-[#6d1a04] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              होम
            </a>
            <a
              href="#about"
              className="hover:text-[#6d1a04] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              परिचय
            </a>
            <a
              href="#services"
              className="hover:text-[#6d1a04] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              पूजा सेवाएँ
            </a>
            <a
              href="#gallery"
              className="hover:text-[#6d1a04] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              गैलरी
            </a>
            <a
              href="#booking"
              className="hover:text-[#6d1a04] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              बुकिंग
            </a>
          </nav>

          <a
            href={`tel:${CONTACT_PHONE}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-md bg-[#6d1a04] hover:bg-[#541200] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d1a04] focus-visible:ring-offset-2"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>कॉल करें</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Home Hero with Auto-Changing Background Slideshow */}
        <section
          id="home"
          className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center justify-center overflow-hidden bg-stone-900"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${slide.position} transition-transform duration-[4500ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}

          {/* Measured contrast scrim for crisp readability across all 3 photos */}
          <div
            className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/48 to-black/68"
            aria-hidden="true"
          />

          <div className="relative z-20 max-w-3xl mx-auto px-5 sm:px-8 py-20 text-center text-white">
            <p
              className="font-display text-5xl sm:text-6xl text-[#ffdf8e] leading-none mb-4 drop-shadow"
              aria-hidden="true"
            >
              ॐ
            </p>
            <p className="text-sm sm:text-base font-medium text-[#ffdf8e] tracking-wide mb-3">
              उज्जैन — श्री महाकाल की पावन नगरी
            </p>
            <h1 className="font-display text-[clamp(2.35rem,5vw,4rem)] leading-[1.2] text-white mb-5 drop-shadow">
              पंडित गौतम गुरु जी
            </h1>
            <p className="text-base sm:text-lg leading-[1.85] text-white/95 max-w-2xl mx-auto">
              वैदिक विधि-विधान से सभी प्रकार की पूजा-पाठ, दोष निवारण पूजा एवं
              ग्रह शांति अनुष्ठान। श्रद्धा, भक्ति और शास्त्रोक्त विधि के साथ
              पूजा संपन्न करवाएँ।
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-md bg-white hover:bg-stone-100 text-[#6d1a04] font-semibold text-base tabular-nums transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>कॉल करें · {CONTACT_PHONE}</span>
              </a>
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-md bg-[#15803d] hover:bg-[#116932] text-white font-semibold text-base transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp बुकिंग</span>
              </a>
            </div>
          </div>

          {/* Previous / Next & Slide Selector Controls */}
          <div className="absolute bottom-6 left-0 right-0 z-20 flex items-center justify-center gap-3 px-4">
            <button
              type="button"
              onClick={() =>
                setCurrentSlide(
                  (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                )
              }
              aria-label="पिछली तस्वीर देखें"
              className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/65 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`तस्वीर ${index + 1} देखें`}
                  aria-current={index === currentSlide ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    index === currentSlide
                      ? 'w-7 bg-white'
                      : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
              }
              aria-label="अगली तस्वीर देखें"
              className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/65 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="py-20 lg:py-24 bg-white border-t border-stone-200"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6">
                <div className="h-[300.667px] rounded-xl overflow-hidden border border-stone-200">
                  <SafeImage
                    src={ABOUT_IMAGE}
                    alt="उज्जैन वैदिक पूजा कलश, दीपक, रुद्राक्ष एवं पुष्प"
                    className="w-full h-[300.667px] object-cover"
                    fallbackTitle="पंडित गौतम गुरु जी · उज्जैन"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-[#b45309] mb-2">
                  जय श्री महाकाल
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#6d1a04] leading-tight mb-6">
                  पंडित गौतम गुरु जी का परिचय
                </h2>
                <div className="space-y-4 text-base sm:text-[17px] leading-[1.9] text-stone-600">
                  <p>
                    उज्जैन की पावन नगरी में पंडित गौतम गुरु जी के माध्यम से
                    विभिन्न धार्मिक पूजा-पाठ, ग्रह शांति अनुष्ठान और दोष निवारण
                    पूजा की बुकिंग कर सकते हैं।
                  </p>
                  <p>
                    प्रत्येक पूजा-पाठ वैदिक परंपराओं, शुद्ध संकल्प और धार्मिक
                    विधि-विधान के अनुसार श्रद्धापूर्वक संपन्न करवाने के लिए सीधे
                    संपर्क करें।
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-stone-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-stone-600">
                  <span>धार्मिक अनुष्ठान</span>
                  <span aria-hidden="true" className="text-stone-300">
                    ·
                  </span>
                  <span>वैदिक पूजा</span>
                  <span aria-hidden="true" className="text-stone-300">
                    ·
                  </span>
                  <span>श्री महाकाल नगरी, उज्जैन</span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(
                      'नमस्ते पंडित गौतम गुरु जी, मुझे पूजा के संबंध में संपर्क करना है।'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-md bg-[#15803d] hover:bg-[#116932] text-white font-medium text-sm sm:text-base transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803d] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp संपर्क</span>
                  </a>
                  <a
                    href={`tel:${CONTACT_PHONE}`}
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#6d1a04] hover:text-[#541200] underline underline-offset-4 decoration-stone-300 transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{CONTACT_PHONE}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="py-20 lg:py-24 bg-[#fafafa] border-y border-stone-200"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[#b45309] mb-2">
                  वैदिक अनुष्ठान एवं दोष निवारण
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#6d1a04] leading-tight">
                  पंडित जी की सेवाएँ
                </h2>
                <p className="mt-2.5 text-base text-stone-600">
                  सभी प्रकार की पूजा एवं धार्मिक अनुष्ठान के लिए सीधे कॉल या
                  WhatsApp करें।
                </p>
              </div>

              <div
                role="tablist"
                aria-label="पूजा श्रेणी फ़िल्टर"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white border border-stone-200 self-start md:self-auto"
              >
                {PUJA_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d1a04] ${
                        isActive
                          ? 'bg-[#6d1a04] text-white'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {photoServices.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {photoServices.map((puja) => (
                  <article
                    key={puja.id}
                    className="group bg-white rounded-xl overflow-hidden border border-stone-200 flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
                      <SafeImage
                        src={puja.image!}
                        alt={puja.imageAlt ?? puja.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackTitle={puja.title}
                      />
                    </div>
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-stone-500 mb-2 tabular-nums">
                          <span>{puja.number}.</span>
                          <span>{puja.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{puja.subtitle}</span>
                        </div>
                        <h3 className="font-display text-2xl text-[#6d1a04] leading-snug mb-2">
                          {puja.title}
                        </h3>
                        <p className="text-[15px] leading-relaxed text-stone-600">
                          {puja.description} {puja.detail}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                        <a
                          href={buildWhatsAppUrl(puja.whatsappText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-md bg-[#15803d] hover:bg-[#116932] text-white text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803d]"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>WhatsApp बुकिंग</span>
                        </a>
                        <a
                          href={`tel:${CONTACT_PHONE}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6d1a04] hover:text-[#541200] underline-offset-4 hover:underline whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>कॉल करें</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {motifServices.length > 0 && (
              <div
                className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${
                  photoServices.length > 0 ? 'mt-7' : ''
                }`}
              >
                {motifServices.map((puja) => (
                  <article
                    key={puja.id}
                    className="bg-white rounded-xl p-6 sm:p-7 border border-stone-200 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <span className="text-xs font-medium text-stone-500 tabular-nums">
                          {puja.number}. {puja.categoryLabel}
                        </span>
                        {puja.motif && (
                          <SacredMotif
                            type={puja.motif}
                            className="w-11 h-11 text-[#b45309]/85 shrink-0"
                          />
                        )}
                      </div>
                      <h3 className="font-display text-2xl text-[#6d1a04] leading-snug mb-1.5">
                        {puja.title}
                      </h3>
                      <p className="text-xs text-stone-500 mb-3">
                        {puja.subtitle}
                      </p>
                      <p className="text-[15px] leading-relaxed text-stone-600">
                        {puja.description} {puja.detail}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                      <a
                        href={buildWhatsAppUrl(puja.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-md bg-[#15803d] hover:bg-[#116932] text-white text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803d]"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${CONTACT_PHONE}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6d1a04] hover:text-[#541200] underline-offset-4 hover:underline whitespace-nowrap"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>कॉल करें</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Why Contact Us — Editorial Numbered Commitments */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-[#b45309] mb-2">
                श्रद्धा एवं परंपरा
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#6d1a04] leading-tight">
                हमसे संपर्क क्यों करें?
              </h2>
              <p className="mt-2.5 text-base text-stone-600">
                आपकी पूजा बुकिंग और मुहूर्त मार्गदर्शन के लिए सरल, प्रत्यक्ष
                संपर्क सुविधा।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-stone-200">
              {WHY_ITEMS.map((item, idx) => (
                <div
                  key={item.number}
                  className={`py-8 md:py-9 ${
                    idx > 0
                      ? 'border-t md:border-t-0 md:border-l border-stone-200 md:pl-8'
                      : ''
                  } ${idx < WHY_ITEMS.length - 1 ? 'md:pr-8' : ''}`}
                >
                  <p className="font-display text-3xl text-[#b45309] tabular-nums mb-3">
                    {item.number}
                  </p>
                  <h3 className="font-display text-2xl text-[#6d1a04] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Photo Gallery Section */}
        <GallerySection />

        {/* Direct Call & WhatsApp Booking Section */}
        <BookingSection />
      </main>

      {/* Quiet White Footer */}
      <footer className="bg-white text-stone-600 py-14 border-t border-stone-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
          <p className="font-display text-2xl sm:text-3xl text-[#6d1a04]">
            पंडित गौतम गुरु जी
          </p>
          <p className="mt-2 text-sm sm:text-base text-stone-600">
            श्री महाकाल की नगरी – उज्जैन, मध्य प्रदेश
          </p>

          <div className="my-5 flex justify-center text-[#b45309]">
            <SacredMotif type="om-lotus" className="w-28 h-5" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="font-medium text-[#6d1a04] hover:underline underline-offset-4 tabular-nums"
            >
              मोबाइल: {CONTACT_PHONE}
            </a>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#15803d] hover:underline underline-offset-4"
            >
              WhatsApp
            </a>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <a
              href="#services"
              className="hover:text-[#6d1a04] transition-colors"
            >
              पूजा सेवाएँ
            </a>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <a
              href="#booking"
              className="hover:text-[#6d1a04] transition-colors"
            >
              बुकिंग
            </a>
          </div>

          <p className="mt-7 font-display text-base text-[#b45309]">
            ॥ हर हर महादेव ॥
          </p>
          <p className="mt-2 text-xs text-stone-400">
            © 2026 Pandit Gautam Guru Ji. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Button */}
      <a
        href={generalWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp पर पंडित गौतम गुरु जी से संपर्क करें"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#15803d] hover:bg-[#116932] text-white text-sm font-semibold shadow-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803d] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
