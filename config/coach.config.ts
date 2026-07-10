export type Sport = "tennis" | "padel";

export type CoachImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
  creditUrl?: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  features: string[];
  price: number;
  currency: "USD" | "EUR" | "GBP";
  duration: string;
  featured?: boolean;
};

export type Testimonial = {
  name: string;
  photo: CoachImage;
  quote: string;
  achievement: string;
};

export type CoachConfig = {
  meta: {
    siteTitle: string;
    description: string;
    ogImage: string;
  };
  theme: {
    sport: Sport;
    colors: {
      accent: string;
      accentSecondary: string;
      bgDeep: string;
      bgLight: string;
      ink: string;
      chalk: string;
    };
    fonts: {
      display: string;
      body: string;
    };
  };
  coach: {
    firstName: string;
    lastName: string;
    tagline: string;
    shortBio: string;
    photos: {
      hero: CoachImage;
      about: CoachImage;
      gallery: CoachImage[];
    };
    credentials: Stat[];
  };
  copy: {
    nav: { label: string; href: string }[];
    ctas: {
      book: string;
      choosePlan: string;
      pay: string;
      payAtCourt: string;
      addCalendar: string;
      close: string;
    };
    booking: {
      title: string;
      steps: string[];
      selectedLabel: string;
      chooseDateLabel: string;
      backLabel: string;
      continueLabel: string;
      featuredLabel: string;
      sessionStepTitle: string;
      dateStepTitle: string;
      clientStepTitle: string;
      paymentStepTitle: string;
      successLabel: string;
      reserveLabel: string;
      restartLabel: string;
      doneLabel: string;
      orderLabel: string;
      paymentNoteTitle: string;
      paymentNoteText: string;
      calendarFileName: string;
      clientFields: {
        name: { label: string; placeholder: string };
        phone: { label: string; placeholder: string };
        email: { label: string; placeholder: string };
        comment: { label: string; placeholder: string };
      };
      cardFields: {
        number: { label: string; placeholder: string };
        expiry: { label: string; placeholder: string };
        cvc: { label: string; placeholder: string };
        brands: string[];
      };
    };
    sections: {
      stats: string;
      about: string;
      services: string;
      gallery: string;
      testimonials: string;
      booking: string;
      faq: string;
      contact: string;
    };
    heroKicker: string;
    marquee: string[];
    contactHeadline: string;
  };
  about: {
    headline: string;
    text: string;
    principles: string[];
    photo: CoachImage;
  };
  services: Service[];
  testimonials: Testimonial[];
  faq: { question: string; answer: string }[];
  schedule: {
    workDays: number[];
    hours: { start: string; end: string };
    slotMinutes: number;
  };
  contacts: {
    phone: string;
    email: string;
    socials: {
      instagram?: string;
      linkedin?: string;
      facebook?: string;
      youtube?: string;
    };
    location: {
      name: string;
      address: string;
      mapImage: CoachImage;
    };
  };
};

const photo = (
  src: string,
  alt: string,
  width: number,
  height: number,
  credit: string,
  creditUrl: string
): CoachImage => ({ src, alt, width, height, credit, creditUrl });

