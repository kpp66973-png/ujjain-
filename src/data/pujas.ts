export type PujaCategory = 'all' | 'dosh' | 'shiva' | 'vivah';

export interface PujaService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<PujaCategory, 'all'>;
  categoryLabel: string;
  description: string;
  detail: string;
  whatsappText: string;
  image?: string;
  imageAlt?: string;
  motif?: 'surya' | 'kalash' | 'navagraha';
  featured?: boolean;
}

export const CONTACT_PHONE = '7805855605';
export const CONTACT_WHATSAPP = '917805855605';

export const HERO_IMAGE = '/assets/aistudio/images__10__c68628ec.jpg';
export const HERO_SLIDES = [
  {
    src: '/assets/aistudio/images__10__c68628ec.jpg',
    alt: 'श्री महाकालेश्वर मंदिर उज्जैन रात्रि दर्शन',
    position: 'object-[50%_58%]',
  },
  {
    src: '/assets/aistudio/images__13__518a0f51.jpg',
    alt: 'श्री महाकाल बाबा श्रृंगार दर्शन उज्जैन',
    position: 'object-[50%_38%]',
  },
  {
    src: '/assets/aistudio/images__11__b6371376.jpg',
    alt: 'शिप्रा नदी रामघाट उज्जैन मंदिर दृश्य',
    position: 'object-center',
  },
];
export const ABOUT_IMAGE = '/src/assets/images/about_vedic_ritual_1796654792260.jpg';

export const PUJA_CATEGORIES: { id: PujaCategory; label: string }[] = [
  { id: 'all', label: 'सभी सेवाएँ' },
  { id: 'dosh', label: 'दोष निवारण' },
  { id: 'shiva', label: 'शिव अनुष्ठान' },
  { id: 'vivah', label: 'विवाह संस्कार' },
];

