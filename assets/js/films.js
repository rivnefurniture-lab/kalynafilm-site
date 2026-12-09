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
    status: "Post-production",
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
    status: "Completed",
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
    slug: "land-of-heroes",
    video: "land-of-heroes",
    feature: true,
    title: "Land of Heroes",
    kinds: ["documentary", "series"],
    format: "Documentary series",
    status: "Completed",
    logline: "Twelve extraordinary Ukrainians whose courage and sacrifice earned them the nation’s highest honour.",
    synopsis: [
      "Through intimate personal stories, exclusive frontline footage and testimonies from those closest to them, the series explores the people behind the title of Hero of Ukraine and what it truly means to be a hero."
    ],
    art: "land-of-heroes",
    poster: "",
    credits: [], stills: [], home: true
  },
  {
    slug: "under-the-nuclear-shadow",
    video: "under-the-nuclear-shadow",
    feature: true,
    title: "Under the Nuclear Shadow",
    kinds: ["documentary"],
    format: "",
    status: "Production",
    tagline: "The largest nuclear disaster the world has ever faced",
    logline: "Revisiting the world’s worst nuclear disaster as humanity confronts the looming threat of a catastrophe that could threaten its very existence.",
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
    status: "Completed",
    logline: "Exploring the untold stories of the Second World War through rare, meticulously restored archival footage from the Eastern Front.",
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
    status: "Development",
    tagline: "Football becomes their second chance",
    logline: "Two brothers who lost everything to war rebuild their lives through football, united by the dream of one day playing in the Champions League.",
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
    format: "Short film",
    status: "Completed",
    logline: "When three enemy soldiers burst into her home seeking shelter from artillery fire, an elderly woman finds herself trapped with the very men she fears most.",
    synopsis: [
      "Outnumbered but unbroken, she turns her home into a battleground of wits, devising a daring plan to outsmart the enemy and survive."
    ],
    art: "the-choice",
    poster: "/assets/img/posters/the-choice.jpg",
    credits: [],
    stills: ["/assets/img/stills/the-choice-2.jpg", "/assets/img/stills/the-choice-1.jpg", "/assets/img/stills/the-choice-3.jpg"],
    home: true
  },
  {
    slug: "a-promise-to-god",
    title: "A Promise to God",
    kinds: ["scripted", "series"],
    format: "Drama series",
    status: "Completed",
    episodes: "24 episodes",
    logline: "Pregnant and betrayed, a journalist walks away from her unfaithful lover to raise their child alone. Years later, when her son urgently needs a donor, she discovers that his only hope lies in the umbilical cord blood of a sibling.",
    synopsis: [
      "Forced to confront a past she thought she had left behind, she faces an impossible emotional dilemma. A powerful story of betrayal, forgiveness and the lengths a mother will go to save her child."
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
    format: "Feature documentary",
    status: "Pre-production",
    logline: "When war separates a visually impaired Ukrainian man from his service dog, both are forced to navigate a world without the companion they have come to depend on.",
    synopsis: [
      "An intimate and deeply moving documentary exploring the unbreakable bond between humans and service dogs, the power of companionship and the vital role these animals play in helping people overcome extraordinary adversity."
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
    status: "Pre-production",
    logline: "To inherit millions, the youngest granddaughter must fulfil her grandmother’s bizarre final wish: marry and murder her spouse on their wedding night.",
    synopsis: [
      "There’s just one problem. Grandma isn’t dead."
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
