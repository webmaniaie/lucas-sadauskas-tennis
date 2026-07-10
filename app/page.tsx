import HomeExperience from "@/components/HomeExperience";
import { coachConfig } from "@/config/site.config";
import { sportCopy } from "@/lib/sport-copy";

export default function Home() {
  const fullName = `${coachConfig.coach.firstName} ${coachConfig.coach.lastName}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: fullName,
    jobTitle: sportCopy[coachConfig.theme.sport].jobTitle,
    description: coachConfig.meta.description,
    email: coachConfig.contacts.email,
    telephone: coachConfig.contacts.phone,
    image: coachConfig.coach.photos.hero.src,
    worksFor: {
      "@type": "SportsActivityLocation",
      name: coachConfig.contacts.location.name,
      address: coachConfig.contacts.location.address
    },
    makesOffer: coachConfig.services.map((service) => ({
      "@type": "Offer",
      name: service.name,
      price: service.price,
      priceCurrency: service.currency,
      description: service.description
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeExperience />
    </>
  );
}
