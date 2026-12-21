const BUSINESS = {
  name: 'Back and Body Chiropractic Center',
  phone: '(586) 207-1624',
  phonePlain: '5862071624',
  url: 'https://backandbodydoc.com',
  street: '55130 Van Dyke Avenue #25',
  city: 'Shelby Charter Township',
  state: 'MI',
  zip: '48317',
  lat: 42.6994733,
  lng: -83.0322461,
  doctor: 'Dr. Bradley Krawczyk',
  doctorTitle: 'Doctor of Chiropractic',
  rating: '5.0',
  reviewCount: '92',
} as const;

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Physician', 'Chiropractor', 'LocalBusiness', 'MedicalClinic'],
    '@id': `${BUSINESS.url}/#organization`,
    name: BUSINESS.name,
    image: `${BUSINESS.url}/images/office-exterior.webp`,
    telephone: BUSINESS.phone,
    url: `${BUSINESS.url}/`,
    hasMap: 'https://maps.google.com/maps?cid=3971201418059877519',
    medicalSpecialty: 'Chiropractic',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.zip,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.lat,
      longitude: BUSINESS.lng,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Shelby Charter Township, MI',
        sameAs: [
          'https://www.wikidata.org/wiki/Q2298823',
          'https://en.wikipedia.org/wiki/Shelby_Charter_Township,_Michigan',
        ],
      },
      {
        '@type': 'City',
        name: 'Utica, MI',
        sameAs: 'https://en.wikipedia.org/wiki/Utica,_Michigan',
      },
      {
        '@type': 'City',
        name: 'Sterling Heights, MI',
        sameAs: 'https://en.wikipedia.org/wiki/Sterling_Heights,_Michigan',
      },
      {
        '@type': 'City',
        name: 'Rochester Hills, MI',
        sameAs: 'https://en.wikipedia.org/wiki/Rochester_Hills,_Michigan',
      },
      {
        '@type': 'City',
        name: 'Clinton Township, MI',
        sameAs: 'https://en.wikipedia.org/wiki/Clinton_Township,_Macomb_County,_Michigan',
      },
    ],
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '13:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '15:00', closes: '19:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '09:00', closes: '12:00' },
    ],
    sameAs: [
      'https://www.facebook.com/profile.php?id=61587075946629',
      'https://maps.google.com/maps?cid=3971201418059877519',
      'https://www.google.com/maps/place/?q=place_id:ChIJcYtYsfnmJIgRj4z8PqaKHDc',
      'https://shelbytownshipguide.com/places/back-and-body-chiropractic-center',
    ],
    priceRange: '$$',
    founder: {
      '@type': 'Person',
      name: BUSINESS.doctor,
      jobTitle: BUSINESS.doctorTitle,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Chiropractic Services',
      itemListElement: [
        'Chiropractic Care', 'Spinal Decompression', 'Massage Therapy',
        'Back Pain Treatment', 'Neck Pain Treatment', 'Headache & Migraine Relief',
        'Sciatica Treatment', 'Disc Injury Treatment', 'Scoliosis Treatment',
        'Pediatric Chiropractic', 'Prenatal Chiropractic', 'Sports Chiropractic',
        'Auto & Work Injury Treatment', 'Whiplash Treatment', 'Carpal Tunnel Treatment',
        'Vertigo Treatment', 'Shoulder Pain Treatment', 'Arm & Leg Pain Treatment',
        'Nutrition Counseling', 'Weight Loss Program',
      ].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: `${BUSINESS.url}${item.href}` } : {}),
    })),
  };
}

export function serviceSchema(serviceName: string, description: string, slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description,
    url: `${BUSINESS.url}/${slug}`,
    provider: {
      '@type': 'Chiropractor',
      '@id': `${BUSINESS.url}/#organization`,
      name: BUSINESS.name,
    },
    areaServed: {
      '@type': 'City',
      name: BUSINESS.city,
    },
  };
}

export function personSchemaDerek() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BUSINESS.url}/#dr-derek-landis`,
    name: 'Dr. Derek Landis',
    givenName: 'Derek',
    familyName: 'Landis',
    jobTitle: 'Doctor of Chiropractic',
    description: 'Associate chiropractor at Back and Body Chiropractic Center. Doctor of Chiropractic from Life University College of Chiropractic (2025) with a focus on sports chiropractic and care for individuals and families of all ages.',
    image: `${BUSINESS.url}/images/dr-derek-landis.webp`,
    url: `${BUSINESS.url}/doctors#dr-derek`,
    worksFor: { '@type': 'Chiropractor', '@id': `${BUSINESS.url}/#organization` },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Grand Valley State University', sameAs: 'https://www.gvsu.edu' },
      { '@type': 'CollegeOrUniversity', name: 'Life University', sameAs: 'https://www.life.edu' },
    ],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Doctor of Chiropractic', credentialCategory: 'degree' },
    ],
    knowsAbout: ['Sports chiropractic', 'Shoulder injuries', 'Chiropractic care for families'],
  };
}

export function personSchema() {
  // Caleb doctrine: doctor as Person entity with E-A-T credentials
  // Improves answer-engine attribution (Google AIO, ChatGPT, Perplexity, Claude)
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BUSINESS.url}/#dr-brad-krawczyk`,
    name: BUSINESS.doctor,
    givenName: 'Bradley',
    familyName: 'Krawczyk',
    jobTitle: BUSINESS.doctorTitle,
    description: 'Macomb County native. Doctor of Chiropractic since 2011. Honest, results-focused chiropractic care without long-term contracts.',
    image: `${BUSINESS.url}/images/dr-brad.webp`,
    url: `${BUSINESS.url}/doctors#dr-brad`,
    telephone: BUSINESS.phone,
    worksFor: { '@type': 'Chiropractor', '@id': `${BUSINESS.url}/#organization` },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Michigan State University', sameAs: 'https://msu.edu' },
      { '@type': 'CollegeOrUniversity', name: 'Life University', sameAs: 'https://www.life.edu' },
    ],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'BS in Kinesiology', credentialCategory: 'degree', educationalLevel: 'Bachelor', recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Michigan State University' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Doctor of Chiropractic', credentialCategory: 'degree', educationalLevel: 'Doctoral', recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Life University' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Licensed Chiropractor in Michigan', credentialCategory: 'license' },
    ],
    knowsAbout: [
      'Chiropractic adjustments', 'Spinal decompression', 'SoftWave tissue regeneration therapy',
      'Pediatric chiropractic', 'Prenatal chiropractic (Webster Technique)',
      'Sports injury rehabilitation', 'Back pain treatment', 'Neck pain treatment',
      'Sciatica relief', 'Disc injury treatment', 'Headache and migraine relief',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.zip,
      addressCountry: 'US',
    },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
