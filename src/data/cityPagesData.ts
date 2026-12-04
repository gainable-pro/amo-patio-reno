export interface CitySeoDetails {
  slug: string;
  cityName: string;
  postalCode: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  heroTagline: string;
  specificsText: string;
  localHousingContext: string;
  recommendedServices: {
    title: string;
    description: string;
    icon: string;
  }[];
  faq: {
    question: string;
    answer: string;
  }[];
  geoCoordinates: {
    latitude: number;
    longitude: number;
  };
}

export const CITY_SEO_DATA: Record<string, CitySeoDetails> = {
  'miramas': {
    slug: 'miramas',
    cityName: 'Miramas',
    postalCode: '13140',
    title: 'AMO Rénovation & Audit RGE à Miramas (13140) | Patio Réno',
    metaDescription: 'Cabinet AMO indépendant et Audit Énergétique RGE OPQIBI 1911 à Miramas (13140). Suivi de chantier, rénovation globale et aides MaPrimeRénov\' par Marion BEAUPUY.',
    h1: 'AMO Rénovation Énergétique & Audit RGE à Miramas (13140)',
    intro: 'Propriétaires occupants, bailleurs, copropriétés et collectivités à Miramas : sécurisez vos travaux de rénovation énergétique avec Marion BEAUPUY, Directrice Technique qualifiée RGE OPQIBI 1911, et mobilisez sereinement les subventions MaPrimeRénov\' Parcours Accompagné.',
    heroTagline: 'Votre expert AMO indépendant de proximité pour valoriser votre patrimoine à Miramas',
    specificsText: 'Miramas présente un parc immobilier diversifié réunissant les pavillons individuels des quartiers de la Maille et des Molières, les villas provençales périphériques, les maisons de ville autour de l\'avenue Charles de Gaulle et le bâti ancien remarquable de Miramas-le-Vieux. La rénovation thermique y exige une approche globale combinant isolation performante de l\'enveloppe, traitement des ponts thermiques de dalles et gestion fine de la ventilation hygro-réglable.',
    localHousingContext: 'Située au carrefour de la Plaine de la Crau et du pourtour de l\'Étang de Berre, Miramas connaît un ensoleillement estival intense couplé à de fortes rafales de Mistral en hiver. L\'audit énergétique 3CL réalisé par AMO Patio Réno permet d\'arbitrer objectivement entre isolation thermique par l\'extérieur (ITE), matériaux biosourcés à fort déphasage thermique (fibre de bois, ouate de cellulose), pompe à chaleur air/eau ou gainable et protections solaires passives.',
    recommendedServices: [
      {
        title: 'Audit Énergétique RGE (3CL / OPQIBI 1911)',
        description: 'Bilan thermique réglementaire obligatoire pour la vente des maisons classées F ou G et étape clé pour débloquer MaPrimeRénov\' Rénovation d\'ampleur à Miramas, avec au moins deux scénarios chiffrés.',
        icon: 'FileCheck'
      },
      {
        title: 'Assistance à Maîtrise d\'Ouvrage (AMO Indépendante)',
        description: 'Cadrage du programme de travaux, consultation et analyse comparative des devis d\'artisans RGE du 13, contrôle budgétaire, réunions de suivi de chantier et assistance jusqu\'à la réception.',
        icon: 'ShieldCheck'
      },
      {
        title: 'Rénovation Bâti Ancien & Confort d\'Été Méditerranéen',
        description: 'Solutions perspirantes respectueuses des maçonneries en pierre (enduits chaux, isolants capillaires) et optimisation de l\'inertie thermique contre les canicules estivales.',
        icon: 'Sun'
      }
    ],
    faq: [
      {
        question: 'Pourquoi faire appel à un AMO indépendant à Miramas plutôt qu\'à un courtier travaux ?',
        answer: 'Contrairement à un courtier ou à une entreprise générale, l\'Assistant à Maîtrise d\'Ouvrage (AMO) ne perçoit aucune commission des artisans. AMO Patio Réno défend exclusivement vos intérêts techniques et financiers : juste prix des devis, pertinence des isolants et conformité aux exigences RGE.'
      },
      {
        question: 'Un audit énergétique RGE est-il obligatoire pour vendre ou rénover une maison à Miramas ?',
        answer: 'Oui : l\'audit énergétique réglementaire est obligatoire lors de la mise en vente de toute maison individuelle ou monopropriété classée E, F ou G au DPE. Il est également indispensable pour accéder aux subventions majorées du parcours MaPrimeRénov\' Rénovation d\'ampleur (gain d\'au moins 2 classes DPE).'
      },
      {
        question: 'Quel est le délai d\'intervention d\'AMO Patio Réno sur Miramas (13140) ?',
        answer: 'Implanté juste à côté à Salon-de-Provence (13300), le cabinet intervient sous 48h à 72h à Miramas pour le relevé technique sur site, l\'analyse de vos devis ou une visite conseil avant achat immobilier.'
      }
    ],
    geoCoordinates: {
      latitude: 43.5817,
      longitude: 5.0022
    }
  },
  'istres': {
    slug: 'istres',
    cityName: 'Istres',
    postalCode: '13800',
    title: 'AMO Rénovation & Audit RGE à Istres (13800) | Patio Réno',
    metaDescription: 'Conseil AMO indépendant et Audit Énergétique RGE OPQIBI 1911 à Istres (13800). Rénovation globale, suivi de travaux et aides MaPrimeRénov\' par Marion BEAUPUY.',
    h1: 'AMO Rénovation Énergétique & Audit RGE à Istres (13800)',
    intro: 'À Istres et Entressen, confiez le cadrage et le pilotage de votre rénovation énergétique à un cabinet d\'Assistance à Maîtrise d\'Ouvrage (AMO) indépendant qualifié OPQIBI 1911 : diagnostic 3CL précis, sécurisation des devis BTP et optimisation des aides financières.',
    heroTagline: 'Ingénierie du bâtiment et accompagnement MOA sur-mesure à Istres et Entressen',
    specificsText: 'La commune d\'Istres rassemble un parc bâti très contrasté : maisons de village du centre ancien autour du Castellan, pavillons des années 1970-1990 à Rassuen, Trigance ou au Prépaou, résidences en copropriété et mas agricoles vers Entressen. Beaucoup de ces logements souffrent de combles sous-isolés, de menuiseries vieillissantes et de systèmes de chauffage électrique ou fioul devenus très coûteux.',
    localHousingContext: 'Exposée à la fois au Mistral soutenu dans couloir rhodanien et aux fortes chaleurs estivales près des étangs de l\'Olivier et de Berre, Istres requiert un traitement soigné de l\'étanchéité à l\'air, un déphasage thermique élevé en toiture et un dimensionnement rigoureux des équipements CVC et de la ventilation mécanique contrôlée (VMC hygroréglable ou double flux).',
    recommendedServices: [
      {
        title: 'Audit Énergétique Réglementaire & Rénovation d\'Ampleur',
        description: 'Modélisation thermique 3CL complète de votre maison ou immeuble à Istres, scénarios de saut de classes DPE (vers C, B ou A), estimation du reste à charge et planification par bouquets cohérents.',
        icon: 'Zap'
      },
      {
        title: 'Pilotage de Chantier & Sécurisation des Devis BTP',
        description: 'Rédaction du cahier des charges, vérification des assurances décennales et certificats RGE des entreprises, analyse ligne à ligne des devis et comptes rendus de visite de chantier.',
        icon: 'HardHat'
      },
      {
        title: 'AMO Copropriétés, Bailleurs & Collectivités (Loi MOP)',
        description: 'Diagnostic global à l\'échelle de résidences collectives istréennes, présentation pédagogique en Assemblée Générale, plan pluriannuel de travaux (PPT) et programmation budgétaire.',
        icon: 'Building2'
      }
    ],
    faq: [
      {
        question: 'Comment débloquer MaPrimeRénov\' Rénovation d\'ampleur à Istres (13800) ?',
        answer: 'Le parcours accompagné finance jusqu\'à 80 % du montant HT des travaux pour les ménages éligibles dès lors que le bouquet permet un gain minimum de 2 lettres au DPE (validé par un audit énergétique RGE préalable comme celui réalisé par AMO Patio Réno).'
      },
      {
        question: 'Intervenez-vous aussi à Entressen et pour les copropriétés istréennes ?',
        answer: 'Oui, AMO Patio Réno intervient sur l\'ensemble de la commune d\'Istres, y compris Entressen et Rassuen, aussi bien pour les maisons individuelles que pour les syndics de copropriété, les SCI et les bâtiments tertiaires ou communaux.'
      },
      {
        question: 'Pouvez-vous vérifier les devis d\'artisans déjà reçus avant signature à Istres ?',
        answer: 'Tout à fait. Nous contrôlons la cohérence technique des résistances thermiques (R), les puissances dimensionnées, les mentions RGE obligatoires pour vos primes CEE/ANAH et écartons tout surcoût injustifié avant engagement.'
      }
    ],
    geoCoordinates: {
      latitude: 43.5133,
      longitude: 4.9883
    }
  },
  'salon-de-provence': {
    slug: 'salon-de-provence',
    cityName: 'Salon-de-Provence',
    postalCode: '13300',
    title: 'AMO & Audit Énergétique RGE Salon-de-Provence | Patio Réno',
    metaDescription: 'Siège d\'AMO Patio Réno à Salon-de-Provence (13300). Audit énergétique RGE OPQIBI 1911, bâti ancien provençal et suivi de chantier par Marion BEAUPUY.',
    h1: 'AMO & Audit Énergétique RGE à Salon-de-Provence (13300)',
    intro: 'Implanté au 320 Chemin de Mireille à Salon-de-Provence, le cabinet AMO Patio Réno dirigé par Marion BEAUPUY (qualifiée OPQIBI RGE 1911) est votre tiers de confiance local pour réussir votre audit énergétique, restaurer le bâti ancien salonais et piloter vos travaux en toute indépendance.',
    heroTagline: 'Le cabinet AMO indépendant implanté au cœur de Salon-de-Provence et du Pays Salonais',
    specificsText: 'Salon-de-Provence réunit un centre historique remarquable autour du Château de l\'Empéri et des cours (immeubles en pierre calcaire tendre, planchers bois sur poutres, façades enduites à la chaux), des maisons de maître des années 1920-1950 et des quartiers pavillonnaires (Beldon, Les Canourgues, Viougues, Les Roquilles). Dans le bâti ancien salonais, plaquer un isolant synthétique étanche provoque condensation et salpêtre : le diagnostic hygrothermique préalable est décisif.',
    localHousingContext: 'Au cœur du Pays Salonais (Pélissanne, Grans, Lançon-Provence, Eyguières, Mallemort), le climat conjugue Mistral hivernal vigoureux et fortes vagues de chaleur estivales. Nous concevons des bouquets de rénovation conciliant perspirance des murs (chaux-chanvre, fibre de bois, liège), isolation biosourcée des toitures, menuiseries conformes au PLU/ABF et systèmes thermiques sobres éligibles à MaPrimeRénov\', à l\'Éco-PTZ et aux CEE.',
    recommendedServices: [
      {
        title: 'Audit Énergétique RGE OPQIBI 1911 (Vente & Travaux)',
        description: 'Réalisation sur site à Salon-de-Provence de votre audit thermique réglementaire 3CL avec relevé complet du bâti, scénarios de performance gradués, estimation des économies d\'énergie et plan de financement.',
        icon: 'Landmark'
      },
      {
        title: 'Assistance à Maîtrise d\'Ouvrage (AMO) de A à Z',
        description: 'Définition des priorités techniques, consultation d\'entreprises RGE locales vérifiées, comparatif neutre des devis, suivi hebdomadaire de l\'exécution et contrôle des PV de réception.',
        icon: 'ShieldCheck'
      },
      {
        title: 'Expertise Bâti Ancien Provençal & Visite Avant Achat',
        description: 'Diagnostic technique avant acquisition d\'une maison ou d\'un mas à Salon-de-Provence : évaluation de l\'enveloppe, humidité capillaire, faisabilité DPE et chiffrage réaliste des travaux à prévoir.',
        icon: 'FileCheck'
      }
    ],
    faq: [
      {
        question: 'Où se situe exactement le cabinet AMO Patio Réno à Salon-de-Provence ?',
        answer: 'Notre siège social est situé au 320 Chemin de Mireille, 13300 Salon-de-Provence. Cette ancrage local nous permet d\'intervenir rapidement sur Salon-de-Provence et toutes les communes du Pays Salonais sans frais d\'approche éloignés.'
      },
      {
        question: 'Comment rénover un immeuble ou une maison en pierre du centre de Salon sans créer d\'humidité ?',
        answer: 'En respectant la migration de la vapeur d\'eau : suppression des enduits ciment bloquants, mise en œuvre de correcteurs thermiques chaux-chanvre ou fibre de bois capillaire, traitement des pieds de murs et ventilation hygroréglable calibrée.'
      },
      {
        question: 'Quelles aides financières mobiliser en 2026 pour une rénovation globale à Salon-de-Provence ?',
        answer: 'Selon vos revenus et le gain énergétique visé (minimum 2 classes DPE), vous pouvez cumuler MaPrimeRénov\' Rénovation d\'ampleur, l\'Éco-PTZ jusqu\'à 50 000 €, la TVA réduite à 5,5 % et les aides locales départementales/métropolitaines.'
      }
    ],
    geoCoordinates: {
      latitude: 43.6403,
      longitude: 5.0975
    }
  },
  'aix-en-provence': {
    slug: 'aix-en-provence',
    cityName: 'Aix-en-Provence',
    postalCode: '13100',
    title: 'AMO & Audit Énergétique RGE Aix-en-Provence | Patio Réno',
    metaDescription: 'Cabinet AMO indépendant et Audit Énergétique RGE OPQIBI 1911 à Aix-en-Provence (13100). Secteur sauvegardé ABF, copropriétés, bastides et MaPrimeRénov\'.',
    h1: 'AMO Rénovation Énergétique & Audit RGE à Aix-en-Provence (13100)',
    intro: 'À Aix-en-Provence et dans tout le Pays d\'Aix, AMO Patio Réno accompagne de façon strictement indépendante les propriétaires de bastides, copropriétés du centre historique et maîtres d\'ouvrage exigeants pour concilier cachet architectural, valorisation patrimoniale ("valeur verte") et haute performance thermique.',
    heroTagline: 'Conseil neutre, audit RGE OPQIBI 1911 et maîtrise d\'ouvrage en Pays d\'Aix',
    specificsText: 'L\'immobilier aixois présente des contraintes techniques et patrimoniales uniques : hôtels particuliers et appartements bourgeois du quartier Mazarin ou autour du Cours Mirabeau soumis à l\'avis de l\'Architecte des Bâtiments de France (ABF), résidences des années 1960-1980 (Encagnane, Jas de Bouffan, Pont de l\'Arc) et villas ou bastides à Puyricard, Luynes, Les Milles ou Le Tholonet. Lorsque l\'isolation par l\'extérieur est interdite en secteur protégé, l\'isolation thermique intérieure perspirante et les menuiseries bois sur-mesure deviennent stratégiques.',
    localHousingContext: 'Le bassin aixois connaît de fortes amplitudes thermiques entre des nuits hivernales froides (gelées fréquentes en fond de vallée de l\'Arc) et des étés caniculaires dépassant régulièrement 36 °C. Nos audits RGE intègrent systématiquement la performance hivernale ET le confort d\'été passif afin d\'éradiquer les passoires thermiques (DPE F et G interdits à la location) tout en préservant les modénatures, tomettes et gypseries anciennes.',
    recommendedServices: [
      {
        title: 'Audit Énergétique RGE OPQIBI 1911 (Maisons, Bastides & Monopropriétés)',
        description: 'Audit thermique réglementaire pour vente F/G ou rénovation d\'ampleur en Pays d\'Aix, tenant compte des servitudes patrimoniales ABF et du retour sur investissement locatif ou patrimonial.',
        icon: 'Building2'
      },
      {
        title: 'AMO Rénovation en Secteur Sauvegardé & Copropriétés Aixoises',
        description: 'Assistance au conseil syndical et aux propriétaires : faisabilité technique, consultation d\'entreprises qualifiées patrimoine/RGE, analyse critique des devis et suivi rigoureux des travaux.',
        icon: 'Landmark'
      },
      {
        title: 'Ingénierie Financière & Sortie de Passoire Thermique (DPE F/G)',
        description: 'Sécurisation du saut de 2 à 3 classes DPE pour les bailleurs et acquéreurs aixois, montage des dossiers MaPrimeRénov\', déficit foncier doublé et Éco-PTZ.',
        icon: 'ShieldCheck'
      }
    ],
    faq: [
      {
        question: 'Comment améliorer le DPE d\'un bien en secteur ABF à Aix-en-Provence sans ITE ?',
        answer: 'En combinant une isolation intérieure capillaire faible épaisseur à haute résistance thermique, le remplacement des menuiseries dans le respect du profil historique exigé par l\'ABF, l\'isolation des planchers/combles et une gestion performante de l\'eau chaude et de la ventilation.'
      },
      {
        question: 'Accompagnez-vous les investisseurs et bailleurs aixois confrontés à l\'interdiction de louer les DPE G et F ?',
        answer: 'Oui : nous calculons précisément le bouquet minimal et optimal permettant d\'atteindre la classe D ou C de manière certifiée, tout en optimisant les aides et l\'imputation fiscale des travaux.'
      },
      {
        question: 'Dans quelles communes autour d\'Aix-en-Provence intervenez-vous ?',
        answer: 'Nous intervenons sur Aix-en-Provence (13090, 13100, Puyricard, Les Milles, Luynes) ainsi que Venelles, Éguilles, Bouc-Bel-Air, Gardanne, Meyreuil, Lambesc et Saint-Cannat.'
      }
    ],
    geoCoordinates: {
      latitude: 43.5297,
      longitude: 5.4474
    }
  },
  'marseille': {
    slug: 'marseille',
    cityName: 'Marseille',
    postalCode: '13000',
    title: 'AMO Rénovation & Audit RGE à Marseille (13000) | Patio Réno',
    metaDescription: 'AMO indépendant et Audit Énergétique RGE OPQIBI 1911 à Marseille (1er au 16e). Immeubles marseillais, copropriétés, maisons et aides MaPrimeRénov\'.',
    h1: 'AMO Rénovation Énergétique & Audit RGE à Marseille (13001–13016)',
    intro: 'Dans les 16 arrondissements de Marseille, AMO Patio Réno accompagne propriétaires, syndics de copropriété, SCI et acteurs tertiaires pour transformer durablement la performance thermique de leur patrimoine, sécuriser les chantiers urbains complexes et mobiliser les financements publics.',
    heroTagline: 'Maîtrise d\'ouvrage indépendante et audit thermique RGE dans tout Marseille',
    specificsText: 'La typologie architecturale marseillaise demande une vraie connaissance du terrain : immeubles "trois-fenêtres" marseillais en moellons calcaires et briques plâtrières (6e, 7e, Camas, Cinq-Avenues, Endoume), maisons de ville et cabanons rénovés du littoral (8e, 9e, Malmousque, Mazargues), villas des collines (11e, 12e, 13e : Saint-Barnabé, Château-Gombert, Allauch) et grandes copropriétés des années 1955-1985.',
    localHousingContext: 'En tissu urbain dense soumis à l\'effet d\'îlot de chaleur méditerranéen, à l\'air salin côtier et au Mistral, une rénovation réussie à Marseille doit traiter en priorité la surchauffe des derniers étages (isolation biosourcée sous toiture, protections solaires brise-soleil), l\'acoustique des vitrages sur axes passants et la corrosion marine des unités extérieures de pompes à chaleur.',
    recommendedServices: [
      {
        title: 'AMO Immeubles Marseillais, Monopropriétés & Copropriétés',
        description: 'Cadrage complet des réhabilitations globales (toiture, ravalement isolant ITE sur cour, parties communes, VMC collective), aide à la décision en AG et contrôle indépendant des entreprises.',
        icon: 'Building2'
      },
      {
        title: 'Audit Énergétique RGE OPQIBI 1911 (Villas & Maisons de Ville)',
        description: 'Audit réglementaire vente F/G et étude thermique avant travaux dans tous les arrondissements marseillais avec chiffrage détaillé et simulation MaPrimeRénov\'.',
        icon: 'Zap'
      },
      {
        title: 'Sécurisation Budgétaire & Suivi de Chantier Urbain',
        description: 'Vérification des devis BTP, gestion des contraintes d\'accès et de mitoyenneté en ville, contrôle qualité d\'exécution des isolants et assistance aux opérations de réception.',
        icon: 'ShieldCheck'
      }
    ],
    faq: [
      {
        question: 'Réalisez-vous des audits énergétiques pour les immeubles "trois-fenêtres" en monopropriété à Marseille ?',
        answer: 'Oui, c\'est l\'une de nos spécialités : les immeubles marseillais entiers détenus en monopropriété ou en SCI sont soumis à l\'audit réglementaire en cas de vente s\'ils sont classés F ou G, et offrent un fort potentiel de revalorisation locative après rénovation globale.'
      },
      {
        question: 'Comment éviter la surchauffe d\'été sous les toitures marseillaises lors d\'une rénovation ?',
        answer: 'En privilégiant des isolants à forte densité et fort temps de déphasage (>10 heures, comme la laine de bois haute densité ou la ouate insufflée), associés à une lame d\'air ventilée sous tuiles canal et des occultations extérieures.'
      },
      {
        question: 'Quels arrondissements de Marseille couvrez-vous ?',
        answer: 'Nous intervenons dans l\'intégralité des 16 arrondissements de Marseille (13001 à 13016) ainsi que sur Plan-de-Cuques, Allauch, Septèmes-les-Vallons et La Penne-sur-Huveaune.'
      }
    ],
    geoCoordinates: {
      latitude: 43.2965,
      longitude: 5.3698
    }
  },
  'arles': {
    slug: 'arles',
    cityName: 'Arles',
    postalCode: '13200',
    title: 'AMO Rénovation & Audit RGE à Arles (13200) | Patio Réno',
    metaDescription: 'Audit énergétique RGE OPQIBI 1911 et AMO indépendant à Arles (13200), Camargue et Alpilles. Bâti ancien en pierre, humidité, confort d\'été et aides.',
    h1: 'AMO & Audit Énergétique RGE à Arles, Camargue & Alpilles (13200)',
    intro: 'En Pays d\'Arles, de la Roquette à Trinquetaille jusqu\'aux mas de Camargue, de Crau et des Alpilles, AMO Patio Réno apporte une ingénierie indépendante dédiée à la rénovation énergétique durable et à la préservation du bâti patrimonial.',
    heroTagline: 'Préserver l\'authenticité arlésienne et camarguaise tout en divisant vos consommations',
    specificsText: 'Le territoire arlésien concentre un patrimoine exceptionnel protégé au titre de l\'UNESCO et des Sites Patrimoniaux Remarquables (SPR) : maisons de ville étroites sur plusieurs niveaux en pierre de Fontvieille, mas agricoles en pisé ou moellons calcaires (Raphèle-lès-Arles, Moulès, Salin-de-Giraud) et pavillons périurbains à Fourques ou Pont-de-Crau. La présence d\'une nappe phréatique haute engendre fréquemment des remontées capillaires qu\'il est impératif de diagnostiquer avant toute isolation.',
    localHousingContext: 'Entre humidité des sols camarguais, puissance du Mistral rhodanien et rayonnement solaire intense d\'été, nous prescrivons des complexes perspirants éprouvés (dalles à la chaux pouzzolanique, enduits chaux-chanvre, liège expansé imputrescible en soubassement, menuiseries bois/alu performantes) et des systèmes de chauffage biomasse ou thermodynamiques adaptés aux grands volumes.',
    recommendedServices: [
      {
        title: 'Diagnostic Hygrothermique & Rénovation du Bâti Ancien',
        description: 'Analyse des pathologies d\'humidité et de salpêtre, choix de matériaux biosourcés capillaires et respect strict des prescriptions ABF / secteur sauvegardé d\'Arles.',
        icon: 'Landmark'
      },
      {
        title: 'Audit Énergétique RGE OPQIBI 1911 (Mas, Maisons & Immeubles)',
        description: 'Audit thermique complet 3CL pour vente réglementaire ou rénovation globale éligible MaPrimeRénov\' sur toute la commune d\'Arles et les Alpilles.',
        icon: 'FileCheck'
      },
      {
        title: 'AMO Pilotage de Chantier & Formation Technique',
        description: 'Consultation d\'artisans maîtrisant les savoir-faire traditionnels et RGE, vérification des devis, suivi des travaux et appui aux maîtres d\'ouvrage publics et privés.',
        icon: 'ShieldCheck'
      }
    ],
    faq: [
      {
        question: 'Comment isoler une maison ancienne à Arles sujette aux remontées capillaires ?',
        answer: 'Il ne faut jamais bloquer le mur avec du polystyrène ou un doublage étanche : on draine ou ventile le pied de mur, on retire les enduits ciment et on applique un isolant capillaire (chaux-chanvre, liège ou fibre de bois sur frein-vapeur hygrovariable).'
      },
      {
        question: 'Intervenez-vous dans les villages des Alpilles et du Pays d\'Arles ?',
        answer: 'Oui, nous nous déplaçons sur tout le Pays d\'Arles : Saint-Martin-de-Crau, Fontvieille, Maussane-les-Alpilles, Saint-Rémy-de-Provence, Tarascon, Beaucaire et Châteaurenard.'
      },
      {
        question: 'L\'audit énergétique RGE permet-il d\'obtenir des subventions pour un mas ancien ?',
        answer: 'Oui, dès lors qu\'il s\'agit d\'une résidence principale (ou locative engagée) achevée depuis plus de 15 ans et que le programme supervisé atteint au moins 2 sauts de classes énergétiques au DPE.'
      }
    ],
    geoCoordinates: {
      latitude: 43.6767,
      longitude: 4.6278
    }
  },
  'martigues': {
    slug: 'martigues',
    cityName: 'Martigues',
    postalCode: '13500',
    title: 'AMO Rénovation & Audit RGE à Martigues (13500) | Patio Réno',
    metaDescription: 'Cabinet AMO et Audit Énergétique RGE OPQIBI 1911 à Martigues (13500) et Côte Bleue. Rénovation thermique, suivi de chantier et MaPrimeRénov\' par Marion BEAUPUY.',
    h1: 'AMO & Audit Énergétique RGE à Martigues & Côte Bleue (13500)',
    intro: 'À Martigues (Jonquières, L\'Île, Ferrières, Lavéra, Carro, La Couronne) et sur la Côte Bleue, AMO Patio Réno sécurise vos projets d\'audit énergétique RGE et de maîtrise d\'ouvrage pour des rénovations durables, confortables été comme hiver et financées au meilleur taux.',
    heroTagline: 'Expertise thermique RGE et accompagnement de chantier indépendant à Martigues',
    specificsText: 'Le parc immobilier martégal associe les maisons historiques bordant les canaux de L\'Île et de Ferrières, les villas côtières de Carro et Sainte-Croix soumises aux embruns marins, les lotissements pavillonnaires de Canto-Perdrix ou Boudème et de nombreux ensembles collectifs et équipements communaux. L\'air salin et l\'humidité maritime imposent une sélection rigoureuse des menuiseries, fixations d\'ITE et groupes thermodynamiques traités anticorrosion.',
    localHousingContext: 'Grâce à notre méthodologie AMO indépendante, chaque maître d\'ouvrage martégal dispose d\'une feuille de route claire : hiérarchisation des postes les plus rentables (toiture, façade, ventilation, chauffage/rafraîchissement), comparaison impartiale des devis d\'entreprises RGE locales et sécurisation des primes CEE et MaPrimeRénov\'.',
    recommendedServices: [
      {
        title: 'Audit RGE OPQIBI 1911 & Stratégie Énergétique Côtière',
        description: 'Diagnostic thermique 3CL sur site à Martigues et sur la Côte Bleue, scénarios chiffrés de sortie de passoire énergétique et préconisations adaptées au climat marin.',
        icon: 'Zap'
      },
      {
        title: 'Assistance à Maîtrise d\'Ouvrage Particuliers & Collectivités',
        description: 'Cadrage budgétaire, consultation des artisans, contrôle des situations de travaux, gestion des aléas et compte rendu de visite de chantier jusqu\'à la réception.',
        icon: 'ShieldCheck'
      },
      {
        title: 'Optimisation des Subventions Publiques & CEE',
        description: 'Vérification d\'éligibilité de chaque équipement (résistances R, COP/SCOP), montage des dossiers d\'aides et protection contre l\'éco-délinquance.',
        icon: 'FileCheck'
      }
    ],
    faq: [
      {
        question: 'Quel est l\'intérêt concret d\'une mission AMO pour rénover une villa à Martigues ?',
        answer: 'Sur une rénovation globale de 35 000 à 80 000 €, l\'analyse technique des devis par un AMO indépendant permet fréquemment d\'éviter 15 à 25 % de surcoûts ou de malfaçons tout en sécurisant le versement effectif des subventions.'
      },
      {
        question: 'Quelles précautions prendre pour une pompe à chaleur ou une ITE en bord de mer à Carro ou La Couronne ?',
        answer: 'Il faut exiger des échangeurs traités anticorrosion marine (traitement Blue Fin / Gold Fin ou carénage adapté), une visserie inox pour les vêtures et des enduits résistants aux embruns salins.'
      },
      {
        question: 'Intervenez-vous également à Port-de-Bouc, Fos-sur-Mer, Sausset-les-Pins et Carry-le-Rouet ?',
        answer: 'Oui, AMO Patio Réno couvre tout l\'ouest de l\'Étang de Berre et l\'ensemble des communes de la Côte Bleue.'
      }
    ],
    geoCoordinates: {
      latitude: 43.4053,
      longitude: 5.0547
    }
  },
  'aubagne': {
    slug: 'aubagne',
    cityName: 'Aubagne',
    postalCode: '13400',
    title: 'AMO Rénovation & Audit RGE à Aubagne (13400) | Patio Réno',
    metaDescription: 'AMO indépendant et Audit Énergétique RGE OPQIBI 1911 à Aubagne (13400) et Pays d\'Aubagne. Suivi de travaux, bâti ancien et MaPrimeRénov\' par Marion BEAUPUY.',
    h1: 'AMO & Audit Énergétique RGE à Aubagne & Pays de l\'Étoile (13400)',
    intro: 'Au pied du Garlaban et dans tout le Pays d\'Aubagne et de l\'Étoile, AMO Patio Réno accompagne particuliers, copropriétés et entreprises du BTP pour concevoir et piloter des réhabilitations thermiques fiables, pérennes et conformes aux exigences RGE.',
    heroTagline: 'Votre partenaire AMO indépendant à Aubagne, Gémenos, Roquevaire et La Ciotat',
    specificsText: 'De la vieille ville d\'Aubagne aux maisons individuelles des Passons, de Beaudinard, de Camp Major ou de Napollon, le bâti aubagnais combine maisons traditionnelles sur vide sanitaire ou terre-plein, villas des années 1960-1990 en parpaings non isolés et locaux d\'activité. Le relief vallonné de la vallée de l\'Huveaune accentue les écarts de température nocturnes en hiver ainsi que poches de chaleur en été.',
    localHousingContext: 'Nous intervenons à la fois aux côtés des particuliers souhaitant rénover globalement leur résidence et en appui technique externalisé auprès des PME du bâtiment aubagnaises pour fiabiliser leurs dossiers RGE, cadrer les avenants et fluidifier la relation avec les maîtres d\'ouvrage.',
    recommendedServices: [
      {
        title: 'Audit Énergétique RGE OPQIBI 1911 (Vente F/G & Rénovation Globale)',
        description: 'Bilan énergétique complet de votre maison à Aubagne avec préconisations hiérarchisées (ITE/ITI, combles, menuiseries, PAC/biomasse) et simulation MaPrimeRénov\'.',
        icon: 'FileCheck'
      },
      {
        title: 'Assistance Maîtrise d\'Ouvrage & Suivi Qualité Chantier',
        description: 'Analyse comparative des devis, planning d\'intervention des corps d\'état, maîtrise des imprévus/avenants et réception sans réserves.',
        icon: 'ShieldCheck'
      },
      {
        title: 'Appui Technique PME du BTP & Relation Maître d\'Ouvrage',
        description: 'Structuration des dossiers techniques CEE/RGE, rédaction de mémoires et interface qualité client pour les artisans et entreprises générales du bassin d\'Aubagne.',
        icon: 'HardHat'
      }
    ],
    faq: [
      {
        question: 'Comment éviter les dérapages budgétaires et avenants abusifs sur un chantier à Aubagne ?',
        answer: 'Grâce à un audit initial précis et un descriptif quantitatif rédigé avant consultation : toutes les sujétions (échafaudage, dépose, reprise des tableaux de fenêtres, ventilation) sont intégrées dès le devis initial.'
      },
      {
        question: 'Intervenez-vous auprès des entreprises du BTP du Pays d\'Aubagne ?',
        answer: 'Oui, Marion BEAUPUY accompagne également les artisans et PME du bâtiment pour sécuriser la conformité réglementaire RGE de leurs chantiers et professionnaliser le suivi client MOA.'
      },
      {
        question: 'Quelles communes proches d\'Aubagne couvrez-vous ?',
        answer: 'Nous intervenons à Aubagne, Gémenos, Roquevaire, Auriol, La Destrousse, Carnoux-en-Provence, Cassis et La Ciotat.'
      }
    ],
    geoCoordinates: {
      latitude: 43.2928,
      longitude: 5.5708
    }
  },
  'vitrolles': {
    slug: 'vitrolles',
    cityName: 'Vitrolles',
    postalCode: '13127',
    title: 'AMO Rénovation & Audit RGE à Vitrolles (13127) | Patio Réno',
    metaDescription: 'Audit Énergétique RGE OPQIBI 1911 et AMO indépendant à Vitrolles (13127). Rénovation thermique pavillons, copropriétés, tertiaire et aides MaPrimeRénov\'.',
    h1: 'AMO & Audit Énergétique RGE à Vitrolles (13127)',
    intro: 'À Vitrolles, entre le Vieux-Village perché autour du Rocher, les quartiers pavillonnaires (Les Pinchinades, Le Griffon, La Frescoule, Les Cadenières) et les pôles tertiaires des Estroublans et de l\'Anjoly, AMO Patio Réno pilote vos audits RGE et vos chantiers de rénovation énergétique.',
    heroTagline: 'Accompagnement AMO rigoureux et ingénierie thermique à Vitrolles et Rognac',
    specificsText: 'Une grande partie du parc résidentiel vitrollais a été bâtie entre 1970 et 1995 (pavillons à chauffage électrique direct, menuiseries aluminium sans rupture de pont thermique, combles perdus à laine minérale tassée). Ces logements basculent facilement d\'une classe E ou F vers une classe B ou C grâce à un bouquet coordonné isolation + ventilation + système thermodynamique.',
    localHousingContext: 'Pour les bâtiments professionnels et tertiaires des zones d\'activités vitrollaises (assujettis ou non au Décret Tertiaire) comme pour les particuliers et syndics, nous apportons une méthodologie neutre orientée temps de retour sur investissement réel et confort thermique quatre saisons.',
    recommendedServices: [
      {
        title: 'Audit Énergétique RGE 3CL Résidentiel & Diagnostic Tertiaire',
        description: 'Évaluation complète des déperditions thermiques à Vitrolles, scénarios chiffrés de rénovation globale et calcul précis des économies annuelles sur factures.',
        icon: 'FileCheck'
      },
      {
        title: 'AMO Pilotage de Rénovation Globale (Pavillons & Copropriétés)',
        description: 'Sélection et mise en concurrence des entreprises RGE, vérification technique des équipements CVC/isolation, suivi de chantier et réception.',
        icon: 'ShieldCheck'
      },
      {
        title: 'Optimisation CVC, Confort d\'Été & Qualité d\'Air Intérieur',
        description: 'Dimensionnement au plus juste des pompes à chaleur, gainables réversibles, chauffe-eau thermodynamiques et réseaux VMC sans suréquipement coûteux.',
        icon: 'Zap'
      }
    ],
    faq: [
      {
        question: 'Quel gain sur la facture énergétique espérer pour un pavillon des années 1980 à Vitrolles ?',
        answer: 'Un scénario coordonné (reprise de l\'isolation des combles et murs, étanchéité des menuiseries, VMC hygroréglable B et PAC performante) permet généralement de réduire de 50 % à 70 % la consommation d\'énergie primaire et de gagner 2 à 3 classes DPE.'
      },
      {
        question: 'La prestation d\'AMO et l\'audit énergétique sont-ils subventionnés à Vitrolles ?',
        answer: 'Oui, l\'audit énergétique réglementaire donne droit à un forfait MaPrimeRénov\' dédié, et la prestation d\'accompagnement global entre dans les plafonds subventionnés du parcours accompagné.'
      },
      {
        question: 'Intervenez-vous aussi sur Marignane, Rognac, Berre-l\'Étang et Les Pennes-Mirabeau ?',
        answer: 'Oui, notre proximité immédiate par l\'axe A7/D113 nous permet d\'intervenir rapidement sur Vitrolles, Rognac, Berre-l\'Étang, Marignane, Saint-Victoret, Gignac-la-Nerthe et Les Pennes-Mirabeau.'
      }
    ],
    geoCoordinates: {
      latitude: 43.4619,
      longitude: 5.2494
    }
  }
};
