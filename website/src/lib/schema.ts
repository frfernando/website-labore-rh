import {
  AGENCY_CONFIG,
  DEFAULT_OG_IMAGE,
  LABORE_COMPANY,
  SITE_ORIGIN,
} from '../config/site.config';
import { FAQ_ITEMS } from '../data/faq';

export type JsonLd = Record<string, unknown>;

export function absUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return new URL(path, SITE_ORIGIN).href;
}

const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export function organizationNode(): JsonLd {
  return {
    '@type': ['EmploymentAgency', 'ProfessionalService'],
    '@id': ORG_ID,
    name: LABORE_COMPANY.name,
    alternateName: LABORE_COMPANY.tradeName,
    url: SITE_ORIGIN,
    logo: absUrl(AGENCY_CONFIG.theme.logoUrl),
    image: absUrl(DEFAULT_OG_IMAGE),
    email: LABORE_COMPANY.email,
    telephone: `+${LABORE_COMPANY.phoneClean}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${LABORE_COMPANY.address}, ${LABORE_COMPANY.neighborhood}`,
      addressLocality: LABORE_COMPANY.city,
      addressRegion: LABORE_COMPANY.state,
      postalCode: LABORE_COMPANY.cep,
      addressCountry: 'BR',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    areaServed: {
      '@type': 'City',
      name: LABORE_COMPANY.city,
      containedInPlace: {
        '@type': 'State',
        name: 'São Paulo',
        containedInPlace: { '@type': 'Country', name: 'Brazil' },
      },
    },
    hasMap: LABORE_COMPANY.mapsUrl,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: `+${LABORE_COMPANY.phoneClean}`,
        email: LABORE_COMPANY.email,
        areaServed: 'BR',
        availableLanguage: ['Portuguese'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'recruiting',
        telephone: `+${LABORE_COMPANY.phoneRecruitmentClean}`,
        email: LABORE_COMPANY.emailSelecao,
        areaServed: 'BR',
        availableLanguage: ['Portuguese'],
      },
    ],
    knowsAbout: [
      'Recrutamento e seleção',
      'Gestão de pessoas',
      'Engenharia de segurança do trabalho',
      'PGR',
      'PCMSO',
      'Treinamentos de Normas Regulamentadoras',
    ],
  };
}

export function websiteNode(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_ORIGIN,
    name: LABORE_COMPANY.name,
    inLanguage: 'pt-BR',
    publisher: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_ORIGIN}/vagas?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function webPageNode(options: {
  url: string;
  name: string;
  description: string;
  type?: string;
  image?: string;
}): JsonLd {
  const type = options.type ?? 'WebPage';
  return {
    '@type': type,
    '@id': `${options.url}#webpage`,
    url: options.url,
    name: options.name,
    description: options.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: absUrl(options.image ?? DEFAULT_OG_IMAGE),
  };
}

export function faqPageNode(pageUrl: string): JsonLd {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

export function serviceNode(options: {
  url: string;
  name: string;
  description: string;
}): JsonLd {
  return {
    '@type': 'Service',
    name: options.name,
    description: options.description,
    url: options.url,
    provider: { '@id': ORG_ID },
    areaServed: {
      '@type': 'City',
      name: LABORE_COMPANY.city,
    },
  };
}

export function articleNode(options: {
  url: string;
  title: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}): JsonLd {
  return {
    '@type': 'Article',
    headline: options.title,
    description: options.description,
    image: absUrl(options.image ?? DEFAULT_OG_IMAGE),
    datePublished: options.datePublished,
    dateModified: options.dateModified ?? options.datePublished,
    inLanguage: 'pt-BR',
    author: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: options.author ?? LABORE_COMPANY.name,
    },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: absUrl(options.url),
  };
}

export function jsonLdGraph(page: JsonLd, extra: JsonLd[] = []): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationNode(), websiteNode(), page, ...extra],
  };
}
