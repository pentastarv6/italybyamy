import { useEffect, useMemo, useRef, useState } from 'react';

type Language = 'en' | 'th';
type ServiceId = 'como' | 'special' | 'custom';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const brandConfig = {
  whatsappUrl: 'https://wa.me/393331234567',
  lineUrl: 'https://line.me/R/ti/p/~italybyamy',
  instagramUrl: 'https://instagram.com/italybyamy',
  facebookUrl: 'https://facebook.com/italybyamy',
  email: 'hello@italybyamy.com',
};

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

const serviceActionLabels: Record<Language, { open: string; collapse: string }> = {
  en: {
    open: 'Open full experience',
    collapse: 'Back to compact view',
  },
  th: {
    open: 'เปิดรายละเอียดทั้งหมด',
    collapse: 'ย่อกลับเป็นแบบกะทัดรัด',
  },
};

const galleryLabels = {
  en: {
    vineyard: 'Vineyard sunset route',
    dining: 'Lakefront dining moment',
    aperitivo: 'Golden hour aperitivo',
    transfer: 'Premium transfer atmosphere',
    emergency: 'Fast discreet response',
    custom: 'Tailor-made luxury escapes',
  },
  th: {
    vineyard: 'เส้นทางไร่องุ่นยามพระอาทิตย์ตก',
    dining: 'ช่วงเวลาอาหารค่ำริมทะเลสาบ',
    aperitivo: 'อะเปริติโว่ช่วงโกลเดนอะวร์',
    transfer: 'บรรยากาศบริการรับส่งระดับพรีเมียม',
    emergency: 'การช่วยเหลืออย่างรวดเร็วและเป็นส่วนตัว',
    custom: 'ทริปหรูแบบออกแบบเฉพาะคุณ',
  },
};

