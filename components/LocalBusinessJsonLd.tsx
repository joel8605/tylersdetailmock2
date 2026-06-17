import { absoluteUrl, business, reviews, serviceArea, services } from "@/lib/site";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: business.name,
    url: business.url,
    telephone: business.phone,
    email: business.email,
    image: absoluteUrl("/images/tylers-detailing-logo.png"),
    openingHours: business.hours,
    areaServed: serviceArea.cities.map((city) => `${city}, TX`),
    // Sourced from Yelp -- see lib/site.ts `reviews`. Keep in sync if it changes.
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: reviews.rating,
      reviewCount: reviews.count,
      bestRating: 5
    },
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.summary
      },
      priceSpecification: {
        "@type": "PriceSpecification",
        description: service.price
      }
    }))
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
