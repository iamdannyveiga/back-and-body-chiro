// Auto-staged by Fleet Rollout Wave 2026-12-09 (Draft PR only; zero PII, zero trackers)
const ENTITY_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Chiropractor",
      "@id": "https://backandbodydoc.com/#organization",
      "name": "Back and Body Chiropractic Center",
      "url": "https://backandbodydoc.com/",
      "sameAs": [
        "https://chiroclinicfinder.com/michigan/shelby-township/",
        "https://www.facebook.com/1060292020490173",
        "https://npiregistry.cms.hhs.gov/provider-view/1548556160"
      ],
      "physician": {
        "@id": "https://backandbodydoc.com/#physician"
      }
    },
    {
      "@type": "Physician",
      "@id": "https://backandbodydoc.com/#physician",
      "name": "Dr. Bradley Krawczyk, D.C.",
      "jobTitle": "Doctor of Chiropractic",
      "medicalSpecialty": "Chiropractic",
      "url": "https://backandbodydoc.com/doctors",
      "worksFor": {
        "@type": "Chiropractor",
        "@id": "https://backandbodydoc.com/#organization",
        "name": "Back and Body Chiropractic Center",
        "url": "https://backandbodydoc.com/"
      },
      "identifier": {
        "@type": "PropertyValue",
        "propertyID": "NPI",
        "name": "National Provider Identifier (NPI)",
        "value": "1548556160"
      },
      "sameAs": [
        "https://npiregistry.cms.hhs.gov/provider-view/1548556160"
      ]
    }
  ]
};

export function CfEntityRollout() {
  return (
    <script
      type="application/ld+json"
      id="cf-entity-rollout-20261209"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ENTITY_GRAPH) }}
    />
  );
}

export function CfGoogleFavoritesLink() {
  return (
    <div data-cf-favorites="google" style={{ marginTop: "10px", textAlign: "center", fontSize: "13px", opacity: 0.85 }}>
      <a
        href="https://www.google.com/preferences/favorites?q=backandbodydoc.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "inherit", textDecoration: "underline" }}
      >
        Add Back and Body Chiropractic Center to Google Favorites
      </a>
    </div>
  );
}
