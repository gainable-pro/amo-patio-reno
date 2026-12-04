import type { BlogArticle } from '../data/blogArticles';
import type { DomainIntervention } from '../data/companyData';
import type { CitySeoDetails } from '../data/cityPagesData';

const domainSlugMap: Record<string, string> = {
  'energie': 'energie',
  'bati_ancien': 'bati-ancien',
  'amo': 'amo',
  'entreprises': 'entreprises',
  'formation': 'formation'
};

const domainTitleMap: Record<string, string> = {
  'energie': 'Audit Énergétique RGE & Conseil (13) | Patio Réno',
  'bati_ancien': 'Rénovation Bâti Ancien Provençal (13) | Patio Réno',
  'amo': 'Mission AMO Rénovation Énergétique (13) | Patio Réno',
  'entreprises': 'Appui BTP, Dossiers RGE & MOA (13) | Patio Réno',
  'formation': 'Formations Rénovation Énergétique (13) | Patio Réno'
};

function fitTitle(raw: string, max = 60): string {
  if (raw.length <= max) return raw;
  const suffix = ' | Patio Réno';
  const base = raw.replace(/\s*\|\s*AMO Patio Réno.*$/i, '').replace(/\s*\|\s*Patio Réno.*$/i, '').trim();
  if (base.length + suffix.length <= max) return base + suffix;
  if (base.length <= max) return base;
  return base.slice(0, max - 1).replace(/\s+\S*$/, '').trim() + '…';
}

function fitMeta(raw: string, max = 158): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, '').trim() + '…';
}

export function updatePageSeo(params: {
  article?: BlogArticle | null;
  domain?: DomainIntervention | null;
  city?: CitySeoDetails | null;
  section?: string | null;
}) {
  const baseUrl = 'https://www.amopatioreno.fr';
  let title = 'AMO Rénovation Énergétique & Audit RGE (13) | Patio Réno';
  let description = "Cabinet AMO indépendant & Audit Énergétique RGE OPQIBI 1911 par Marion BEAUPUY dans le 13 : Salon-de-Provence, Aix, Marseille, Miramas, Istres, Arles.";
  let canonicalUrl = `${baseUrl}/`;
  let ogImage = `${baseUrl}/og-image.jpg`;

  if (params.city) {
    const c = params.city;
    title = fitTitle(c.title);
    description = fitMeta(c.metaDescription);
    canonicalUrl = `${baseUrl}/villes/${c.slug}`;
  } else if (params.article) {
    const art = params.article;
    title = fitTitle(`${art.title} | Patio Réno`);
    description = fitMeta(art.excerpt);
    canonicalUrl = `${baseUrl}/articles/${art.slug}`;
  } else if (params.domain) {
    const dom = params.domain;
    const domSlug = domainSlugMap[dom.id] || dom.id;
    title = domainTitleMap[dom.id] || fitTitle(`${dom.shortTitle || dom.title} (13) | Patio Réno`);
    description = fitMeta(`${dom.tagline} — ${dom.description}`);
    canonicalUrl = `${baseUrl}/domaines/${domSlug}`;
  } else if (params.section) {
    const sec = params.section;
    if (sec === 'orientateur') {
      title = 'Diagnostic & Orientateur AMO Rénovation (13) | Patio Réno';
      description = 'Identifiez votre parcours AMO, Audit Énergétique RGE OPQIBI 1911 et subventions MaPrimeRénov\' dans les Bouches-du-Rhône avec Marion BEAUPUY.';
      canonicalUrl = `${baseUrl}/orientateur`;
    } else if (sec === 'secteur13') {
      title = 'AMO & Audit Énergétique Bouches-du-Rhône (13) | Patio Réno';
      description = 'Interventions AMO Patio Réno dans le 13 : Salon-de-Provence, Aix-en-Provence, Marseille, Miramas, Istres, Arles, Martigues, Aubagne et Vitrolles.';
      canonicalUrl = `${baseUrl}/secteur-13`;
    } else if (sec === 'blog') {
      title = 'Guides Techniques AMO & Rénovation RGE (13) | Patio Réno';
      description = 'Découvrez nos 40 guides techniques sur l\'audit 3CL, le bâti ancien provençal, MaPrimeRénov\' et le suivi de chantier dans les Bouches-du-Rhône.';
      canonicalUrl = `${baseUrl}/blog`;
    }
  }

  // Update Document Title
  document.title = title;

  // Meta helper
  const setMetaAttr = (selector: string, attr: string, value: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      if (selector.startsWith('meta[name=')) {
        const nameMatch = selector.match(/name="([^"]+)"/);
        if (nameMatch) {
          el = document.createElement('meta');
          el.setAttribute('name', nameMatch[1]);
          document.head.appendChild(el);
        }
      } else if (selector.startsWith('meta[property=')) {
        const propMatch = selector.match(/property="([^"]+)"/);
        if (propMatch) {
          el = document.createElement('meta');
          el.setAttribute('property', propMatch[1]);
          document.head.appendChild(el);
        }
      }
    }
    if (el) {
      el.setAttribute(attr, value);
    }
  };

  setMetaAttr('meta[name="title"]', 'content', title);
  setMetaAttr('meta[name="description"]', 'content', description);
  setMetaAttr('meta[property="og:title"]', 'content', title);
  setMetaAttr('meta[property="og:description"]', 'content', description);
  setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
  setMetaAttr('meta[property="og:image"]', 'content', ogImage);
  setMetaAttr('meta[property="twitter:title"]', 'content', title);
  setMetaAttr('meta[property="twitter:description"]', 'content', description);
  setMetaAttr('meta[property="twitter:url"]', 'content', canonicalUrl);
  setMetaAttr('meta[property="twitter:image"]', 'content', ogImage);

  // Update Canonical Link
  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);

  // Dynamic Schema.org JSON-LD for Articles
  let schemaEl = document.getElementById('dynamic-article-schema');
  if (params.article) {
    const art = params.article;
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      'headline': art.title,
      'description': art.excerpt,
      'author': {
        '@type': 'Person',
        'name': art.author || 'Marion BEAUPUY'
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'AMO Patio Réno',
        'logo': {
          '@type': 'ImageObject',
          'url': `${baseUrl}/logo.jpg`
        }
      },
      'datePublished': art.publishDate,
      'mainEntityOfPage': canonicalUrl,
      'image': ogImage,
      'contentLocation': {
        '@type': 'Place',
        'name': `${art.cityName} (${art.postalCode})`
      }
    };
    if (!schemaEl) {
      schemaEl = document.createElement('script');
      schemaEl.id = 'dynamic-article-schema';
      schemaEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(schemaEl);
    }
    schemaEl.textContent = JSON.stringify(articleSchema);
  } else if (schemaEl) {
    schemaEl.remove();
  }
}
