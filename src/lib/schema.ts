import { SITE, SERVICES, FAQ } from '../config/site';

const abs = (path: string) => new URL(path, SITE.url).href;

/** 값이 비어 있는 키를 제거 */
function clean<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) =>
      Array.isArray(v) ? v.length > 0 : v !== '' && v !== undefined && v !== null,
    ),
  ) as T;
}

export function homeSchema() {
  const url = abs('/');
  const orgId = `${url}#organization`;
  const siteId = `${url}#website`;
  const pageId = `${url}#webpage`;
  const { contact, business } = SITE;

  const organization = clean({
    '@type': 'Organization',
    '@id': orgId,
    name: SITE.name,
    alternateName: [...SITE.alternateNames],
    legalName: business.legalName,
    url,
    logo: { '@type': 'ImageObject', url: abs(SITE.logo), width: 512, height: 512 },
    image: abs(SITE.ogImage),
    description: SITE.description,
    slogan: SITE.slogan,
    email: contact.email,
    telephone: contact.phone,
    taxID: business.registrationNo,
    founder: business.ceo ? { '@type': 'Person', name: business.ceo } : undefined,
    address: business.address
      ? { '@type': 'PostalAddress', streetAddress: business.address, addressCountry: 'KR' }
      : undefined,
    contactPoint:
      contact.email || contact.phone
        ? [
            clean({
              '@type': 'ContactPoint',
              contactType: 'customer service',
              email: contact.email,
              telephone: contact.phone,
              areaServed: 'KR',
              availableLanguage: ['Korean'],
            }),
          ]
        : undefined,
    sameAs: [...SITE.sameAs],
    knowsAbout: [
      '쿠팡 상위노출',
      '쿠팡 검색 최적화',
      '이커머스 마케팅',
      '리뷰 관리',
      '트래픽 분석',
      '바이럴 마케팅',
      '인플루언서 마케팅',
    ],
  });

  const website = {
    '@type': 'WebSite',
    '@id': siteId,
    url,
    name: `${SITE.name} ${SITE.nameEn}`,
    alternateName: [...SITE.alternateNames],
    description: SITE.description,
    inLanguage: 'ko-KR',
    publisher: { '@id': orgId },
  };

  const webpage = {
    '@type': 'WebPage',
    '@id': pageId,
    url,
    name: SITE.title,
    headline: SITE.slogan,
    description: SITE.description,
    inLanguage: 'ko-KR',
    isPartOf: { '@id': siteId },
    about: { '@id': orgId },
    mainEntity: { '@id': `${url}#service` },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(SITE.ogImage), width: 1200, height: 630 },
    dateModified: new Date().toISOString(),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero h1', '.hero .lead', '.faq-item'],
    },
  };

  const service = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: '쿠팡 상위노출 · 판매 성장 마케팅',
    serviceType: '쿠팡 상위노출 마케팅',
    category: '이커머스 마케팅',
    description: SITE.description,
    provider: { '@id': orgId },
    areaServed: { '@type': 'Country', name: '대한민국' },
    audience: { '@type': 'BusinessAudience', audienceType: '쿠팡 판매자 (오픈마켓 셀러)' },
    availableLanguage: 'ko',
    url,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '퀵업 서비스',
      itemListElement: SERVICES.map((s, i) => ({
        '@type': 'Offer',
        position: i + 1,
        itemOffered: {
          '@type': 'Service',
          '@id': `${url}#${s.id}`,
          name: s.name,
          description: s.summary,
          provider: { '@id': orgId },
        },
      })),
    },
  };

  const faq = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    isPartOf: { '@id': pageId },
    inLanguage: 'ko-KR',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, webpage, service, faq],
  };
}