const content = {
  en: {
    nav: {
      services: 'Services',
      highlights: 'Highlights',
      contact: 'Contact',
      custom: 'Custom Design',
    },
    hero: {
      eyebrow: 'Luxury travel concierge on Lake Como',
      title: 'Luxury meets lifestyle on the Italian lakes.',
      description:
        'ItalyByAmy creates elegant journeys around Lake Como with private experiences, premium transfers, and bespoke itineraries designed around how you want to feel.',
      primaryCta: 'Explore Services',
      secondaryCta: 'Plan Your Escape',
      badges: ['Private experiences', 'Luxury VW Multivan', 'English & Thai support'],
      stats: [
        { value: 'Half-day', label: 'Flexible escapes' },
        { value: 'Full-day', label: 'Immersive journeys' },
        { value: '7 seats', label: 'Luxury transport' },
      ],
    },
    intro: {
      title: 'A boutique concierge style, built for modern luxury travellers.',
      body:
        'Relaxed sophistication, discreet service, and beautifully paced days across Lake Como, Milan, and Lombardy.',
    },
    serviceCards: {
      title: 'Choose your experience style',
      description:
        'Tap a card to move directly into that service. The selected offer opens into a richer editorial view while the others stay elegantly compact.',
    },
    services: {
      como: {
        kicker: 'Around Como Experiences',
        title: 'Private days around the lake, tailored to your pace.',
        summary:
          'Choose a half-day or full-day experience with hotel pickup and drop-off, private guidance, and seamless travel in a luxury VW Multivan.',
        details: [
          'Half-day and full-day private formats',
          'Pickup and drop-off at hotel or accommodation',
          'Tailored service with a calm, premium flow',
          'Luxury VW Multivan transportation for up to 7 guests',
        ],
        subsections: [
          {
            title: 'Wine Tasting',
            subtitle: 'Half Day',
            body:
              'A story-driven route through boutique wineries, Italian wine heritage, scenic vineyard roads, and sunset tastings that feel exclusive without ever becoming formal.',
          },
          {
            title: 'Lunch & Dinner Around the Lake',
            subtitle: 'Lake dining',
            body:
              'Romantic terraces, hidden gems, and authentic Italian cuisine, all paired with polished transportation that keeps the day effortless from first pickup to final return.',
          },
          {
            title: 'Lake View Aperitivo',
            subtitle: 'Golden hour',
            body:
              'Celebrate Italian aperitivo culture with stylish lakeside venues, warm sunset tones, and a relaxed atmosphere designed for memorable conversations and effortless photos.',
          },
        ],
      },
      special: {
        kicker: 'Special Services',
        title: 'Transfers and problem-solving, handled with calm confidence.',
        summary:
          'For business or leisure, ItalyByAmy delivers punctual private transfers and responsive support when plans change unexpectedly.',
        details: [
          'Como, Milan, and wider Lombardy coverage',
          'Airport, station, hotel, and city transfers',
          'Discreet, punctual service for business and leisure travellers',
          'Emergency transport support for people or luggage',
        ],
        subsections: [
          {
            title: 'Luxury Transfers',
            subtitle: 'Como, Milan, Lombardy',
            body:
              'A premium transfer service for guests who want comfort, punctuality, and privacy. Ideal for airport pickups, city connections, and smooth intercity travel.',
          },
          {
            title: 'Emergency Transfers',
            subtitle: 'People or luggage',
            body:
              'When plans shift at the last minute, we respond quickly with discreet, reliable transport solutions that turn stress into calm momentum.',
          },
        ],
      },
      custom: {
        kicker: 'Custom Experience',
        title: 'Bespoke travel design for the moments that should feel entirely yours.',
        summary:
          'From romantic getaways and marriage proposals to private boats, luxury shopping, and multi-day itineraries, every detail is curated around your taste and priorities.',
        details: [
          'Tailor-made itineraries and concierge planning',
          'Romantic escapes and proposal moments',
          'Private boat experiences and luxury lifestyle days',
          'Multi-day travel across Lake Como and Lombardy',
        ],
        subsections: [
          {
            title: 'Designed Around You',
            subtitle: 'Fully bespoke',
            body:
              'We shape each itinerary around the style of trip you want to live, whether that means hidden gems, refined shopping, scenic cruising, or an unforgettable celebration.',
          },
        ],
        cta: 'Design Your Custom Experience',
      },
    },
    highlights: {
      title: 'Why guests choose ItalyByAmy',
      items: [
        'Luxury that feels welcoming, not rigid',
        'Thoughtful pacing with a relaxed Mediterranean mood',
        'Concierge-level personalization without unnecessary formality',
        'A single trusted partner for experiences, transfers, and bespoke planning',
      ],
    },
    contact: {
      title: 'Begin your Lake Como story',
      body:
        'Tell us your dates, your mood, and the kind of memories you want to create. We will shape the right experience from there.',
      whatsapp: 'Chat on WhatsApp',
      line: 'Chat on LINE',
      email: 'Email ItalyByAmy',
      note: 'Contact links are ready for WhatsApp in English and LINE in Thai. Replace the placeholder account details with the final business accounts before launch.',
    },
    footer: {
      title: 'ItalyByAmy',
      body: 'Curated experiences, premium transfers, and tailor-made luxury travel around Lake Como.',
      rights: 'All rights reserved.',
    },
    seo: {
      title: 'ItalyByAmy | Luxury Lake Como Travel',
      description:
        'Luxury Lake Como experiences, premium private transfers in Italy, and bespoke travel design by ItalyByAmy.',
    },
  },
  th: {
    nav: {
      services: 'บริการ',
      highlights: 'จุดเด่น',
      contact: 'ติดต่อ',
      custom: 'ออกแบบทริป',
    },
    hero: {
      eyebrow: 'บริการคอนเซียร์จท่องเที่ยวหรูริมทะเลสาบโคโม่',
      title: 'ความหรูหราที่ผสานกับไลฟ์สไตล์วันพักผ่อนแบบอิตาลี',
      description:
        'ItalyByAmy ออกแบบประสบการณ์เดินทางรอบทะเลสาบโคโม่อย่างมีรสนิยม ทั้งทริปส่วนตัว บริการรับส่งระดับพรีเมียม และแพลนท่องเที่ยวที่สร้างขึ้นตามความรู้สึกและสไตล์ของคุณ',
      primaryCta: 'ดูบริการทั้งหมด',
      secondaryCta: 'เริ่มวางแผนทริป',
      badges: ['ประสบการณ์ส่วนตัว', 'Luxury VW Multivan', 'รองรับภาษาอังกฤษและภาษาไทย'],
      stats: [
        { value: 'ครึ่งวัน', label: 'ทริปยืดหยุ่น' },
        { value: 'เต็มวัน', label: 'ประสบการณ์แบบเต็มอิ่ม' },
        { value: '7 ที่นั่ง', label: 'รถรับส่งหรู' },
      ],
    },
    intro: {
      title: 'บริการสไตล์บูทีคคอนเซียร์จ สำหรับนักเดินทางยุคใหม่ที่ชอบความหรูแบบสบาย ๆ',
      body:
        'ความประณีตที่ไม่เกร็ง การดูแลอย่างเป็นส่วนตัว และจังหวะวันพักผ่อนที่สวยงามรอบ Lake Como, Milan และ Lombardy',
    },
    serviceCards: {
      title: 'เลือกสไตล์ประสบการณ์ที่ใช่สำหรับคุณ',
      description:
        'แตะการ์ดที่ต้องการเพื่อเลื่อนไปยังส่วนนั้นโดยตรง การ์ดที่เลือกจะเปิดรายละเอียดแบบพรีเมียม ส่วนการ์ดอื่นยังคงอยู่ในรูปแบบกะทัดรัดอย่างเรียบหรู',
    },
    services: {
      como: {
        kicker: 'Around Como Experiences',
        title: 'วันพักผ่อนส่วนตัวรอบทะเลสาบ ที่ปรับให้เข้ากับจังหวะของคุณ',
        summary:
          'เลือกได้ทั้งครึ่งวันหรือเต็มวัน พร้อมรับและส่งที่โรงแรมหรือที่พัก บริการแบบส่วนตัว และการเดินทางด้วย Luxury VW Multivan',
        details: [
          'รูปแบบส่วนตัวทั้งครึ่งวันและเต็มวัน',
          'รับและส่งที่โรงแรมหรือที่พัก',
          'บริการออกแบบให้เหมาะกับความต้องการของคุณ',
          'เดินทางด้วย Luxury VW Multivan สำหรับสูงสุด 7 ท่าน',
        ],
        subsections: [
          {
            title: 'Wine Tasting',
            subtitle: 'ครึ่งวัน',
            body:
              'เส้นทางชิมไวน์ที่มีเรื่องราว ผ่านไร่องุ่นบูทีค มรดกไวน์อิตาลี ถนนวิวสวย และช่วงเวลาชิมไวน์ยามพระอาทิตย์ตกที่หรูแต่ยังผ่อนคลาย',
          },
          {
            title: 'Lunch & Dinner Around the Lake',
            subtitle: 'มื้ออาหารริมทะเลสาบ',
            body:
              'ระเบียงร้านอาหารวิวสวย ร้านลับที่มีเสน่ห์ และอาหารอิตาเลียนแท้ พร้อมบริการรับส่งที่ทำให้ทุกช่วงของวันลื่นไหลและสบายใจ',
          },
          {
            title: 'Lake View Aperitivo',
            subtitle: 'ช่วงโกลเดนอะวร์',
            body:
              'สัมผัสวัฒนธรรมอะเปริติโว่อิตาเลียนในสถานที่ริมทะเลสาบที่มีสไตล์ แสงเย็นอบอุ่น และบรรยากาศสังสรรค์อย่างผ่อนคลาย',
          },
        ],
      },
      special: {
        kicker: 'Special Services',
        title: 'บริการรับส่งและการแก้ปัญหาเฉพาะหน้าอย่างมืออาชีพและสุขุม',
        summary:
          'ไม่ว่าจะเป็นการเดินทางเพื่อธุรกิจหรือพักผ่อน ItalyByAmy พร้อมดูแลทั้งการรับส่งส่วนตัวและการช่วยเหลือเมื่อแผนเปลี่ยนกะทันหัน',
        details: [
          'ครอบคลุม Como, Milan และ Lombardy',
          'รับส่งสนามบิน สถานี โรงแรม และในเมือง',
          'สุภาพ ตรงเวลา และเป็นส่วนตัว',
          'รองรับกรณีฉุกเฉินทั้งคนและสัมภาระ',
        ],
        subsections: [
          {
            title: 'Luxury Transfers',
            subtitle: 'Como, Milan, Lombardy',
            body:
              'บริการรับส่งระดับพรีเมียมสำหรับผู้ที่ต้องการความสบาย ความตรงเวลา และความเป็นส่วนตัว เหมาะสำหรับสนามบิน เมือง และการเดินทางระหว่างจุดหมายสำคัญ',
          },
          {
            title: 'Emergency Transfers',
            subtitle: 'คนหรือกระเป๋าเดินทาง',
            body:
              'เมื่อแผนเดินทางเปลี่ยนแบบกะทันหัน เราพร้อมช่วยจัดการอย่างรวดเร็ว สุขุม และน่าเชื่อถือ เพื่อให้สถานการณ์กลับมาราบรื่นอีกครั้ง',
          },
        ],
      },
      custom: {
        kicker: 'Custom Experience',
        title: 'การออกแบบทริปเฉพาะตัว สำหรับช่วงเวลาที่ควรเป็นของคุณอย่างแท้จริง',
        summary:
          'ตั้งแต่ทริปโรแมนติก เซอร์ไพรส์ขอแต่งงาน เรือส่วนตัว ช้อปปิ้งระดับลักชัวรี ไปจนถึงแพลนหลายวัน ทุกอย่างถูกคัดสรรตามรสนิยมและความต้องการของคุณ',
        details: [
          'ออกแบบแพลนและบริการคอนเซียร์จเฉพาะบุคคล',
          'ทริปโรแมนติกและช่วงเวลาพิเศษ',
          'เรือส่วนตัวและไลฟ์สไตล์หรู',
          'ทริปหลายวันรอบ Lake Como และ Lombardy',
        ],
        subsections: [
          {
            title: 'Designed Around You',
            subtitle: 'เฉพาะคุณ',
            body:
              'เราออกแบบทุกเส้นทางให้ตรงกับสไตล์ของทริปที่คุณอยากใช้ชีวิต ไม่ว่าจะเป็น hidden gems ช้อปปิ้งสุดพิเศษ ล่องเรือชมวิว หรือการฉลองที่น่าจดจำ',
          },
        ],
        cta: 'ออกแบบ Custom Experience ของคุณ',
      },
    },
    highlights: {
      title: 'เหตุผลที่แขกเลือก ItalyByAmy',
      items: [
        'ความหรูหราที่ให้ความรู้สึกอบอุ่นและเข้าถึงง่าย',
        'จังหวะการเดินทางที่สบายแบบเมดิเตอร์เรเนียน',
        'การดูแลแบบคอนเซียร์จที่เป็นส่วนตัวโดยไม่เป็นทางการเกินไป',
        'พาร์ตเนอร์คนเดียวที่ดูแลทั้งประสบการณ์ รับส่ง และการออกแบบทริป',
      ],
    },
    contact: {
      title: 'เริ่มต้นเรื่องราว Lake Como ของคุณ',
      body:
        'บอกวันที่เดินทาง อารมณ์ของทริป และความทรงจำที่คุณอยากสร้าง แล้วเราจะช่วยออกแบบประสบการณ์ที่ใช่สำหรับคุณ',
      whatsapp: 'คุยผ่าน WhatsApp',
      line: 'คุยผ่าน LINE',
      email: 'อีเมลถึง ItalyByAmy',
      note: 'ลิงก์ติดต่อเตรียมไว้สำหรับ WhatsApp ภาษาอังกฤษและ LINE ภาษาไทยแล้ว กรุณาเปลี่ยนข้อมูลบัญชีตัวอย่างเป็นบัญชีธุรกิจจริงก่อนเปิดใช้งาน',
    },
    footer: {
      title: 'ItalyByAmy',
      body: 'ประสบการณ์คัดสรร บริการรับส่งระดับพรีเมียม และทริปหรูที่ออกแบบเฉพาะตัวรอบ Lake Como',
      rights: 'สงวนลิขสิทธิ์',
    },
    seo: {
      title: 'ItalyByAmy | Luxury Lake Como Travel',
      description:
        'บริการท่องเที่ยวหรูรอบ Lake Como บริการรับส่งส่วนตัวในอิตาลี และการออกแบบทริปแบบ bespoke โดย ItalyByAmy',
    },
  },
} satisfies Record<Language, unknown>;