export const coachConfig: CoachConfig = {
  meta: {
    siteTitle: "Vitalijus Lucas Sadauskas | Level 3 Tennis Coach",
    description:
      "Level 3 tennis coach with 15+ years' experience developing players of all ages and levels, from juniors to national and WTA tour level. Based in Dún Laoghaire–Rathdown, Dublin.",
    ogImage: "/coach/lucas-sadauskas.jpg"
  },
  theme: {
    sport: "tennis",
    colors: {
      accent: "#D4FF3F",
      accentSecondary: "#C4532F",
      bgDeep: "#0A1410",
      bgLight: "#F5F3EE",
      ink: "#141414",
      chalk: "#FAFAF7"
    },
    fonts: {
      display: "Bebas Neue",
      body: "Inter"
    }
  },
  coach: {
    firstName: "Lucas",
    lastName: "Sadauskas",
    tagline: "Level 3 Tennis Coach · 15+ Years Developing Players of All Ages & Levels",
    shortBio:
      "Lucas is a Level 3 tennis coach with over 15 years' experience, dedicated to developing players of all ages and levels — helping them grow as athletes and individuals with a genuine love for the game.",
    photos: {
      hero: photo(
        "/coach/lucas-sadauskas.jpg",
        "Vitalijus Lucas Sadauskas, Level 3 tennis coach",
        900,
        1200,
        "",
        ""
      ),
      about: photo(
        "/coach/lucas-action.jpg",
        "Junior player serving during a Dún Laoghaire–Rathdown tennis tournament",
        1400,
        933,
        "",
        ""
      ),
      gallery: [
        photo(
          "https://images.unsplash.com/photo-1669757457244-476571df8458?auto=format&fit=crop&w=1500&q=85",
          "Tennis ball resting near the net on a blue court",
          1000,
          1500,
          "Jorgen Hendriksen on Unsplash",
          "https://unsplash.com/photos/a-tennis-ball-on-a-court-IPvM5oJcunY"
        ),
        photo(
          "https://images.unsplash.com/photo-1693614055643-4a4ffd88b3ac?auto=format&fit=crop&w=1600&q=85",
          "Tennis ball on a white clay-court line",
          1600,
          1000,
          "Sergio Arteaga on Unsplash",
          "https://unsplash.com/photos/a-tennis-ball-sitting-on-a-tennis-court-bB2gObI5usk"
        ),
        photo(
          "https://images.unsplash.com/photo-1627314387807-df615e8567de?auto=format&fit=crop&w=1600&q=85",
          "Tennis ball balanced on the net post of a clay court",
          1600,
          1200,
          "Matthias David on Unsplash",
          "https://unsplash.com/photos/tennis-ball-on-tennis-court-0wbYOLZwDPY"
        ),
        photo(
          "https://images.unsplash.com/photo-1564151442753-6454b46a0070?auto=format&fit=crop&w=1500&q=85",
          "Aerial view of clay tennis courts",
          1200,
          1600,
          "Guillherme Schneider on Unsplash",
          "https://unsplash.com/photos/aerial-view-of-four-tennis-courts-la41hJ0prtQ"
        ),
        photo(
          "https://images.unsplash.com/photo-1730182160798-1e6f7bd2c476?auto=format&fit=crop&w=1500&q=85",
          "Two players training across the net",
          1200,
          1600,
          "Treesan on Unsplash",
          "https://unsplash.com/photos/two-men-playing-tennis-on-a-tennis-court-kFcVDudabOk"
        ),
        photo(
          "https://images.unsplash.com/photo-1634475668239-89ab7e7bac85?auto=format&fit=crop&w=1600&q=85",
          "Tennis racket laying across a court line",
          1600,
          1000,
          "The Drink Break on Unsplash",
          "https://unsplash.com/photos/a-tennis-racket-laying-on-a-tennis-court-7Kxj6jAzi0k"
        ),
        photo(
          "https://images.unsplash.com/photo-1719597256509-1ee483c81937?auto=format&fit=crop&w=1600&q=85",
          "Tennis ball and racket shadow on a hard court",
          1600,
          1000,
          "Ahmed on Unsplash",
          "https://unsplash.com/photos/a-tennis-ball-and-racket-on-a-tennis-court-dSeZlnp8DOA"
        )
      ]
    },
    credentials: [
      { value: 15, suffix: "+", label: "years experience" },
      { value: 3, suffix: "", label: "Tennis Ireland level" },
      { value: 2, suffix: "", label: "sons to US college tennis" },
      { value: 500, suffix: "", label: "WTA 500 team experience" }
    ]
  },
  copy: {
    nav: [
      { label: "Approach", href: "#about" },
      { label: "Plans", href: "#services" },
      { label: "Results", href: "#testimonials" },
      { label: "FAQ", href: "#faq" }
    ],
    ctas: {
      book: "Book a Session",
      choosePlan: "Choose Plan",
      pay: "Pay",
      payAtCourt: "Pay at the court",
      addCalendar: "Add to Calendar",
      close: "Close"
    },
    booking: {
      title: "Lock the court.",
      steps: ["Session", "Date", "Details", "Payment"],
      selectedLabel: "Selected",
      chooseDateLabel: "Choose date",
      backLabel: "Back",
      continueLabel: "Continue",
      featuredLabel: "Most Popular",
      sessionStepTitle: "Choose your session type",
      dateStepTitle: "Pick date and time",
      clientStepTitle: "Tell us who is coming",
      paymentStepTitle: "Confirm and pay",
      successLabel: "Booking confirmed",
      reserveLabel: "Reserve",
      restartLabel: "Book another",
      doneLabel: "Done",
      orderLabel: "Order",
      paymentNoteTitle: "No real charge",
      paymentNoteText:
        "This demo sends no card data anywhere. The payment service waits briefly, returns a mock transaction, and moves to the success screen.",
      calendarFileName: "tennis-session.ics",
      clientFields: {
        name: { label: "Name", placeholder: "Your name" },
        phone: { label: "Phone", placeholder: "+1 555 0142" },
        email: { label: "Email", placeholder: "you@example.com" },
        comment: { label: "Comment", placeholder: "Goals, injuries, player level" }
      },
      cardFields: {
        number: { label: "Card number", placeholder: "4242 4242 4242 4242" },
        expiry: { label: "Expiry", placeholder: "08/29" },
        cvc: { label: "CVC", placeholder: "123" },
        brands: ["Visa", "MC"]
      }
    },
    sections: {
      stats: "Track Record",
      about: "Court IQ",
      services: "Programs",
      gallery: "Training Field Notes",
      testimonials: "Player Results",
      booking: "Reserve Court Time",
      faq: "Details",
      contact: "Contact"
    },
    heroKicker: "Level 3 tennis coaching · Dún Laoghaire–Rathdown, Dublin",
    marquee: ["Serve", "Volley", "Baseline", "Ace", "Footwork", "Split Step", "Rally"],
    contactHeadline: "Ready to develop your game?"
  },
  about: {
    headline: "Players first — athletes and individuals.",
    text:
      "Lucas coaches with a player-oriented style that has taken juniors to national level — including his own two sons, who went on to play college tennis in the United States. He has travelled to international competitions with junior players and supported a WTA 500 player as part of the team.",
    principles: [
      "Player-oriented coaching for all ages and levels.",
      "Develop athletes and individuals, not just strokes.",
      "Foster a genuine, lasting love for the game.",
      "Experience from junior nationals to WTA 500 tour level."
    ],
    photo: photo(
      "/coach/lucas-action.jpg",
      "Junior player serving during a Dún Laoghaire–Rathdown tennis tournament",
      1400,
      933,
      "",
      ""
    )
  },
  services: [
    {
      id: "private-lesson",
      name: "Private Lesson",
      description: "One-to-one coaching tailored to your level and goals, for players of all ages and abilities.",
      features: ["Fully 1-to-1", "All ages & levels", "Technique & tactics"],
      price: 50,
      currency: "EUR",
      duration: "60 min"
    },
    {
      id: "junior-development",
      name: "Junior Development",
      description: "Player-oriented coaching that grows young players as athletes and individuals — the pathway that has reached national and college level.",
      features: ["Ages 6+", "Performance pathway", "Fun & fundamentals"],
      price: 25,
      currency: "EUR",
      duration: "60 min",
      featured: true
    },
    {
      id: "group-session",
      name: "Group Session",
      description: "Small-group coaching — a social, great-value way to sharpen your game with players at a similar level.",
      features: ["Small groups", "All levels", "Great value"],
      price: 15,
      currency: "EUR",
      duration: "60 min"
    }
  ],
  testimonials: [
    {
      name: "Órla M.",
      achievement: "her son reached national junior level",
      quote:
        "Lucas develops the whole player, not just the strokes. My son has grown so much in confidence — and reached a level we never imagined.",
      photo: photo(
        "https://images.unsplash.com/photo-1661474974485-0d1c356461a4?auto=format&fit=crop&w=600&q=80",
        "Junior tennis player preparing to serve",
        600,
        760,
        "gaspar zaldo on Unsplash",
        "https://unsplash.com/photos/a-person-playing-tennis--ITL06Hw-DM"
      )
    },
    {
      name: "David K.",
      achievement: "returned to competitive tennis",
      quote:
        "Fifteen years of experience really shows. Lucas rebuilt my game with patience and a clear plan — technique, tactics and mindset all improved.",
      photo: photo(
        "https://images.unsplash.com/photo-1730182160798-1e6f7bd2c476?auto=format&fit=crop&w=600&q=80",
        "Tennis player training across the net",
        600,
        760,
        "Treesan on Unsplash",
        "https://unsplash.com/photos/two-men-playing-tennis-on-a-tennis-court-kFcVDudabOk"
      )
    },
    {
      name: "Niamh B.",
      achievement: "started lessons as an adult",
      quote:
        "Lucas makes you genuinely love the game. Every session is well structured and encouraging — I look forward to it every week. Highly recommend.",
      photo: photo(
        "https://images.unsplash.com/photo-1660463531142-ada502385e67?auto=format&fit=crop&w=600&q=80",
        "Coach guiding a tennis student on clay court",
        600,
        760,
        "Rezli on Unsplash",
        "https://unsplash.com/photos/a-couple-of-men-playing-tennis-nEjXmbSVm88"
      )
    }
  ],
  faq: [
    {
      question: "Who does Lucas coach?",
      answer:
        "Players of all ages and levels — from first-time juniors and adults to competitive and national-level players. Every session is built around the individual."
    },
    {
      question: "What experience does Lucas have?",
      answer:
        "Over 15 years of coaching. His player-oriented style has taken juniors to national level (including his two sons, now playing US college tennis), and he has supported a WTA 500 player as part of the team."
    },
    {
      question: "Where do lessons take place?",
      answer:
        "In the Dún Laoghaire–Rathdown area of Dublin. Get in touch to arrange the most convenient court and time for you."
    },
    {
      question: "How do I book?",
      answer:
        "Call or text Lucas on 085 737 9704, or use the booking form to request a session — he'll confirm your court and time."
    },
    {
      question: "Do I need to be at a certain level?",
      answer:
        "Not at all. Whether you're picking up a racket for the first time or chasing tournament results, sessions are adapted to your age, level and goals."
    },
    {
      question: "Is payment real on this demo?",
      answer:
        "No. This site uses a mock payment flow with isolated code, so real card processing can be added later."
    }
  ],
  schedule: {
    workDays: [1, 2, 3, 4, 5, 6],
    hours: { start: "08:00", end: "20:00" },
    slotMinutes: 60
  },
  contacts: {
    phone: "+353 85 737 9704",
    email: "",
    socials: {},
    location: {
      name: "Dún Laoghaire–Rathdown, Dublin",
      address: "Coaching across the Dún Laoghaire–Rathdown area, Co. Dublin",
      mapImage: {
        src: "/coach/map.svg",
        alt: "Map of Lucas Sadauskas tennis coaching area in Dublin",
        width: 1200,
        height: 760
      }
    }
  }
};