export const PUJA_SERVICES: PujaService[] = [
  {
    id: 'mangal-dosh',
    number: '01',
    title: 'मंगल दोष निवारण पूजा',
    subtitle: 'मंगल ग्रह शांति एवं भात पूजन',
    category: 'dosh',
    categoryLabel: 'दोष निवारण',
    description:
      'मंगल ग्रह शांति, मांगलिक दोष और वैवाहिक बाधाओं के निवारण के लिए।',
    detail: 'उज्जैन में वैदिक मंत्रोच्चार एवं हवन विधि द्वारा संपन्न।',
    whatsappText: 'मंगल दोष निवारण पूजा की जानकारी चाहिए',
    image: '/src/assets/images/service_mangal_dosh_1796654792770.jpg',
    imageAlt: 'मंगल दोष निवारण पूजा हवन कुंड और ताम्र कलश',
    featured: true,
  },
  {
    id: 'kaal-sarp-dosh',
    number: '02',
    title: 'कालसर्प दोष पूजा',
    subtitle: 'नाग पूजन एवं शांति अनुष्ठान',
    category: 'dosh',
    categoryLabel: 'दोष निवारण',
    description: 'कालसर्प दोष शांति, सुख-शांति एवं समृद्धि के लिए।',
    detail: 'कुंडली के अनुसार पूर्ण शास्त्रीय विधि से शांति पाठ एवं पूजन।',
    whatsappText: 'कालसर्प दोष पूजा की जानकारी चाहिए',
    image: '/assets/aistudio/images__14__c970f2a9.jpg',
    imageAlt: 'कालसर्प दोष पूजा उज्जैन विधि-विधान एवं नाग पूजन',
    featured: true,
  },
  {
    id: 'rudrabhishek',
    number: '03',
    title: 'रुद्राभिषेक',
    subtitle: 'श्री महाकाल शिव अभिषेक',
    category: 'shiva',
    categoryLabel: 'शिव अनुष्ठान',
    description:
      'भगवान शिव की पूजा एवं अभिषेक, श्रद्धा और विधि-विधान के साथ।',
    detail: 'दुग्ध, गंगाजल, पंचामृत एवं बिल्वपत्र द्वारा रुद्राष्टाध्यायी पाठ।',
    whatsappText: 'रुद्राभिषेक की बुकिंग करनी है',
    image: '/src/assets/images/service_rudrabhishek_1796654796142.jpg',
    imageAlt: 'शिवलिंग पर ताम्र कलश से रुद्राभिषेक अनुष्ठान',
    featured: true,
  },
  {
    id: 'mahamrityunjay-jaap',
    number: '04',
    title: 'महामृत्युंजय जाप',
    subtitle: 'आरोग्य एवं दीर्घायु अनुष्ठान',
    category: 'shiva',
    categoryLabel: 'शिव अनुष्ठान',
    description:
      'आयु, स्वास्थ्य, दीर्घायु और संकट निवारण के लिए महामृत्युंजय जाप।',
    detail: 'नियमित संकल्प, रुद्राक्ष माला जाप एवं दशांश हवन सहित।',
    whatsappText: 'महामृत्युंजय जाप की जानकारी चाहिए',
    image: '/src/assets/images/service_mahamrityunjay_1796654797357.jpg',
    imageAlt: 'महामृत्युंजय जाप रुद्राक्ष माला और दीपक',
    featured: true,
  },
  {
    id: 'ark-vivah',
    number: '05',
    title: 'अर्क विवाह',
    subtitle: 'सूर्य दोष एवं विवाह बाधा शांति',
    category: 'vivah',
    categoryLabel: 'विवाह संस्कार',
    description:
      'सूर्य दोष निवारण और जीवन में उन्नति के लिए धार्मिक अनुष्ठान।',
    detail: 'वैवाहिक जीवन की स्थिरता एवं सुखद गृहस्थ हेतु पारंपरिक विधि।',
    whatsappText: 'अर्क विवाह की जानकारी चाहिए',
    image: '/assets/aistudio/images__15__4ff3b6ce.jpg',
    imageAlt: 'अर्क विवाह अनुष्ठान अर्क वृक्ष एवं हवन पूजन',
    motif: 'surya',
  },
  {
    id: 'kumbh-vivah',
    number: '06',
    title: 'कुंभ विवाह',
    subtitle: 'कुंडली एवं मांगलिक दोष निवारण',
    category: 'vivah',
    categoryLabel: 'विवाह संस्कार',
    description: 'राहु-केतु दोष शांति और कुंडली दोष निवारण के लिए।',
    detail: 'कलश स्थापन व वैदिक संकल्प के साथ शास्त्रोक्त संस्कार।',
    whatsappText: 'कुंभ विवाह की जानकारी चाहिए',
    image: '/assets/aistudio/images__19__b0c15d99.jpg',
    imageAlt: 'कुंभ विवाह कलश एवं रक्षा सूत्र संस्कार',
    motif: 'kalash',
  },
  {
    id: 'rahu-ketu-shanti',
    number: '07',
    title: 'राहु-केतु शांति पूजा',
    subtitle: 'नवग्रह एवं छाया ग्रह शांति',
    category: 'dosh',
    categoryLabel: 'दोष निवारण',
    description: 'ग्रह दोष शांति और जीवन में सुख-समृद्धि के लिए पूजा।',
    detail: 'मानसिक शांति, कार्य सिद्धि एवं ग्रह अनुकूलता हेतु विशेष पाठ।',
    whatsappText: 'राहु-केतु शांति पूजा की जानकारी चाहिए',
    image: '/assets/aistudio/images__17__942c7590.jpg',
    imageAlt: 'राहु-केतु शांति पूजा एवं हवन अनुष्ठान',
    motif: 'navagraha',
  },
];

export const WHY_ITEMS = [
  {
    number: '01',
    title: 'वैदिक विधि-विधान',
    description: 'धार्मिक परंपराओं और शास्त्रोक्त मंत्रोच्चार के अनुसार प्रत्येक पूजा-अनुष्ठान संपन्न।',
  },
  {
    number: '02',
    title: 'उज्जैन की पावन नगरी',
    description: 'श्री महाकाल की नगरी उज्जैन में सभी प्रमुख दोष निवारण एवं ग्रह शांति सेवाएँ।',
  },
  {
    number: '03',
    title: 'आसान एवं सीधी बुकिंग',
    description: 'फोन और WhatsApp के माध्यम से सीधे पंडित जी से संपर्क एवं मुहूर्त परामर्श।',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(message)}`;
}