const serviceMeta: Array<{
  id: ServiceId;
  accent: string;
  cardTagEn: string;
  cardTagTh: string;
}> = [
  {
    id: 'como',
    accent: 'Sunset vineyards · Lake dining · Aperitivo',
    cardTagEn: 'Flexible private experiences',
    cardTagTh: 'ประสบการณ์ส่วนตัวที่ยืดหยุ่น',
  },
  {
    id: 'special',
    accent: 'Transfers · Airport support · Emergency response',
    cardTagEn: 'Premium transfer support',
    cardTagTh: 'บริการรับส่งระดับพรีเมียม',
  },
  {
    id: 'custom',
    accent: 'Proposals · Boats · Multi-day travel',
    cardTagEn: 'Tailor-made luxury travel',
    cardTagTh: 'ทริปหรูแบบออกแบบเฉพาะตัว',
  },
];

type LocalizedContent = (typeof content)['en'];

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeService, setActiveService] = useState<ServiceId | null>(null);
  const serviceRefs = useRef<Record<ServiceId, HTMLElement | null>>({
    como: null,
    special: null,
    custom: null,
  });

  const copy = content[language] as LocalizedContent;
  const contactUrl = language === 'en' ? brandConfig.whatsappUrl : brandConfig.lineUrl;
  const contactLabel = language === 'en' ? copy.contact.whatsapp : copy.contact.line;
  const contactHref = language === 'en' ? brandConfig.whatsappUrl : brandConfig.lineUrl;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.seo.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', copy.seo.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', copy.seo.title);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', copy.seo.description);
    }
  }, [copy.seo.description, copy.seo.title, language]);

  useEffect(() => {
    if (!GA_ID || window.gtag) {
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

    const inlineScript = document.createElement('script');
    inlineScript.text = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', '${GA_ID}');
    `;

    document.head.append(script, inlineScript);

    return () => {
      document.head.removeChild(script);
      document.head.removeChild(inlineScript);
    };
  }, []);

  useEffect(() => {
    window.gtag?.('event', 'language_switch', { language });
  }, [language]);

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: 'ItalyByAmy',
      description: copy.seo.description,
      areaServed: ['Lake Como', 'Milan', 'Lombardy', 'Italy'],
      availableLanguage: ['English', 'Thai'],
      email: brandConfig.email,
      sameAs: [brandConfig.instagramUrl, brandConfig.facebookUrl],
      serviceType: [
        'Lake Como luxury travel',
        'Private transfers in Italy',
        'Custom travel design around Lake Como',
      ],
    }),
    [copy.seo.description],
  );

  const handleSelectService = (serviceId: ServiceId) => {
    setActiveService(serviceId);
    serviceRefs.current[serviceId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.gtag?.('event', 'select_service', { service_id: serviceId, language });
  };

  const handleCollapseService = () => {
    setActiveService(null);
    window.gtag?.('event', 'collapse_service', { language });
  };

  const renderGalleryCard = (label: string, modifier: string) => (
    <div className={`gallery-card ${modifier}`} aria-hidden="true">
      <span>{label}</span>
    </div>
  );

  return (
    <div className="page-shell">
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark">ItalyByAmy</span>
          <span className="brand-subtitle">Lake Como luxury travel</span>
        </a>

        <nav className="top-nav" aria-label="Primary">
          <a href="#services">{copy.nav.services}</a>
          <a href="#highlights">{copy.nav.highlights}</a>
          <a href="#contact">{copy.nav.contact}</a>
        </nav>

        <div className="header-actions">
          <div className="social-links social-links--header" aria-label="Social media">
            <a href={brandConfig.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
              <IconInstagram />
            </a>
            <a href={brandConfig.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">
              <IconFacebook />
            </a>
          </div>

          <div className="language-switcher" aria-label="Language switcher">
            <button
              className={language === 'en' ? 'is-active' : ''}
              onClick={() => setLanguage('en')}
              type="button"
            >
              EN
            </button>
            <button
              className={language === 'th' ? 'is-active' : ''}
              onClick={() => setLanguage('th')}
              type="button"
            >
              TH
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy reveal-up">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>{copy.hero.title}</h1>
            <p className="hero-description">{copy.hero.description}</p>

            <div className="hero-cta-group">
              <button className="primary-button" onClick={() => handleSelectService('como')} type="button">
                {copy.hero.primaryCta}
              </button>
              <a className="secondary-button" href="#contact">
                {copy.hero.secondaryCta}
              </a>
            </div>

            <div className="badge-row">
              {copy.hero.badges.map((badge) => (
                <span className="badge" key={badge}>
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual reveal-up delay-1">
            <div className="hero-panel hero-panel-main">
              <div className="hero-panel-copy">
                <span>Lake Como</span>
                <strong>Luxury with a personal soul</strong>
              </div>
            </div>
            <div className="hero-panel-grid">
              {renderGalleryCard(galleryLabels[language].vineyard, 'gallery-card--vineyard')}
              {renderGalleryCard(galleryLabels[language].dining, 'gallery-card--dining')}
              {renderGalleryCard(galleryLabels[language].aperitivo, 'gallery-card--aperitivo')}
            </div>
          </div>
        </section>

        <section className="intro-strip reveal-up delay-2">
          <div>
            <p className="section-kicker">ItalyByAmy</p>
            <h2>{copy.intro.title}</h2>
          </div>
          <p>{copy.intro.body}</p>
          <div className="stat-row">
            {copy.hero.stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="services-overview" id="services">
          <div className="section-heading reveal-up">
            <p className="section-kicker">Services</p>
            <h2>{copy.serviceCards.title}</h2>
            <p>{copy.serviceCards.description}</p>
          </div>

          <div className="service-card-grid">
            {serviceMeta.map((meta, index) => {
              const service = copy.services[meta.id];
              const isActive = activeService === meta.id;
              const tag = language === 'en' ? meta.cardTagEn : meta.cardTagTh;

              return (
                <button
                  className={`service-card reveal-up delay-${index + 1} ${isActive ? 'is-active' : ''}`}
                  key={meta.id}
                  onClick={() => handleSelectService(meta.id)}
                  type="button"
                >
                  <span className="service-card-tag">{tag}</span>
                  <h3>{service.kicker}</h3>
                  <p>{service.summary}</p>
                  <span className="service-card-accent">{meta.accent}</span>
                </button>
              );
            })}
          </div>
        </section>

        {serviceMeta.map((meta, index) => {
          const service = copy.services[meta.id];
          const isActive = activeService === meta.id;
          const isCompact = activeService !== meta.id;

          return (
            <section
              className={`service-section ${isActive ? 'is-active' : ''} ${isCompact ? 'is-compact' : ''}`}
              id={meta.id}
              key={meta.id}
              ref={(element) => {
                serviceRefs.current[meta.id] = element;
              }}
            >
              <div className="service-editorial">
                <div className="service-main reveal-up">
                  <p className="section-kicker">{service.kicker}</p>
                  <h2>{service.title}</h2>
                  <p className="service-summary">{service.summary}</p>

                  <ul className="detail-list">
                    {service.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>

                  <div className="service-main-actions">
                    {isCompact ? (
                      <button className="secondary-button" onClick={() => handleSelectService(meta.id)} type="button">
                        {serviceActionLabels[language].open}
                      </button>
                    ) : (
                      <button className="secondary-button" onClick={handleCollapseService} type="button">
                        {serviceActionLabels[language].collapse}
                      </button>
                    )}
                  </div>
                </div>

                <div className={`service-gallery service-gallery--${meta.id} reveal-up delay-${index + 1}`}>
                  {meta.id === 'como' && (
                    <>
                      {renderGalleryCard(galleryLabels[language].vineyard, 'gallery-card--vineyard')}
                      {renderGalleryCard(galleryLabels[language].dining, 'gallery-card--dining')}
                      {renderGalleryCard(galleryLabels[language].aperitivo, 'gallery-card--aperitivo')}
                    </>
                  )}
                  {meta.id === 'special' && (
                    <>
                      {renderGalleryCard(galleryLabels[language].transfer, 'gallery-card--transfer')}
                      {renderGalleryCard(galleryLabels[language].emergency, 'gallery-card--emergency')}
                    </>
                  )}
                  {meta.id === 'custom' && (
                    <>
                      {renderGalleryCard(galleryLabels[language].custom, 'gallery-card--custom')}
                      {renderGalleryCard(galleryLabels[language].aperitivo, 'gallery-card--custom-secondary')}
                    </>
                  )}
                </div>
              </div>

              <div className="subsection-grid reveal-up delay-2">
                {service.subsections.map((item) => (
                  <article className="subsection-card" key={item.title}>
                    <span>{item.subtitle}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>

              {meta.id === 'custom' && (
                <div className="custom-cta reveal-up delay-3">
                  <a className="primary-button" href="#contact">
                    {copy.services.custom.cta}
                  </a>
                </div>
              )}
            </section>
          );
        })}

        <section className="highlights-section" id="highlights">
          <div className="section-heading reveal-up">
            <p className="section-kicker">Brand Promise</p>
            <h2>{copy.highlights.title}</h2>
          </div>

          <div className="highlight-grid">
            {copy.highlights.items.map((item, index) => (
              <article className={`highlight-card reveal-up delay-${(index % 3) + 1}`} key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-panel reveal-up">
            <p className="section-kicker">Contact</p>
            <h2>{copy.contact.title}</h2>
            <p>{copy.contact.body}</p>

            <div className="contact-actions">
              <a className="primary-button" href={contactHref} target="_blank" rel="noreferrer">
                {contactLabel}
              </a>
              <a className="secondary-button" href={`mailto:${brandConfig.email}`}>
                {copy.contact.email}
              </a>
            </div>

            <p className="contact-note">{copy.contact.note}</p>
          </div>

          <aside className="contact-aside reveal-up delay-1">
            <div className="contact-chip">{copy.nav.custom}</div>
            <h3>{copy.services.custom.title}</h3>
            <p>{copy.services.custom.summary}</p>
            <a className="inline-link" href={contactUrl} target="_blank" rel="noreferrer">
              {copy.services.custom.cta}
            </a>
          </aside>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <strong>{copy.footer.title}</strong>
          <p>{copy.footer.body}</p>
        </div>

        <div className="social-links social-links--footer" aria-label="Footer social media">
          <a href={brandConfig.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
            <IconInstagram />
          </a>
          <a href={brandConfig.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">
            <IconFacebook />
          </a>
        </div>

        <p>
          {new Date().getFullYear()} {copy.footer.title}. {copy.footer.rights}
        </p>
      </footer>
    </div>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="1.25" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.36-2.92H13.5V9.22c0-.85.22-1.43 1.45-1.43H16.4V5.17c-.25-.03-1.1-.1-2.1-.1-2.08 0-3.5 1.27-3.5 3.6v2.4H8.4V14h2.4v7h2.7Z" />
    </svg>
  );
}

export default App;