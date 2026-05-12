export function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Oleum Trading S.L.",
    url: "https://oleum.co",
    logo: "https://oleum.co/logo.png",
    description:
      "Wholesale culinary oil trading house supplying food manufacturers and distributors with traceable cooking oils across 62 countries.",
    foundingDate: "1998",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plaza del Aceite 4",
      addressLocality: "Málaga",
      addressCountry: "ES",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+34-952-008-110",
      email: "trade@oleum.co",
      contactType: "sales",
    },
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function FAQJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the smallest order you accept?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "5,000 litres for trial orders. Mixed-product containers are supported for first-time buyers — combine up to four SKUs in a single 20ft container.",
        },
      },
      {
        "@type": "Question",
        name: "Do you ship DDP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — DDP terms are offered for 60+ destination countries. Documentation, customs, and last-mile are handled by our forwarder network.",
        },
      },
      {
        "@type": "Question",
        name: "Can you provide non-GMO or RSPO segregated lots?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Non-GMO IP-segregated canola and soybean, and RSPO segregated palm, are available on contract. Certificates accompany every shipment.",
        },
      },
      {
        "@type": "Question",
        name: "How is UCO priced?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Indexed against the ARA UCO benchmark with a fixed collection premium. Long-term offtake contracts available for biofuel and HVO producers.",
        },
      },
      {
        "@type": "Question",
        name: "What is your typical lead time?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Containerised oils ship in 7–21 days from order confirmation. Vessel parcels follow a quarterly nomination calendar.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
