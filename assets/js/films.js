/* Kalyna Film slate.
   One object per project. Edit the text here and every page updates:
   the home slate, the Films page and each project page (/films/<slug>).
   kinds: "documentary", "scripted", "series" (drive the filters).
   feature: true puts the film on the home page as a full-screen slide (keep it to five).
   video: file name in /assets/video/films (<video>.mp4 wide, <video>-s.mp4 small, <video>-m.mp4 portrait for phones), a silent loop played behind the title.
   art: file name in /assets/img/keyart (wide image, <art>.jpg and <art>-s.jpg). "" = no image yet.
   Leave a field empty ("") or remove it when it is not known yet. */
window.FILMS = [
  {
    slug: "asymmetric",
    video: "asymmetric",
    feature: true,
    title: "Asymmetric",
    kinds: ["documentary"],
    format: "Feature documentary",
    status: "In production",
    tagline: "A modern warfare story",
    logline: "Inside the technological transformation of modern warfare.",
    synopsis: [],
    art: "asymmetric",
    poster: "/assets/img/posters/asymmetric.jpg",
    credits: [],
    stills: [],
    home: true
  },
  {
    slug: "life-train",
    video: "life-train",
    feature: true,
    title: "Life Train",
    kinds: ["documentary"],
    format: "Feature documentary",
    status: "",
    logline: "The Ukrainian railway workers who risked their lives every day to evacuate people from the most dangerous regions of the war.",
    synopsis: [
      "The extraordinary journeys of courageous Ukrainian railway workers who kept evacuation trains running out of the most dangerous war-torn regions.",
      "Featuring interviews with Boris Johnson, Andrii Shevchenko and more."
    ],
    art: "life-train",
    poster: "/assets/img/posters/life-train.jpg",
    credits: [], stills: [], home: true
  },
  {
    slug: "there-shall-be-light",
    video: "there-shall-be-light",
    feature: true,
    title: "There Shall Be Light",
    kinds: ["documentary"],
    format: "Feature documentary",
    status: "Open for co-production",
    runtime: "85 min",
    logline: "Ukraine’s power workers restore light under constant enemy fire, so the country does not plunge into darkness.",
    synopsis: [
      "Their stories, where courage meets life-threatening danger to keep the lights on for millions."
    ],
    art: "there-shall-be-light",
    poster: "/assets/img/posters/there-shall-be-light.jpg",
    credits: [], stills: [], home: true
  },
  {
    slug: "under-the-nuclear-shadow",
    video: "under-the-nuclear-shadow",
    feature: true,
    title: "Under the Nuclear Shadow",
    kinds: [],
    format: "",
    status: "Coming soon",
    tagline: "The largest nuclear disaster the world has ever faced",
    logline: "",
    synopsis: [],
    art: "under-the-nuclear-shadow",
    poster: "/assets/img/posters/under-the-nuclear-shadow.jpg",
    credits: [], stills: [], home: true
  },
  {
    slug: "untold-stories-of-the-eastern-front",
    feature: true,
    video: "untold-stories",
    title: "Untold Stories of the Eastern Front",
    kinds: ["documentary", "series"],
    format: "Historical documentary series",
    status: "In development",
    logline: "The Eastern Front told from Ukraine’s perspective rather than Moscow’s, built from important and lesser-known archive footage.",
    synopsis: [],
    art: "untold-stories",
    poster: "/assets/img/posters/untold-stories.jpg",
    credits: [], stills: [], home: true
  },
  {
    slug: "bakhmut-brothers",
    video: "bakhmut-brothers",
    title: "Bakhmut Brothers",
    kinds: ["documentary"],
    format: "Feature documentary",
    status: "",
    tagline: "Football becomes their second chance",
    logline: "",
    synopsis: [],
    art: "bakhmut-brothers",
    poster: "",
    credits: [], stills: [], home: true
  },
  {
    slug: "the-choice",
    video: "the-choice",
    title: "The Choice",
    kinds: ["scripted"],
    format: "Film",
    status: "",
    logline: "Trapped in her own home with three terrified Russian soldiers, an elderly woman devises a daring plan to outsmart and outlast them.",
    synopsis: [
      "In the depths of her own home, an elderly woman confronts her greatest challenge when three scared-to-death Russian soldiers break in, seeking refuge from Ukrainian artillery fire.",
      "Trapped with the enemy, she devises a daring plan to outsmart and outlast them, proving that even in the face of adversity, humanity prevails."
    ],
    art: "the-choice",
    poster: "/assets/img/posters/the-choice.jpg",
    credits: [{ role: "A film by", name: "Viktoriya Melnykova" }],
    stills: ["/assets/img/stills/the-choice-2.jpg", "/assets/img/stills/the-choice-1.jpg", "/assets/img/stills/the-choice-3.jpg"],
    home: true
  },
  {
    slug: "a-promise-to-god",
    title: "A Promise to God",
    kinds: ["scripted", "series"],
    format: "Drama series",
    status: "",
    episodes: "24 episodes",
    logline: "Years after leaving her unfaithful lover, a journalist learns that her son’s only hope is the cord blood of a sibling.",
    synopsis: [
      "A journalist cuts ties with her unfaithful lover while expecting his child. Years later her son needs a donor, and the only hope is the cord blood of a sibling.",
      "A story about the fight for a little boy’s life that forces everyone to rethink what matters."
    ],
    art: "a-promise-to-god",
    poster: "/assets/img/posters/a-promise-to-god.jpg",
    credits: [], stills: [], home: true
  },
  {
    slug: "plyusha",
    video: "plyusha",
    title: "Plyusha: Service Dogs at War",
    kinds: ["documentary"],
    format: "Documentary",
    status: "Open for co-production",
    runtime: "60 min",
    logline: "A visually impaired man and his service dog, separated by the war in Ukraine.",
    synopsis: [
      "Serhii, a visually impaired man, and his service dog Plyusha are separated by the war in Ukraine.",
      "A unique look at the unbreakable bond between humans and service dogs, and their critical role in the hardest times."
    ],
    art: "plyusha",
    poster: "/assets/img/posters/plyusha.jpg",
    credits: [], stills: []
  },
  {
    slug: "kill-me-gently",
    title: "Kill Me Gently",
    kinds: ["scripted"],
    format: "Feature film · Dark comedy",
    status: "Open for co-production",
    runtime: "90 min",
    logline: "To inherit a fortune, the youngest granddaughter must marry and kill her spouse on the wedding night. Then the family learns grandma is still alive.",
    synopsis: [
      "A close-knit family receives a bizarre last will from a grandmother everyone thought died in a shipwreck years ago: the youngest granddaughter must marry and, on her wedding night, kill her spouse to inherit the multi-million-dollar legacy.",
      "Then they discover grandma is still alive."
    ],
    art: "kill-me-gently",
    poster: "/assets/img/posters/kill-me-gently.jpg",
    credits: [], stills: []
  },
  {
    slug: "love-me-if-you-can",
    title: "Love Me If You Can",
    kinds: [],
    format: "",
    status: "Coming soon",
    logline: "",
    synopsis: [],
    art: "love-me-if-you-can",
    poster: "/assets/img/posters/love-me-if-you-can.jpg",
    credits: [], stills: []
  }
];
