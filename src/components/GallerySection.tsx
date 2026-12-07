import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  title: string;
  caption: string;
  position?: string;
}

const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'puja-vedi-mandala',
    type: 'image',
    src: '/assets/aistudio/images__24__9c9ef3bd.jpg',
    title: 'नवग्रह वेदी एवं कलश स्थापन',
    caption: 'वैदिक पूजा तैयारी, उज्जैन',
    position: 'object-center',
  },
  {
    id: 'samuhik-puja',
    type: 'image',
    src: '/assets/aistudio/images__20__efd703e4.jpg',
    title: 'वैदिक अनुष्ठान एवं संकल्प',
    caption: 'श्रद्धालुओं के साथ पूजा-पाठ',
    position: 'object-center',
  },
  {
    id: 'nag-nagin-puja',
    type: 'image',
    src: '/assets/aistudio/images__18__bff03f49.jpg',
    title: 'नाग-नागिन दोष निवारण पूजन',
    caption: 'घाट पर कालसर्प एवं शांति पूजा',
    position: 'object-center',
  },
  {
    id: 'mahakal-sawari',
    type: 'image',
    src: '/assets/aistudio/images__22__c868acca.jpg',
    title: 'श्री महाकाल सवारी दर्शन',
    caption: 'उज्जैन नगर भ्रमण उत्सव',
    position: 'object-center',
  },
  {
    id: 'mahakal-night',
    type: 'image',
    src: '/assets/aistudio/images__10__c68628ec.jpg',
    title: 'श्री महाकालेश्वर मंदिर',
    caption: 'उज्जैन रात्रि दर्शन',
    position: 'object-[50%_58%]',
  },
  {
    id: 'mahakal-shringar',
    type: 'image',
    src: '/assets/aistudio/images__13__518a0f51.jpg',
    title: 'बाबा महाकाल श्रृंगार',
    caption: 'पावन दर्शन, उज्जैन',
    position: 'object-[50%_35%]',
  },
  {
    id: 'ram-ghat',
    type: 'image',
    src: '/assets/aistudio/images__11__b6371376.jpg',
    title: 'शिप्रा नदी एवं रामघाट',
    caption: 'उज्जैन घाट दृश्य',
    position: 'object-center',
  },
  {
    id: 'rudrabhishek-photo',
    type: 'image',
    src: '/src/assets/images/service_rudrabhishek_1796654796142.jpg',
    title: 'रुद्राभिषेक अनुष्ठान',
    caption: 'वैदिक शिव अभिषेक',
    position: 'object-center',
  },
  {
    id: 'havan-photo',
    type: 'image',
    src: '/src/assets/images/service_mangal_dosh_1796654792770.jpg',
    title: 'हवन एवं दोष निवारण',
    caption: 'मंगल ग्रह शांति पूजन',
    position: 'object-center',
  },
];

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % INITIAL_GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + INITIAL_GALLERY_ITEMS.length) %
              INITIAL_GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeItem =
    activeIndex !== null ? INITIAL_GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 lg:py-24 bg-[#fafafa] border-t border-stone-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#b45309] mb-2">
            दर्शन एवं पूजा झलकियाँ
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#6d1a04] leading-tight">
            फोटो गैलरी
          </h2>
          <p className="mt-2.5 text-base text-stone-600">
            उज्जैन के पावन दर्शन और वैदिक पूजा-अनुष्ठान की झलकियाँ। बड़ी तस्वीर
            देखने के लिए क्लिक करें।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INITIAL_GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${item.title} देखें`}
              className="group bg-white rounded-xl overflow-hidden border border-stone-200 hover:border-[#6d1a04]/40 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d1a04]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <SafeImage
                  src={item.src}
                  alt={item.title}
                  className={`w-full h-full object-cover ${
                    item.position ?? 'object-center'
                  } transition-transform duration-300 group-hover:scale-[1.03]`}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="बंद करें"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + INITIAL_GALLERY_ITEMS.length) %
                  INITIAL_GALLERY_ITEMS.length
              );
            }}
            aria-label="पिछली तस्वीर"
            className="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center"
          >
            {activeItem.type === 'video' ? (
              <video
                src={activeItem.src}
                controls
                playsInline
                className="max-h-[78vh] w-auto rounded-lg bg-black"
              />
            ) : (
              <img
                src={activeItem.src}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[82vh] w-auto max-w-full rounded-lg object-contain bg-stone-950"
              />
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % INITIAL_GALLERY_ITEMS.length);
            }}
            aria-label="अगली तस्वीर"
            className="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
