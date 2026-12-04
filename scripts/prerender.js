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

const HQ_ADDRESS = {
  '@type': 'PostalAddress',
  'streetAddress': '320 Chemin de Mireille',
  'addressLocality': 'Salon-de-Provence',
  'postalCode': '13300',
  'addressRegion': 'Bouches-du-Rhône',
  'addressCountry': 'FR'
};

const HQ_GEO = {
  '@type': 'GeoCoordinates',
  'latitude': 43.6403,
  'longitude': 5.0975
};

const SAME_AS_LINKS = [
  'https://www.linkedin.com/in/marion-beaupuy20181986/',
  'https://annuaire-entreprises.data.gouv.fr/entreprise/991774381'
];

const escapeHtml = (str) =>
  str ? String(str).replace(/&/g, '&amp;')
                   .replace(/</g, '&lt;')
                   .replace(/>/g, '&gt;')
                   .replace(/"/g, '&quot;')
                   .replace(/'/g, '&#039;') : '';

function fitTitle(raw, max = 60) {
  const clean = String(raw || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const suffix = ' | Patio Réno';
  const base = clean.replace(/\s*\|\s*AMO Patio Réno.*$/i, '').replace(/\s*\|\s*Patio Réno.*$/i, '').trim();
  if (base.length + suffix.length <= max) return base + suffix;
  if (base.length <= max) return base;
  return base.slice(0, max - 1).replace(/\s+\S*$/, '').trim() + '…';
}

function fitMeta(raw, max = 158) {
  const clean = String(raw || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, '').trim() + '…';
}

const domainPathSlugMap = {
  'energie': 'energie',
  'bati_ancien': 'bati-ancien',
  'amo': 'amo',
  'entreprises': 'entreprises',
  'formation': 'formation'
};

const domainSeoTitles = {
  'energie': 'Audit Énergétique RGE & Conseil (13) | Patio Réno',
  'bati_ancien': 'Rénovation Bâti Ancien Provençal (13) | Patio Réno',
  'amo': 'Mission AMO Rénovation Énergétique (13) | Patio Réno',
  'entreprises': 'Appui BTP, Dossiers RGE & MOA (13) | Patio Réno',
  'formation': 'Formations Rénovation Énergétique (13) | Patio Réno'
};

const domainDeepContent = {
  'energie': `
    <h2>Méthodologie d'Audit Énergétique Réglementaire 3CL (OPQIBI 1911)</h2>
    <p>Réalisé personnellement sur site dans les Bouches-du-Rhône par <strong>Marion BEAUPUY</strong> (qualification <strong>OPQIBI RGE N°1911</strong>), l'audit énergétique réglementaire va bien au-delà d'un simple DPE. Il comprend le relevé géométrique et constructif complet des parois, l'examen des ponts thermiques, l'évaluation du système de ventilation, l'analyse des pathologies d'humidité et l'étude fine des factures réelles.</p>
    <p>Nous élaborons au minimum deux scénarios de travaux chiffrés (en une étape de rénovation d'ampleur ou par étapes coordonnées) permettant d'atteindre les classes C, B ou A, tout en sécurisant le confort d'été méditerranéen indispensable entre Salon-de-Provence, Aix-en-Provence et Marseille. Chaque scénario précise le coût prévisionnel HT/TTC par lot, les économies d'énergie attendues et le plan de financement mobilisable (MaPrimeRénov' Parcours Accompagné, CEE, Éco-PTZ à taux zéro jusqu'à 50 000 € et TVA à 5,5 %).</p>
  `,
  'bati_ancien': `
    <h2>Préserver l'Équilibre Hygrothermique des Mas, Bastides et Immeubles Provençaux</h2>
    <p>Le bâti construit avant 1948 dans les Bouches-du-Rhône (maçonneries en pierre calcaire de Fontvieille ou de Rognes, moellons hourdés à la chaux, pisé, tomettes sur terre-plein et charpentes traditionnelles) fonctionne par capillarité et perspirance. L'application d'enduits ciment ou d'isolants synthétiques étanches à la vapeur d'eau enferme l'humidité dans les murs, accélère le décollement des parements et dégrade la qualité de l'air intérieur.</p>
    <p>AMO Patio Réno prescrit des solutions biosourcées et minérales compatibles avec le patrimoine provençal et les exigences des Architectes des Bâtiments de France (ABF) : correcteurs thermiques chaux-chanvre, panneaux de fibre de bois haute densité à fort déphasage estival (&gt;10 heures), ouate de cellulose, liège expansé imputrescible en soubassement et frein-vapeur hygrovariables.</p>
  `,
  'amo': `
    <h2>Pourquoi Confier votre Mission AMO en Rénovation Énergétique à un Tiers Indépendant ?</h2>
    <p>Dans un projet de rénovation globale ou de réhabilitation lourde, le Maître d'Ouvrage (particulier, syndic de copropriété, SCI ou collectivité) fait face à une asymétrie technique face aux devis d'entreprises. Contrairement à un courtier en travaux ou à un contractant général, le cabinet <strong>AMO Patio Réno</strong> est juridiquement et financièrement 100 % indépendant : nous ne percevons aucune commission sur les marchés d'artisans.</p>
    <p>Notre mission AMO couvre l'ensemble du cycle projet : définition du programme fonctionnel et énergétique, rédaction du cahier des charges de consultation, vérification des assurances décennales et qualifications RGE effectives à la date d'engagement, analyse comparative ligne à ligne des devis (élimination des surcoûts et doublons), planification des lots, réunions de suivi de chantier avec comptes rendus illustrés et assistance aux opérations préalables à la réception (OPR).</p>
  `,
  'entreprises': `
    <h2>Externalisation Technique RGE & Fluidification de la Relation Maître d'Ouvrage pour PME BTP</h2>
    <p>Les artisans et PME du bâtiment des Bouches-du-Rhône consacrent un temps considérable au montage administratif RGE/CEE, au chiffrage d'avenants et à la pédagogie technique auprès de leurs clients. AMO Patio Réno intervient en appui structurant : vérification amont de la conformité des fiches d'opérations standardisées et des critères techniques RGE (résistances thermiques R, COP/SCOP, étanchéité), préparation des dossiers d'audit et médiation préventive.</p>
    <p>Cette rigueur documentaire sécurise le paiement des situations de travaux, évite les blocages lors des contrôles COFRAC/RGE sur chantier et renforce durablement la satisfaction des maîtres d'ouvrage privés comme publics.</p>
  `,
  'formation': `
    <h2>Ingénierie Pédagogique & Formations Qualifiantes Bâtiment Durable (Niveau Bac+3 à Bac+5)</h2>
    <p>Référente pédagogique auprès de la <strong>CCI Aix-Marseille-Provence EcoCampus</strong> et formatrice expérimentée, <strong>Marion BEAUPUY</strong> conçoit et anime des modules professionnels à destination des futurs chefs de projet rénovation énergétique, diagnostiqueurs immobiliers, chargés d'opérations de bailleurs sociaux et conducteurs de travaux dans toute la région Provence-Alpes-Côte d'Azur.</p>
    <p>Les programmes couvrent la thermique du bâtiment (méthode réglementaire 3CL-DPE), les pathologies hygrothermiques du bâti ancien, le cadre juridique de la Loi MOP et des marchés privés (norme NF P 03-001), le pilotage budgétaire/planning (WBS, PERT) et le montage financier des opérations de décarbonation.</p>
  `
};

async function prerender() {
  console.log('🚀 Starting Full Static Site Generation (SSG V5) for AMO Patio Réno...');

  const distDir = path.join(rootDir, 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('❌ dist/index.html not found! Run vite build first.');
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');

  const navHeaderHtml = `
    <header>
      <nav aria-label="Navigation principale">
        <a href="/">Accueil</a> |
        <a href="/orientateur">Diagnostic Projet</a> |
        <a href="/domaines/amo">Mission AMO</a> |
        <a href="/domaines/energie">Audit RGE</a> |
        <a href="/domaines/bati-ancien">Bâti Ancien</a> |
        <a href="/secteur-13">Villes (13)</a> |
        <a href="/blog">Guides RGE</a>
      </nav>
    </header>
  `;

  // List of all pages to pre-render
  const pages = [
    // 1. Homepage
    {
      path: '/',
      fileDir: distDir,
      title: 'AMO Rénovation Énergétique & Audit RGE (13) | Patio Réno',
      description: "Cabinet AMO indépendant & Audit Énergétique RGE OPQIBI 1911 par Marion BEAUPUY dans le 13 : Salon-de-Provence, Aix, Marseille, Miramas, Istres, Arles.",
      keywords: "AMO rénovation énergétique, Assistance Maître d'Ouvrage, Audit Énergétique 3CL, RGE OPQIBI 1911, Bouches-du-Rhône, 13, Salon-de-Provence, Aix-en-Provence, Marseille, Miramas, Istres, Arles",
      ogType: 'website',
      bodyContent: `
        ${navHeaderHtml}
        <main>
          <h1>AMO Patio Réno — Assistance à Maîtrise d'Ouvrage &amp; Audit Énergétique RGE (13)</h1>
          <p class="hero-intro">Accompagnement technique 100 % indépendant et neutre par <strong>Marion BEAUPUY</strong>, Directrice Technique qualifiée <strong>OPQIBI RGE N°1911</strong> et référente pédagogique CCI EcoCampus. Basé à <strong>Salon-de-Provence (13300)</strong>, le cabinet AMO Patio Réno sécurise vos audits énergétiques réglementaires 3CL, vos rénovations d'ampleur et la réhabilitation du bâti ancien provençal dans tout le département des Bouches-du-Rhône (13).</p>
          
          <h2>Pourquoi faire appel à un AMO indépendant en rénovation énergétique ?</h2>
          <p>L'Assistant à Maîtrise d'Ouvrage (AMO) est votre allié technique et financier exclusif. Contrairement aux courtiers ou entreprises générales, AMO Patio Réno ne vend aucun équipement et ne perçoit aucune commission d'artisans. Notre mission : fiabiliser votre diagnostic thermique, rédiger un programme de travaux réaliste, comparer objectivement les devis RGE, mobiliser les aides publiques (MaPrimeRénov' Parcours Accompagné, CEE, Éco-PTZ) et contrôler l'exécution sur chantier jusqu'à la réception.</p>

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

          <h2>Interventions de Proximité dans les Bouches-du-Rhône (13)</h2>
          <p>Découvrez nos pages locales dédiées détaillant les spécificités architecturales, climatiques (Mistral, confort d'été, ABF) et les aides mobilisables par commune :</p>
          <ul>
            ${Object.keys(CITY_SEO_DATA).map(slug => {
              const c = CITY_SEO_DATA[slug];
              return `<li><a href="/villes/${slug}">AMO &amp; Audit Énergétique RGE à ${escapeHtml(c.cityName)} (${escapeHtml(c.postalCode)})</a></li>`;
            }).join('\n')}
          </ul>

          <h2>Guides Techniques Récents &amp; Cas Pratiques RGE</h2>
          <ul>
            ${BLOG_ARTICLES.slice(0, 10).map(art => `
              <li>
                <a href="/articles/${art.slug}">${escapeHtml(art.title)}</a>
                <p>${escapeHtml(art.excerpt)}</p>
              </li>
            `).join('\n')}
          </ul>
          <p><a href="/blog">Consulter l'intégralité de nos 40 guides techniques AMO &amp; RGE dans le 13</a></p>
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
            'address': HQ_ADDRESS,
            'geo': HQ_GEO,
            'sameAs': SAME_AS_LINKS,
            'founder': {
              '@type': 'Person',
              '@id': `${baseUrl}/#marion-beaupuy`,
              'name': 'Marion BEAUPUY',
              'jobTitle': 'Directrice Technique AMO & Auditrice Énergétique RGE OPQIBI 1911',
              'sameAs': ['https://www.linkedin.com/in/marion-beaupuy20181986/']
            },
            'areaServed': [
              'Salon-de-Provence', 'Miramas', 'Istres', 'Marseille', 'Aix-en-Provence', 'Arles', 'Aubagne', 'Martigues', 'Vitrolles', 'Bouches-du-Rhône'
            ],
            'knowsAbout': [
              'Assistance à Maîtrise d\'Ouvrage (AMO)',
              'Audit Énergétique 3CL RGE OPQIBI 1911',
              'Restauration du Bâti Ancien Provençal',
              'Loi MOP',
              'MaPrimeRénov Parcours Accompagné'
            ]
          }
        ]
      }
    },

    // 2. Main Sections
    {
      path: '/orientateur',
      fileDir: path.join(distDir, 'orientateur'),
      title: 'Diagnostic & Orientateur AMO Rénovation (13) | Patio Réno',
      description: "Identifiez votre parcours AMO, Audit Énergétique RGE OPQIBI 1911 et subventions MaPrimeRénov' dans les Bouches-du-Rhône avec Marion BEAUPUY.",
      keywords: "orientateur AMO, diagnostic rénovation énergétique, simulateur MaPrimeRénov 13, audit RGE OPQIBI 1911, Marion Beaupuy",
      ogType: 'website',
      bodyContent: `
        ${navHeaderHtml}
        <main>
          <nav aria-label="Fil d'Ariane"><a href="/">Accueil</a> &gt; <span>Diagnostic &amp; Orientateur Projet</span></nav>
          <h1>Orientateur &amp; Diagnostic Projet AMO Rénovation Énergétique (13)</h1>
          <p>Chaque maître d'ouvrage dans les Bouches-du-Rhône fait face à des enjeux techniques, réglementaires et financiers spécifiques. Grâce à cet orientateur conçu par <strong>Marion BEAUPUY (qualifiée OPQIBI RGE N°1911)</strong>, identifiez immédiatement la mission d'audit thermique ou d'Assistance à Maîtrise d'Ouvrage (AMO) adaptée à votre statut et à votre patrimoine.</p>
          
          <h2>1. Propriétaires Occupants, Acquéreurs &amp; Bailleurs Privés</h2>
          <p>Vous vendez une maison classée E, F ou G soumise à l'obligation d'audit énergétique réglementaire, vous achetez un bien ancien à rénover entre Salon-de-Provence, Aix-en-Provence, Miramas ou Marseille, ou vous souhaitez sortir durablement votre logement du statut de passoire thermique ? Nous réalisons votre <strong>audit énergétique 3CL RGE</strong> sur site, définissons le bouquet optimal (isolation biosourcée, menuiseries, ventilation, chauffage décarboné, confort d'été) et sécurisons vos devis d'artisans RGE ainsi que vos aides (MaPrimeRénov' Rénovation d'ampleur, Éco-PTZ, CEE).</p>
          <p>Consultez nos expertises dédiées : <a href="/domaines/energie">Audit Énergétique RGE</a>, <a href="/domaines/bati-ancien">Rénovation du Bâti Ancien</a> et <a href="/domaines/amo">Mission AMO Complète</a>.</p>

          <h2>2. Syndics, Conseils Syndicaux &amp; Monopropriétés / SCI</h2>
          <p>La rénovation globale d'un immeuble collectif ou d'une monopropriété marseillaise, aixoise ou salonais nécessite une méthodologie rigoureuse : diagnostic de l'enveloppe et des parties communes, scénarios pluriannuels compatibles avec les contraintes ABF, pédagogie en Assemblée Générale pour faciliter le vote des copropriétaires et contrôle indépendant de l'exécution des lots techniques.</p>

          <h2>3. Collectivités Territoriales, Élus &amp; Bailleurs Sociaux (Loi MOP)</h2>
          <p>AMO Patio Réno assiste les communes et acteurs publics du département 13 dès l'émergence du besoin : études préalables et faisabilité énergétique, rédaction du programme technique détaillé dans le cadre de la Loi MOP, conformité au Décret Tertiaire, analyse des offres et suivi opérationnel des marchés publics de réhabilitation thermique (écoles, mairies, bâtiments associatifs).</p>

          <h2>4. Artisans RGE, Entreprises Générales du BTP &amp; Organismes de Formation</h2>
          <p>Nous épaulons les PME du bâtiment dans la structuration documentaire de leurs chantiers RGE/CEE et la fluidification de la relation client MOA (<a href="/domaines/entreprises">Appui Entreprises BTP</a>), et animons des cursus d'enseignement supérieur et professionnel (<a href="/domaines/formation">Formations Rénovation Énergétique</a>).</p>

          <h2>Interventions rapides dans toutes les communes du 13</h2>
          <ul>
            ${Object.keys(CITY_SEO_DATA).map(slug => {
              const c = CITY_SEO_DATA[slug];
              return `<li><a href="/villes/${slug}">Diagnostic &amp; AMO à ${escapeHtml(c.cityName)} (${escapeHtml(c.postalCode)})</a></li>`;
            }).join('\n')}
          </ul>
          <p><a href="/#contact_section">Demander un premier échange téléphonique avec Marion BEAUPUY (07 84 42 91 98)</a></p>
        </main>
      `,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': `${baseUrl}/` },
              { '@type': 'ListItem', 'position': 2, 'name': 'Diagnostic & Orientateur Projet', 'item': `${baseUrl}/orientateur` }
            ]
          }
        ]
      }
    },
    {
      path: '/secteur-13',
      fileDir: path.join(distDir, 'secteur-13'),
      title: 'AMO & Audit Énergétique Bouches-du-Rhône (13) | Patio Réno',
      description: "Interventions AMO Patio Réno dans le 13 : Salon-de-Provence, Aix-en-Provence, Marseille, Miramas, Istres, Arles, Martigues, Aubagne et Vitrolles.",
      keywords: "AMO Bouches-du-Rhône, Audit énergétique 13, AMO Salon-de-Provence, AMO Aix-en-Provence, AMO Marseille, AMO Miramas, AMO Istres",
      ogType: 'website',
      bodyContent: `
        ${navHeaderHtml}
        <main>
          <nav aria-label="Fil d'Ariane"><a href="/">Accueil</a> &gt; <span>Secteur Bouches-du-Rhône (13)</span></nav>
          <h1>AMO &amp; Audit Énergétique RGE dans les Bouches-du-Rhône (13)</h1>
          <p>Depuis son siège de <strong>Salon-de-Provence (13300)</strong>, le cabinet indépendant <strong>AMO Patio Réno</strong> dirigé par Marion BEAUPUY (qualifiée <strong>OPQIBI RGE N°1911</strong>) intervient sur l'ensemble des bassins de vie des Bouches-du-Rhône : Pays Salonais, Pays d'Aix, Métropole Marseillaise, pourtour de l'Étang de Berre, Côte Bleue, Pays d'Arles, Alpilles, Camargue et Pays d'Aubagne.</p>
          
          <h2>Spécificités Climatiques et Architecturales du Département 13</h2>
          <p>Réussir une rénovation énergétique en Provence ne se résume jamais à appliquer une recette standardisée du nord de la France. Nos audits thermiques 3CL et missions AMO intègrent les réalités méditerranéennes : résistance aux épisodes caniculaires par le déphasage des matériaux biosourcés et la ventilation nocturne, étanchéité à l'air face au Mistral, protection anticorrosion sur le littoral et préservation de la perspirance des maçonneries anciennes en pierre et chaux en secteurs ABF.</p>

          <h2>Nos 9 Pôles Urbains d'Intervention Privilégiée</h2>
          <ul>
            ${Object.keys(CITY_SEO_DATA).map(slug => {
              const c = CITY_SEO_DATA[slug];
              return `<li>
                <h3><a href="/villes/${slug}">AMO &amp; Audit RGE à ${escapeHtml(c.cityName)} (${escapeHtml(c.postalCode)})</a></h3>
                <p>${escapeHtml(c.intro)}</p>
              </li>`;
            }).join('\n')}
          </ul>

          <h2>Nos Domaines d'Expertise Mobilisables sur Tout le 13</h2>
          <ul>
            ${DOMAINS_INTERVENTION.map(dom => {
              const slug = domainPathSlugMap[dom.id] || dom.id;
              return `<li><a href="/domaines/${slug}">${escapeHtml(dom.title)}</a> — ${escapeHtml(dom.tagline)}</li>`;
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
      title: 'Guides Techniques AMO & Rénovation RGE (13) | Patio Réno',
      description: "Découvrez nos 40 guides techniques sur l'audit 3CL, le bâti ancien provençal, MaPrimeRénov' et le suivi de chantier dans les Bouches-du-Rhône.",
      keywords: "blog AMO, guides rénovation énergétique, audit 3CL RGE, bâti ancien provençal, MaPrimeRénov 13",
      ogType: 'website',
      bodyContent: `
        ${navHeaderHtml}
        <main>
          <nav aria-label="Fil d'Ariane"><a href="/">Accueil</a> &gt; <span>Blog &amp; Guides Techniques RGE</span></nav>
          <h1>Guides Techniques AMO &amp; Rénovation Énergétique RGE (13)</h1>
          <p>Retrouvez l'ensemble de nos 40 publications techniques rédigées par <strong>Marion BEAUPUY (OPQIBI RGE 1911)</strong> et nos retours d'expérience terrain pour sécuriser vos audits thermiques, préserver le bâti ancien et maîtriser vos budgets travaux dans les Bouches-du-Rhône.</p>
          
          <h2>Tous les Articles et Guides Techniques par Commune et Spécialité</h2>
          <ul>
            ${BLOG_ARTICLES.map(art => `
              <li>
                <h3><a href="/articles/${art.slug}">${escapeHtml(art.title)}</a></h3>
                <p><em>${escapeHtml(art.domainTitle)} — ${escapeHtml(art.cityName)} (${escapeHtml(art.postalCode)}) | Par ${escapeHtml(art.author)}</em></p>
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
              { '@type': 'ListItem', 'position': 2, 'name': 'Guides Techniques RGE', 'item': `${baseUrl}/blog` }
            ]
          }
        ]
      }
    }
  ];

  // 3. City Landing Pages (/villes/:slug) — Fixed LocalSEO GeoCoordinates Schema!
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
        '@id': `${baseUrl}/#business`,
        'name': 'AMO Patio Réno — Marion BEAUPUY',
        'description': fitMeta(city.metaDescription),
        'url': `${baseUrl}/villes/${city.slug}`,
        'image': `${baseUrl}/logo.jpg`,
        'telephone': '+33784429198',
        'email': 'contact@amopatioreno.fr',
        'priceRange': '€€',
        'address': HQ_ADDRESS,
        'geo': HQ_GEO,
        'sameAs': SAME_AS_LINKS,
        'areaServed': {
          '@type': 'City',
          'name': city.cityName,
          'postalCode': city.postalCode,
          'geo': {
            '@type': 'GeoCoordinates',
            'latitude': city.geoCoordinates.latitude,
            'longitude': city.geoCoordinates.longitude
          }
        }
      }
    ];

    if (faqSchema) schemas.push(faqSchema);

    pages.push({
      path: `/villes/${slug}`,
      fileDir: path.join(distDir, 'villes', slug),
      title: fitTitle(city.title),
      description: fitMeta(city.metaDescription),
      keywords: `AMO ${city.cityName}, Audit Énergétique RGE ${city.cityName}, Rénovation thermique ${city.cityName}, MaPrimeRénov ${city.cityName}, ${city.postalCode}, Marion Beaupuy`,
      ogType: 'website',
      bodyContent: `
        ${navHeaderHtml}
        <main>
          <nav aria-label="Fil d'Ariane"><a href="/">Accueil</a> &gt; <a href="/secteur-13">Villes (13)</a> &gt; <span>${escapeHtml(city.cityName)}</span></nav>
          <h1>${escapeHtml(city.h1)}</h1>
          <p>${escapeHtml(city.intro)}</p>
          <blockquote>${escapeHtml(city.heroTagline)}</blockquote>
          
          <h2>Spécificités du parc immobilier et du climat à ${escapeHtml(city.cityName)} (${escapeHtml(city.postalCode)})</h2>
          <p>${escapeHtml(city.specificsText)}</p>
          <p>${escapeHtml(city.localHousingContext)}</p>

          <h2>Nos Prestations AMO &amp; Audit Énergétique RGE à ${escapeHtml(city.cityName)}</h2>
          <ul>
            ${city.recommendedServices.map(s => `
              <li>
                <strong>${escapeHtml(s.title)}</strong> : ${escapeHtml(s.description)}
              </li>
            `).join('\n')}
          </ul>

          <h2>Déroulement d'un Accompagnement AMO Patio Réno à ${escapeHtml(city.cityName)}</h2>
          <ol>
            <li><strong>Visite technique &amp; Relevé sur site à ${escapeHtml(city.cityName)} :</strong> inspection complète de l'enveloppe thermique, des menuiseries, de la ventilation, du système CVC et des éventuelles contraintes d'humidité ou d'urbanisme (PLU / ABF).</li>
            <li><strong>Modélisation 3CL &amp; Scénarios Chiffrés (OPQIBI 1911) :</strong> remise d'un rapport clair comparant les gains de classes DPE, le confort d'été, le budget travaux lot par lot et les subventions mobilisables (MaPrimeRénov' Rénovation d'ampleur, CEE, Éco-PTZ).</li>
            <li><strong>Consultation Indépendante &amp; Analyse des Devis Artisans RGE :</strong> vérification des qualifications RGE et assurances décennales, mise en concurrence objective et élimination des postes superflus ou surévalués.</li>
            <li><strong>Suivi d'Exécution &amp; Réception :</strong> visites de contrôle aux jalons clés (pose de l'isolant, étanchéité à l'air, réglages hydrauliques/aérauliques) jusqu'à la levée des réserves.</li>
          </ol>

          ${matchingArticles.length > 0 ? `
          <h2>Guides Techniques &amp; Retours d'Expérience à ${escapeHtml(city.cityName)}</h2>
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
              return `<li><a href="/villes/${otherSlug}">AMO &amp; Audit RGE à ${escapeHtml(oc.cityName)} (${escapeHtml(oc.postalCode)})</a></li>`;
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
    const extraHtml = domainDeepContent[dom.id] || '';

    pages.push({
      path: `/domaines/${slug}`,
      fileDir: path.join(distDir, 'domaines', slug),
      title: fitTitle(domainSeoTitles[dom.id] || `${dom.title} | Patio Réno`),
      description: fitMeta(`${dom.tagline} — ${dom.description}`),
      keywords: `${dom.title}, ${dom.shortTitle}, AMO, rénovation énergétique, 13, Bouches-du-Rhône, Marion BEAUPUY`,
      ogType: 'website',
      bodyContent: `
        ${navHeaderHtml}
        <main>
          <nav aria-label="Fil d'Ariane"><a href="/">Accueil</a> &gt; <span>${escapeHtml(dom.title)}</span></nav>
          <h1>${escapeHtml(dom.title)}</h1>
          <p><em>${escapeHtml(dom.tagline)}</em></p>
          <p>${escapeHtml(dom.description)}</p>
          
          <h2>Points clés d'intervention technique</h2>
          <ul>
            ${dom.bulletPoints.map(bp => `<li>${escapeHtml(bp)}</li>`).join('\n')}
          </ul>

          ${extraHtml}

          <h2>Communes d'Intervention dans les Bouches-du-Rhône (13)</h2>
          <ul>
            ${Object.keys(CITY_SEO_DATA).map(cSlug => {
              const c = CITY_SEO_DATA[cSlug];
              return `<li><a href="/villes/${cSlug}">${escapeHtml(dom.shortTitle || dom.title)} à ${escapeHtml(c.cityName)} (${escapeHtml(c.postalCode)})</a></li>`;
            }).join('\n')}
          </ul>

          <h2>Articles et Guides Techniques Liés</h2>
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
          },
          {
            '@type': 'Service',
            'name': dom.title,
            'description': dom.description,
            'provider': { '@id': `${baseUrl}/#business` },
            'areaServed': 'Bouches-du-Rhône (13)'
          }
        ]
      }
    });
  });

  // 5. Technical Articles (/articles/:slug) — FULL RICH CONTENT + METHODOLOGY INJECTION
  BLOG_ARTICLES.forEach(art => {
    const rawCitySlug = art.cityName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
    const hasDedicatedCity = Boolean(CITY_SEO_DATA[rawCitySlug]);
    const cityLinkHref = hasDedicatedCity ? `/villes/${rawCitySlug}` : '/secteur-13';
    const domainSlug = domainPathSlugMap[art.domainId] || art.domainId;
    const related = BLOG_ARTICLES.filter(a => a.id !== art.id && (a.domainId === art.domainId || a.cityName === art.cityName)).slice(0, 4);

    const cleanArticleBody = (art.contentHtml || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

    pages.push({
      path: `/articles/${art.slug}`,
      fileDir: path.join(distDir, 'articles', art.slug),
      title: fitTitle(`${art.title} | Patio Réno`),
      description: fitMeta(art.excerpt),
      keywords: `${art.domainTitle}, AMO, ${art.cityName}, ${art.postalCode}, Marion BEAUPUY, Audit Énergétique RGE, Bouches-du-Rhône, rénovation thermique`,
      ogType: 'article',
      bodyContent: `
        ${navHeaderHtml}
        <main>
          <article>
            <nav aria-label="Fil d'Ariane">
              <a href="/">Accueil</a> &gt; 
              <a href="/blog">Guides Techniques</a> &gt; 
              <a href="/domaines/${domainSlug}">${escapeHtml(art.domainTitle)}</a> &gt; 
              <span>${escapeHtml(art.title)}</span>
            </nav>
            <h1>${escapeHtml(art.title)}</h1>
            <div class="article-meta">
              <p>Par <strong>${escapeHtml(art.author || 'Marion BEAUPUY')}</strong> — Directrice Technique qualifiée OPQIBI RGE N°1911</p>
              <p>Publié le <time datetime="${escapeHtml(art.publishDate)}">${escapeHtml(art.publishDate)}</time> | Localisation : <strong>${escapeHtml(art.cityName)} (${escapeHtml(art.postalCode)})</strong> | Lecture : ${art.readTimeMinutes} min</p>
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

            <section class="article-methodology">
              <h2>Points de vigilance AMO &amp; Réglementation RGE à ${escapeHtml(art.cityName)} (${escapeHtml(art.postalCode)})</h2>
              <p>Sur le secteur de <strong>${escapeHtml(art.cityName)}</strong> et plus largement dans les Bouches-du-Rhône, la réussite d'une opération relevant du domaine <em>${escapeHtml(art.domainTitle)}</em> repose sur trois vérifications systématiques opérées par notre cabinet d'Assistance à Maîtrise d'Ouvrage :</p>
              <ul>
                <li><strong>Diagnostic objectif avant engagement :</strong> cohérence thermique 3CL, prise en compte du confort d'été provençal, de la ventilation et de la perspirance des parois existantes.</li>
                <li><strong>Sécurisation contractuelle et RGE des devis :</strong> contrôle de validité des certificats RGE par lot à la date de signature, conformité des résistances thermiques minimales exigées par l'ANAH/CEE et cadrage précis des interfaces entre corps d'état.</li>
                <li><strong>Traçabilité jusqu'à la réception :</strong> suivi indépendant en cours de chantier, vérification des fiches techniques produits réellement posés et constitution du dossier de fin de travaux pour le déblocage des subventions.</li>
              </ul>
            </section>

            <section class="article-author-box">
              <h2>À propos de l'auteure : Marion BEAUPUY</h2>
              <p>Marion BEAUPUY est fondatrice et Directrice Technique du cabinet indépendant <strong>AMO Patio Réno</strong> basé à Salon-de-Provence (13300). Titulaire de la qualification <strong>OPQIBI RGE N°1911</strong> (Audit Énergétique) et référente pédagogique CCI EcoCampus, elle accompagne particuliers, copropriétés, collectivités et entreprises du BTP dans tout le département des Bouches-du-Rhône (13).</p>
              <p>Contact direct : <a href="tel:+33784429198">07 84 42 91 98</a> | <a href="mailto:contact@amopatioreno.fr">contact@amopatioreno.fr</a></p>
            </section>

            <section class="article-cta">
              <h2>Vous préparez un projet d'audit ou de rénovation à ${escapeHtml(art.cityName)} ?</h2>
              <p>Bénéficiez d'un conseil 100 % indépendant pour cadrer votre budget, comparer les devis d'artisans RGE et mobiliser sereinement vos aides financières (MaPrimeRénov', CEE, Éco-PTZ).</p>
              <p>
                <a href="${cityLinkHref}">Voir nos interventions autour de ${escapeHtml(art.cityName)}</a> | 
                <a href="/domaines/${domainSlug}">Découvrir le pôle ${escapeHtml(art.domainTitle)}</a> | 
                <a href="/orientateur">Faire un diagnostic en ligne</a>
              </p>
            </section>

            ${related.length > 0 ? `
            <section class="related-articles">
              <h2>Guides complémentaires recommandés dans le 13</h2>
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
              { '@type': 'ListItem', 'position': 2, 'name': 'Guides Techniques', 'item': `${baseUrl}/blog` },
              { '@type': 'ListItem', 'position': 3, 'name': art.domainTitle, 'item': `${baseUrl}/domaines/${domainSlug}` },
              { '@type': 'ListItem', 'position': 4, 'name': art.title, 'item': `${baseUrl}/articles/${art.slug}` }
            ]
          },
          {
            '@type': 'BlogPosting',
            'headline': art.title,
            'description': fitMeta(art.excerpt),
            'articleBody': cleanArticleBody,
            'author': {
              '@type': 'Person',
              '@id': `${baseUrl}/#marion-beaupuy`,
              'name': art.author || 'Marion BEAUPUY',
              'jobTitle': 'Directrice Technique AMO & Auditrice RGE OPQIBI 1911',
              'sameAs': ['https://www.linkedin.com/in/marion-beaupuy20181986/'],
              'worksFor': {
                '@type': 'Organization',
                '@id': `${baseUrl}/#business`,
                'name': 'AMO Patio Réno'
              }
            },
            'publisher': {
              '@type': 'Organization',
              '@id': `${baseUrl}/#business`,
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
      priority: page.path === '/' ? '1.0' : page.path.startsWith('/villes/') ? '0.9' : page.path.startsWith('/domaines/') ? '0.85' : '0.8'
    });

    let html = baseTemplate;

    html = html.replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`);
    html = html.replace(/<meta name="title" content=".*?" \/>/s, `<meta name="title" content="${safeTitle}" />`);
    html = html.replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${safeDescription}" />`);
    html = html.replace(/<meta name="keywords" content=".*?" \/>/s, `<meta name="keywords" content="${safeKeywords}" />`);
    html = html.replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${canonicalUrl}" />`);

    html = html.replace(/<meta property="og:type" content=".*?" \/>/s, `<meta property="og:type" content="${page.ogType}" />`);
    html = html.replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${canonicalUrl}" />`);
    html = html.replace(/<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${safeTitle}" />`);
    html = html.replace(/<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${safeDescription}" />`);

    html = html.replace(/<meta property="twitter:url" content=".*?" \/>/s, `<meta property="twitter:url" content="${canonicalUrl}" />`);
    html = html.replace(/<meta property="twitter:title" content=".*?" \/>/s, `<meta property="twitter:title" content="${safeTitle}" />`);
    html = html.replace(/<meta property="twitter:description" content=".*?" \/>/s, `<meta property="twitter:description" content="${safeDescription}" />`);

    if (page.bodyContent) {
      html = html.replace('<div id="root"></div>', `<div id="root">${page.bodyContent}</div>`);
    }

    if (page.jsonLd) {
      const jsonLdString = `<script type="application/ld+json">\n${JSON.stringify(page.jsonLd, null, 2)}\n</script>`;
      html = html.replace(/<script type="application\/ld\+json">.*?<\/script>/s, jsonLdString);
    }

    if (!fs.existsSync(page.fileDir)) {
      fs.mkdirSync(page.fileDir, { recursive: true });
    }

    const outputFile = page.path === '/' 
      ? path.join(distDir, 'index.html') 
      : path.join(page.fileDir, 'index.html');

    fs.writeFileSync(outputFile, html, 'utf-8');
    generatedCount++;
  }

  console.log(`✅ Pre-rendered ${generatedCount} static HTML pages in dist/ with FULL RICH TEXT, <=60c TITLES & FIXED SCHEMA!`);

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
