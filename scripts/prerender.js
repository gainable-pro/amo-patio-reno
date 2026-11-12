import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Helper for ESM directory paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Import TS data modules
import { BLOG_ARTICLES } from '../src/data/blogArticles.js';
import { DOMAINS_INTERVENTION } from '../src/data/companyData.js';
import { CITY_SEO_DATA } from '../src/data/cityPagesData.js';

const baseUrl = 'https://www.amopatioreno.fr';
const todayDate = new Date().toISOString().split('T')[0];

const escapeHtml = (str) =>
  str ? String(str).replace(/&/g, '&amp;')
                   .replace(/</g, '&lt;')
                   .replace(/>/g, '&gt;')
                   .replace(/"/g, '&quot;')
                   .replace(/'/g, '&#039;') : '';

const domainPathSlugMap = {
  'energie': 'energie',
  'bati_ancien': 'bati-ancien',
  'amo': 'amo',
  'entreprises': 'entreprises',
  'formation': 'formation'
};

async function prerender() {
  console.log('🚀 Starting Full Static Site Generation (SSG) for AMO Patio Réno...');

  const distDir = path.join(rootDir, 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('❌ dist/index.html not found! Run vite build first.');
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');

  // List of all pages to pre-render
  const pages = [
    // 1. Homepage
    {
      path: '/',
      fileDir: distDir,
      title: 'AMO Rénovation Énergétique & Audit RGE (13) | Patio Réno — Marion BEAUPUY',
      description: "AMO Patio Réno — Cabinet indépendant d'Assistance à Maîtrise d'Ouvrage (AMO), audit énergétique RGE (OPQIBI 1911) et ingénierie du bâtiment par Marion BEAUPUY dans les Bouches-du-Rhône (13). Salon-de-Provence, Aix-en-Provence, Marseille, Miramas, Istres, Arles, Aubagne.",
      keywords: "AMO rénovation énergétique, Assistance Maître d'Ouvrage, Audit Énergétique 3CL, RGE OPQIBI 1911, Bouches-du-Rhône, 13, Miramas, Istres, Salon-de-Provence, Marseille, Aix-en-Provence, Arles, Aubagne, MaPrimeRénov 2026, Marion Beaupuy",
      ogType: 'website',
      bodyContent: `
        <header>
          <nav aria-label="Navigation principale">
            <a href="/">Accueil</a> | 
            <a href="/orientateur">Diagnostic Projet</a> | 
            <a href="/secteur-13">Secteur 13</a> | 
            <a href="/blog">Blog & Guides</a>
          </nav>
        </header>
        <main>
          <h1>AMO Patio Réno — Du montage à la performance énergétique (13)</h1>
          <p class="hero-intro">Accompagnement indépendant et neutre par <strong>Marion BEAUPUY</strong>, Directrice Technique qualifiée <strong>OPQIBI RGE 1911</strong>. Spécialiste de l'Assistance à Maîtrise d'Ouvrage (AMO), de l'audit énergétique réglementaire 3CL et de la préservation du bâti ancien provençal dans tout le département des Bouches-du-Rhône (13).</p>
          
          <h2>Pourquoi faire appel à un AMO indépendant ?</h2>
          <p>L'Assistant à Maîtrise d'Ouvrage (AMO) est votre allié technique et financier exclusif. Contrairement aux entreprises de travaux, l'AMO ne vend aucun matériel et n'a aucun lien commercial avec les artisans. Notre rôle : sécuriser vos budgets, analyser les devis, optimiser jusqu'à 80% d'aides (MaPrimeRénov' 2026, CEE, Éco-PTZ) et contrôler la conformité de chaque étape du chantier.</p>

          <h2>Nos 5 Domaines d'Intervention Spécialisés</h2>
          <ul>
            ${DOMAINS_INTERVENTION.map(dom => {
              const slug = domainPathSlugMap[dom.id] || dom.id;
              return `<li>
                <h3><a href="/domaines/${slug}">${escapeHtml(dom.title)}</a></h3>
                <p>${escapeHtml(dom.description)}</p>
              </li>`;
            }).join('\n')}
          </ul>

          <h2>Intervention Privilégiée dans les Bouches-du-Rhône (13)</h2>
          <p>Consultez nos pages locales dédiées avec le contexte architectural et climatique de chaque commune :</p>
          <ul>
            ${Object.keys(CITY_SEO_DATA).map(slug => {
              const c = CITY_SEO_DATA[slug];
              return `<li><a href="/villes/${slug}">AMO & Audit Énergétique RGE à ${escapeHtml(c.cityName)} (${c.postalCode})</a></li>`;
            }).join('\n')}
          </ul>

          <h2>Guides Techniques Récents & Cas Pratiques</h2>
          <ul>
            ${BLOG_ARTICLES.slice(0, 8).map(art => `
              <li>
                <a href="/articles/${art.slug}">${escapeHtml(art.title)}</a>
                <p>${escapeHtml(art.excerpt)}</p>
              </li>
            `).join('\n')}
          </ul>
        </main>
      `,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfessionalService',
            'name': 'AMO Patio Réno — Marion BEAUPUY',
            'image': `${baseUrl}/logo.jpg`,
            '@id': `${baseUrl}/#business`,
            'url': `${baseUrl}/`,
            'telephone': '+33784429198',
            'email': 'contact@amopatioreno.fr',
            'priceRange': '€€',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': '320 Chemin de Mireille',
              'addressLocality': 'Salon-de-Provence',
              'postalCode': '13300',
              'addressRegion': 'Bouches-du-Rhône',
              'addressCountry': 'FR'
            },
            'geo': {
              '@type': 'GeoCoordinates',
              'latitude': 43.6403,
              'longitude': 5.0975
            },
            'areaServed': [
              'Salon-de-Provence', 'Miramas', 'Istres', 'Marseille', 'Aix-en-Provence', 'Arles', 'Aubagne', 'Martigues', 'La Ciotat', 'Vitrolles', 'Bouches-du-Rhône'
            ],
            'knowsAbout': [
              'Assistance à Maîtrise d\'Ouvrage (AMO)',
              'Audit Énergétique 3CL RGE',
              'Restauration du Bâti Ancien Provençal',
              'Loi MOP',
              'MaPrimeRénov 2026',
              'OPQIBI RGE 1911'
            ]
          }
        ]
      }
    },

    // 2. Main Sections
    {
      path: '/orientateur',
      fileDir: path.join(distDir, 'orientateur'),
      title: 'Diagnostic & Orientateur Projet AMO Rénovation (13) | Patio Réno',
      description: "Simulez vos besoins en Assistance à Maîtrise d'Ouvrage (AMO), Audit Énergétique RGE et subventions MaPrimeRénov' dans les Bouches-du-Rhône.",
      keywords: "orientateur AMO, diagnostic rénovation, simulateur MaPrimeRénov 2026, audit RGE 13, Marion Beaupuy",
      ogType: 'website',
      bodyContent: `
        <header>
          <nav><a href="/">Accueil</a> > <span>Diagnostic & Orientateur</span></nav>
        </header>
        <main>
          <h1>Orientateur & Diagnostic Projet AMO Rénovation (13)</h1>
          <p>Identifiez vos besoins précis en Assistance à Maîtrise d'Ouvrage (AMO), Audit Énergétique RGE (OPQIBI 1911) et financement MaPrimeRénov 2026 selon votre profil :</p>
          
          <h2>1. Particuliers & Copropriétaires</h2>
          <p>Pour vos projets d'audit réglementaire vente ou rénovation d'ampleur, bénéficiez d'une aide technique pour choisir le bon scénario et les artisans RGE fiables.</p>
          
          <h2>2. Entreprises du BTP</h2>
          <p>Sous-traitance de dossiers techniques, conformité RGE, relation MOA et fluidification de la validation des devis.</p>

          <h2>3. Collectivités & Bailleurs</h2>
          <p>AMO Loi MOP, cadrage de dossiers de consultation (DCE) et pilotage de chantiers de rénovation thermique.</p>
          
          <p><a href="/#contact_section">Prendre rendez-vous avec Marion BEAUPUY</a></p>
        </main>
      `,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': `${baseUrl}/` },
              { '@type': 'ListItem', 'position': 2, 'name': 'Diagnostic Projet', 'item': `${baseUrl}/orientateur` }
            ]
          }
        ]
      }
    },
    {
      path: '/secteur-13',
      fileDir: path.join(distDir, 'secteur-13'),
      title: 'AMO & Audit Énergétique Bouches-du-Rhône (13) | Miramas, Istres, Salon, Aix, Marseille',
      description: "Cabinet AMO Patio Réno par Marion BEAUPUY : conseil en rénovation énergétique et suivi de chantier à Miramas, Istres, Salon-de-Provence, Aix-en-Provence, Marseille, Arles.",
      keywords: "AMO Miramas, AMO Istres, AMO Salon-de-Provence, AMO Aix-en-Provence, AMO Marseille, audit énergétique 13",
      ogType: 'website',
      bodyContent: `
        <header>
          <nav><a href="/">Accueil</a> > <span>Secteur Bouches-du-Rhône (13)</span></nav>
        </header>
        <main>
          <h1>AMO & Audit Énergétique dans les Bouches-du-Rhône (13)</h1>
          <p>Le cabinet AMO Patio Réno intervient sur l'ensemble du département des Bouches-du-Rhône pour accompagner les projets de rénovation thermique, d'audit énergétique RGE et de préservation du patrimoine provençal.</p>
          
          <h2>Nos Communes d'Intervention Majeures</h2>
          <ul>
            ${Object.keys(CITY_SEO_DATA).map(slug => {
              const c = CITY_SEO_DATA[slug];
              return `<li>
                <h3><a href="/villes/${slug}">AMO & Audit RGE à ${escapeHtml(c.cityName)} (${c.postalCode})</a></h3>
                <p>${escapeHtml(c.intro)}</p>
              </li>`;
            }).join('\n')}
          </ul>
        </main>
      `,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': `${baseUrl}/` },
              { '@type': 'ListItem', 'position': 2, 'name': 'Secteur Bouches-du-Rhône (13)', 'item': `${baseUrl}/secteur-13` }
            ]
          }
        ]
      }
    },
    {
      path: '/blog',
      fileDir: path.join(distDir, 'blog'),
      title: 'Blog Technique AMO & Guides Rénovation Énergétique RGE (13) | Patio Réno',
      description: "Retrouvez nos 40 guides techniques sur l'audit 3CL, le bâti ancien provençal, la réglementation MaPrimeRénov' 2026 et l'accompagnement de chantier dans le 13.",
      keywords: "blog AMO, guides rénovation énergétique, tutoriels RGE, audit 3CL, bâti ancien provençal",
      ogType: 'website',
      bodyContent: `
        <header>
          <nav><a href="/">Accueil</a> > <span>Blog & Guides Techniques</span></nav>
        </header>
        <main>
          <h1>Blog Technique AMO & Guides Rénovation Énergétique RGE (13)</h1>
          <p>Retrouvez l'ensemble de nos 40 publications techniques et retours d'expérience pour réussir vos travaux de rénovation énergétique et sécuriser vos budgets dans les Bouches-du-Rhône.</p>
          
          <h2>Tous les Articles et Guides Techniques</h2>
          <ul>
            ${BLOG_ARTICLES.map(art => `
              <li>
                <h3><a href="/articles/${art.slug}">${escapeHtml(art.title)}</a></h3>
                <p><em>${escapeHtml(art.domainTitle)} — ${escapeHtml(art.cityName)} (${art.postalCode}) | Par ${escapeHtml(art.author)}</em></p>
                <p>${escapeHtml(art.excerpt)}</p>
              </li>
            `).join('\n')}
          </ul>
        </main>
      `,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': `${baseUrl}/` },
              { '@type': 'ListItem', 'position': 2, 'name': 'Blog & Guides Techniques', 'item': `${baseUrl}/blog` }
            ]
          }
        ]
      }
    }
  ];

  // 3. City Landing Pages (/villes/:slug)
  Object.keys(CITY_SEO_DATA).forEach(slug => {
    const city = CITY_SEO_DATA[slug];
    const matchingArticles = BLOG_ARTICLES.filter(a => a.cityName.toLowerCase() === city.cityName.toLowerCase());

    const faqSchema = (city.faq && city.faq.length > 0) ? {
      '@type': 'FAQPage',
      'mainEntity': city.faq.map(f => ({
        '@type': 'Question',
        'name': f.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': f.answer
        }
      }))
    } : null;

    const schemas = [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': `${baseUrl}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Villes (13)', 'item': `${baseUrl}/secteur-13` },
          { '@type': 'ListItem', 'position': 3, 'name': city.cityName, 'item': `${baseUrl}/villes/${slug}` }
        ]
      },
      {
        '@type': 'ProfessionalService',
        'name': `AMO Patio Réno — ${city.cityName}`,
        'description': city.metaDescription,
        'url': `${baseUrl}/villes/${city.slug}`,
        'telephone': '+33784429198',
        'email': 'contact@amopatioreno.fr',
        'priceRange': '€€',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': '320 Chemin de Mireille',
          'addressLocality': 'Salon-de-Provence',
          'postalCode': '13300',
          'addressRegion': 'Bouches-du-Rhône',
          'addressCountry': 'FR'
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': city.geoCoordinates.latitude,
          'longitude': city.geoCoordinates.longitude
        },
        'areaServed': {
          '@type': 'AdministrativeArea',
          'name': `${city.cityName} (${city.postalCode})`
        }
      }
    ];

    if (faqSchema) schemas.push(faqSchema);

    pages.push({
      path: `/villes/${slug}`,
      fileDir: path.join(distDir, 'villes', slug),
      title: city.title,
      description: city.metaDescription,
      keywords: `AMO ${city.cityName}, Audit Énergétique RGE ${city.cityName}, Rénovation thermique ${city.cityName}, MaPrimeRénov ${city.cityName}, ${city.postalCode}, Marion Beaupuy`,
      ogType: 'website',
      bodyContent: `
        <header>
          <nav><a href="/">Accueil</a> > <a href="/secteur-13">Villes (13)</a> > <span>${escapeHtml(city.cityName)}</span></nav>
        </header>
        <main>
          <h1>${escapeHtml(city.h1)}</h1>
          <p>${escapeHtml(city.intro)}</p>
          <blockquote>${escapeHtml(city.heroTagline)}</blockquote>
          
          <h2>Spécificités du parc immobilier et du climat à ${escapeHtml(city.cityName)} (${city.postalCode})</h2>
          <p>${escapeHtml(city.specificsText)}</p>
          <p>${escapeHtml(city.localHousingContext)}</p>

          <h2>Nos Prestations AMO & Audit Énergétique RGE à ${escapeHtml(city.cityName)}</h2>
          <ul>
            ${city.recommendedServices.map(s => `
              <li>
                <strong>${escapeHtml(s.title)}</strong> : ${escapeHtml(s.description)}
              </li>
            `).join('\n')}
          </ul>

          ${matchingArticles.length > 0 ? `
          <h2>Guides Techniques & Retours d'Expérience à ${escapeHtml(city.cityName)}</h2>
          <ul>
            ${matchingArticles.map(ma => `<li><a href="/articles/${ma.slug}">${escapeHtml(ma.title)}</a></li>`).join('\n')}
          </ul>
          ` : ''}

          <h2>Foire Aux Questions — Rénovation Énergétique à ${escapeHtml(city.cityName)}</h2>
          ${city.faq ? city.faq.map(f => `
            <div>
              <h3>${escapeHtml(f.question)}</h3>
              <p>${escapeHtml(f.answer)}</p>
            </div>
          `).join('\n') : ''}

          <h2>Autres communes d'intervention dans les Bouches-du-Rhône (13)</h2>
          <ul>
            ${Object.keys(CITY_SEO_DATA).map(otherSlug => {
              const oc = CITY_SEO_DATA[otherSlug];
              return `<li><a href="/villes/${otherSlug}">AMO & Audit RGE à ${escapeHtml(oc.cityName)} (${oc.postalCode})</a></li>`;
            }).join('\n')}
          </ul>
        </main>
      `,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': schemas
      }
    });
  });

  // 4. Domaines d'Intervention (/domaines/:slug)
  DOMAINS_INTERVENTION.forEach(dom => {
    const slug = domainPathSlugMap[dom.id] || dom.id;
    const matchingArticles = BLOG_ARTICLES.filter(a => a.domainId === dom.id);

    pages.push({
      path: `/domaines/${slug}`,
      fileDir: path.join(distDir, 'domaines', slug),
      title: `${dom.title} — AMO Rénovation (13) | Patio Réno`,
      description: `${dom.tagline} — ${dom.description.substring(0, 160)}`,
      keywords: `${dom.title}, ${dom.shortTitle}, AMO, rénovation énergétique, 13, Bouches-du-Rhône, Marion BEAUPUY`,
      ogType: 'website',
      bodyContent: `
        <header>
          <nav><a href="/">Accueil</a> > <span>${escapeHtml(dom.title)}</span></nav>
        </header>
        <main>
          <h1>${escapeHtml(dom.title)}</h1>
          <p><em>${escapeHtml(dom.tagline)}</em></p>
          <p>${escapeHtml(dom.description)}</p>
          
          <h2>Points clés d'intervention technique</h2>
          <ul>
            ${dom.bulletPoints.map(bp => `<li>${escapeHtml(bp)}</li>`).join('\n')}
          </ul>

          <h2>Articles et Guides Liés</h2>
          <ul>
            ${matchingArticles.map(art => `<li><a href="/articles/${art.slug}">${escapeHtml(art.title)}</a> (${escapeHtml(art.cityName)})</li>`).join('\n')}
          </ul>
        </main>
      `,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': `${baseUrl}/` },
              { '@type': 'ListItem', 'position': 2, 'name': dom.title, 'item': `${baseUrl}/domaines/${slug}` }
            ]
          }
        ]
      }
    });
  });

  // 5. Technical Articles (/articles/:slug) — FULL RICH CONTENT INJECTION
  BLOG_ARTICLES.forEach(art => {
    const citySlug = art.cityName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
    const domainSlug = domainPathSlugMap[art.domainId] || art.domainId;
    const related = BLOG_ARTICLES.filter(a => a.id !== art.id && (a.domainId === art.domainId || a.cityName === art.cityName)).slice(0, 3);

    // Stripped plain text for Schema.org articleBody
    const cleanArticleBody = (art.contentHtml || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

    pages.push({
      path: `/articles/${art.slug}`,
      fileDir: path.join(distDir, 'articles', art.slug),
      title: `${art.title} | AMO Patio Réno (13)`,
      description: art.excerpt,
      keywords: `${art.domainTitle}, AMO, ${art.cityName}, ${art.postalCode}, Marion BEAUPUY, Audit Énergétique RGE, Bouches-du-Rhône, rénovation thermique`,
      ogType: 'article',
      bodyContent: `
        <header>
          <nav aria-label="Fil d'Ariane">
            <a href="/">Accueil</a> &gt; 
            <a href="/blog">Blog &amp; Guides Techniques</a> &gt; 
            <a href="/domaines/${domainSlug}">${escapeHtml(art.domainTitle)}</a> &gt; 
            <span>${escapeHtml(art.title)}</span>
          </nav>
        </header>
        <main>
          <article>
            <h1>${escapeHtml(art.title)}</h1>
            <div class="article-meta">
              <p>Par <strong>${escapeHtml(art.author || 'Marion BEAUPUY')}</strong> — Directrice Technique qualifiée OPQIBI RGE 1911</p>
              <p>Publié le <time datetime="${escapeHtml(art.publishDate)}">${escapeHtml(art.publishDate)}</time> | Localisation : <strong>${escapeHtml(art.cityName)} (${art.postalCode})</strong> | Temps de lecture estimé : ${art.readTimeMinutes} min</p>
            </div>
            
            <div class="article-lead">
              <p><strong>${escapeHtml(art.excerpt)}</strong></p>
            </div>

            ${art.keyTakeaways && art.keyTakeaways.length > 0 ? `
            <section class="key-takeaways">
              <h2>Points clés à retenir</h2>
              <ul>
                ${art.keyTakeaways.map(t => `<li>${escapeHtml(t)}</li>`).join('\n')}
              </ul>
            </section>
            ` : ''}

            <section class="article-content">
              ${art.contentHtml || `<p>${escapeHtml(art.excerpt)}</p>`}
            </section>

            <section class="article-author-box">
              <h2>À propos de l'auteure : Marion BEAUPUY</h2>
              <p>Marion BEAUPUY est fondatrice et Directrice Technique du cabinet <strong>AMO Patio Réno</strong> à Salon-de-Provence. Titulaire de la qualification <strong>OPQIBI 1911</strong> (Audit Énergétique RGE) et spécialiste de la rénovation thermique et du bâti ancien provençal, elle accompagne maîtres d'ouvrage particuliers, copropriétés et collectivités dans tout le département des Bouches-du-Rhône (13).</p>
              <p>Contact direct : <a href="tel:+33784429198">07 84 42 91 98</a> | <a href="mailto:contact@amopatioreno.fr">contact@amopatioreno.fr</a></p>
            </section>

            <section class="article-cta">
              <h2>Vous avez un projet de rénovation ou d'audit à ${escapeHtml(art.cityName)} ?</h2>
              <p>Bénéficiez d'un conseil neutre et indépendant pour cadrer votre budget, choisir les bons artisans RGE et mobiliser jusqu'à 80% d'aides financières (MaPrimeRénov' 2026, CEE, Éco-PTZ).</p>
              <p>
                <a href="/villes/${citySlug}">Découvrir nos interventions à ${escapeHtml(art.cityName)}</a> | 
                <a href="/orientateur">Faire un diagnostic en ligne</a> | 
                <a href="/#contact_section">Demander un rendez-vous</a>
              </p>
            </section>

            ${related.length > 0 ? `
            <section class="related-articles">
              <h2>Guides et articles complémentaires recommandés</h2>
              <ul>
                ${related.map(r => `<li><a href="/articles/${r.slug}">${escapeHtml(r.title)}</a> (${escapeHtml(r.cityName)})</li>`).join('\n')}
              </ul>
            </section>
            ` : ''}
          </article>
        </main>
      `,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': `${baseUrl}/` },
              { '@type': 'ListItem', 'position': 2, 'name': 'Blog & Guides', 'item': `${baseUrl}/blog` },
              { '@type': 'ListItem', 'position': 3, 'name': art.domainTitle, 'item': `${baseUrl}/domaines/${domainSlug}` },
              { '@type': 'ListItem', 'position': 4, 'name': art.title, 'item': `${baseUrl}/articles/${art.slug}` }
            ]
          },
          {
            '@type': 'BlogPosting',
            'headline': art.title,
            'description': art.excerpt,
            'articleBody': cleanArticleBody,
            'author': {
              '@type': 'Person',
              'name': art.author || 'Marion BEAUPUY',
              'jobTitle': 'Directrice Technique & Conseil AMO',
              'worksFor': {
                '@type': 'Organization',
                'name': 'AMO Patio Réno'
              }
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
            'dateModified': todayDate,
            'mainEntityOfPage': `${baseUrl}/articles/${art.slug}`,
            'image': `${baseUrl}/og-image.jpg`,
            'contentLocation': {
              '@type': 'Place',
              'name': `${art.cityName} (${art.postalCode})`
            }
          }
        ]
      }
    });
  });

  let generatedCount = 0;
  const sitemapUrls = [];

  for (const page of pages) {
    const canonicalUrl = page.path === '/' ? `${baseUrl}/` : `${baseUrl}${page.path}`;
    const safeTitle = escapeHtml(page.title);
    const safeDescription = escapeHtml(page.description);
    const safeKeywords = escapeHtml(page.keywords || '');

    sitemapUrls.push({
      loc: canonicalUrl,
      lastmod: todayDate,
      priority: page.path === '/' ? '1.0' : page.path.startsWith('/villes/') ? '0.9' : '0.8'
    });

    let html = baseTemplate;

    // Replace Title
    html = html.replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`);
    html = html.replace(/<meta name="title" content=".*?" \/>/s, `<meta name="title" content="${safeTitle}" />`);

    // Replace Meta Description & Keywords & Canonical
    html = html.replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${safeDescription}" />`);
    html = html.replace(/<meta name="keywords" content=".*?" \/>/s, `<meta name="keywords" content="${safeKeywords}" />`);
    html = html.replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${canonicalUrl}" />`);

    // Replace Open Graph Tags
    html = html.replace(/<meta property="og:type" content=".*?" \/>/s, `<meta property="og:type" content="${page.ogType}" />`);
    html = html.replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${canonicalUrl}" />`);
    html = html.replace(/<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${safeTitle}" />`);
    html = html.replace(/<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${safeDescription}" />`);

    // Replace Twitter Tags
    html = html.replace(/<meta property="twitter:url" content=".*?" \/>/s, `<meta property="twitter:url" content="${canonicalUrl}" />`);
    html = html.replace(/<meta property="twitter:title" content=".*?" \/>/s, `<meta property="twitter:title" content="${safeTitle}" />`);
    html = html.replace(/<meta property="twitter:description" content=".*?" \/>/s, `<meta property="twitter:description" content="${safeDescription}" />`);

    // Inject Rich HTML Body Content inside <div id="root"></div>
    if (page.bodyContent) {
      html = html.replace('<div id="root"></div>', `<div id="root">${page.bodyContent}</div>`);
    }

    // Add/Replace JSON-LD Schema if present
    if (page.jsonLd) {
      const jsonLdString = `<script type="application/ld+json">\n${JSON.stringify(page.jsonLd, null, 2)}\n</script>`;
      html = html.replace(/<script type="application\/ld\+json">.*?<\/script>/s, jsonLdString);
    }

    // Ensure directory exists
    if (!fs.existsSync(page.fileDir)) {
      fs.mkdirSync(page.fileDir, { recursive: true });
    }

    const outputFile = page.path === '/' 
      ? path.join(distDir, 'index.html') 
      : path.join(page.fileDir, 'index.html');

    fs.writeFileSync(outputFile, html, 'utf-8');
    generatedCount++;
  }

  console.log(`✅ Pre-rendered ${generatedCount} static HTML pages in dist/ with FULL RICH TEXT & SCHEMA!`);

  // Generate Sitemap.xml with TODAY'S date
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  }
  console.log(`✅ Generated updated sitemap.xml with ${sitemapUrls.length} URLs (lastmod: ${todayDate})!`);
}

prerender().catch(err => {
  console.error('❌ Error during pre-rendering:', err);
  process.exit(1);
});
