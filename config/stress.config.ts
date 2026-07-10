import { coachConfig, type CoachConfig } from "./coach.config";

export const stressConfig: CoachConfig = {
  ...coachConfig,
  meta: {
    ...coachConfig.meta,
    siteTitle: "Maximiliano Kingsley-Worthington-Santos | Performance Coach",
    description:
      "Stress-test version of the premium coach template with long names, expanded stats, and additional services."
  },
  coach: {
    ...coachConfig.coach,
    firstName: "Maximiliano",
    lastName: "Kingsley-Worthington-Santos",
    credentials: [
      ...coachConfig.coach.credentials,
      { value: 37, suffix: "", label: "academy camps led" },
      { value: 8, suffix: "", label: "languages coached in" },
      { value: 92, suffix: "%", label: "client retention" },
      { value: 410, suffix: "+", label: "serve analyses" }
    ],
    photos: {
      ...coachConfig.coach.photos,
      gallery: [
        ...coachConfig.coach.photos.gallery,
        ...coachConfig.coach.photos.gallery.slice(0, 5)
      ]
    }
  },
  about: {
    ...coachConfig.about,
    headline:
      "A deliberately long coaching headline that should wrap cleanly without breaking the editorial layout.",
    principles: [
      ...coachConfig.about.principles,
      "Stress-test every visual container with longer-than-usual instructional copy."
    ]
  },
  services: [
    ...coachConfig.services,
    {
      id: "academy-intensive",
      name: "Academy Intensive",
      description:
        "A full-day technical and tactical diagnostic for serious players preparing a tournament block.",
      features: ["Video notes", "Court plan", "Tournament block review", "Recovery briefing"],
      price: 680,
      currency: "USD",
      duration: "1 day"
    }
  ]
};
