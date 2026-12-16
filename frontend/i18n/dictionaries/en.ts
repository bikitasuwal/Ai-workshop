/**
 * i18n/dictionaries/en.ts
 *
 * English UI and interface dictionary for Balaju Living Heritage.
 * This is the canonical dictionary: `ne.ts` spreads it and overrides
 * only the strings that get translated, so any key added here exists
 * in both languages (untranslated keys gracefully fall back to English).
 *
 * Note on `titles`: those entries are *bilingual pairs* (a Devanagari
 * line + an English line shown together), so their content is identical
 * in both language files. SectionTitle picks which line is the heading
 * based on the active language.
 */

export const en = {
  /**
   * Sections below start EMPTY in English: their English source of truth
   * lives in lib/content.ts (which also feeds the chatbot), so nothing is
   * duplicated here. Consumers call t() with the lib string as fallback —
   * English renders unchanged, and ne.ts fills these in with Nepali.
   */
  evidence: {} as Partial<
    Record<"documented" | "reported" | "oral" | "belief" | "verify", { label: string; hint: string }>
  >,
  facts: {} as Record<string, { title: string; text: string }>,
  limitations: [] as string[],
  chatSuggestions: [] as string[],
  sourceNotes: {} as Record<string, string>,

  common: {
    siteTitle: "Balaju Living Heritage",
    loading: "Loading…",
    backToTop: "Back to top",
    sourcesLabel: "Sources:",
    skipToContent: "Skip to main content",
  },

  nav: {
    home: "Home",
    places: "Places",
    heritage: "Heritage",
    food: "Food",
    stories: "Stories",
    gallery: "Gallery",
    map: "Explore Map",
    museum: "Museum",
    festival: "Festival",
    quiz: "Quiz",
    voices: "Voices",
    sources: "Sources",
    about: "About us",
    language: "Language",
    switchLanguage: "Switch language to Nepali",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    mainNav: "Main",
    homeLink: "Balaju Living Heritage — go to the homepage",
    langSelection: "Language selection",
    langSelector: "Language selector",
    switchToEn: "Switch to English",
    switchToNe: "नेपाली भाषामा हेर्नुहोस्",
    heroIllo:
      "Illustration: twenty-two stone spouts pouring water beneath a pagoda skyline at dawn, with butter lamps floating up",
  },

  /** SectionTitle pairs — { ne, en } shown together on every page. */
  titles: {
    twoPlaces: { ne: "दुई स्थान", en: "Two places, one story" },
    wardMap: { ne: "वडा नं. १६ · नक्सा", en: "Find them in Ward 16" },
    livingHeritage: { ne: "जीवित सम्पदा", en: "Living heritage" },
    howWeLabel: { ne: "हामी कसरी लेख्छौँ", en: "How we label what we know" },
    dharaSpouts: { ne: "धाराहरू", en: "Meet the spouts" },
    dharaWalk: { ne: "हिँडेर हेर्नुहोस्", en: "Walk along the spouts" },
    lookAround: { ne: "चारैतिर हेर्नुहोस्", en: "Look around" },
    dharaStory: { ne: "कथा र आस्था", en: "The story, in short pieces" },
    lookAroundShrine: { ne: "चारैतिर हेर्नुहोस्", en: "Look around the shrine" },
    ajimaStory: { ne: "अजिमाको कथा", en: "The Ajima, in short pieces" },
    thePlaces: { ne: "स्थानहरू", en: "The places" },
    gallery: { ne: "ग्यालरी", en: "Gallery" },
    festivalAbout: { ne: "पर्वको बारेमा", en: "About the festival" },
    heritageQuiz: { ne: "सम्पदा प्रश्नोत्तरी", en: "Heritage Quiz & Challenges" },
    communityStories: { ne: "सामुदायिक कथाहरू", en: "Community Stories & Memories" },
    sources: { ne: "स्रोतहरू", en: "Sources & open questions" },
    signIn: { ne: "प्रवेश", en: "Sign in" },
    adminPosts: { ne: "पोस्टहरू", en: "Submissions to review" },
    homeLandmarks: { ne: "विशेष सम्पदा स्थलहरू", en: "Featured heritage landmarks" },

  },

  nudge: {
    story: "Ask our guide about this place",
    thenNow: "Ask our guide how this place has changed",
    facts: "Ask our guide what is documented and what is belief",
    explore: "Ask our guide about the carving and design",
    food: "Find restaurants near this heritage site",
    foodPage: "Ask our guide about Newari offerings",
    festival: "Ask our guide how the festival is celebrated",
    dismiss: "Dismiss",
  },

  home: {
    hero: {
      eyebrow: "Balaju, Kathmandu · Ward 16",
      line1: "Cultural City,",
      line2: "Kathmandu Metropolitan City",
      // The h1 is split around the gold-shine span: lead + highlighted word + tail.
      titleLead: "Where",
      titleHighlight: "water",
      titleTail: ", worship and memory meet",
      exploreCta: "Explore our heritage",
      askCta: "Ask the guide",
      tagline: "A living archive, with every fact labelled",
      quickLabel: "Where to next",
      quickPlaces: "Places",
      quickPlacesSub: "22 Dhara & Pyatho Ajima",
      quickStories: "Stories",
      quickStoriesSub: "Memories from the community",
      quickGallery: "Gallery",
      quickGallerySub: "Photographs & albums",
      quickFestival: "Festival",
      quickFestivalSub: "Lamps, water & worship",
      scroll: "Scroll",
    },
    intro: {
      quote: "Heritage is not only stone. It is what people keep doing.",
      body:
        "This site records two places in Balaju and the living traditions around them, clearly separating what is documented from what is belief or oral tradition.",
    },
    overview: {
      eyebrow: "Overview",
      headingLead: "More than a ward.",
      headingAccent: "A living story of culture, community, and heritage.",
      p1: `Ward No. 16 is the largest ward of Kathmandu Metropolitan City in terms of geographical area. Located in the northwestern part of Kathmandu, it brings together traditional settlements, religious landmarks, green spaces and growing urban neighbourhoods. Areas such as Balaju, Mhepi, Nayabazar, Paknajol and Sorakhutte reflect the ward’s diverse character and close connection to the wider cultural life of the Kathmandu Valley. The ward’s identity is shaped by both its natural surroundings and its long-standing community traditions.

The green landscapes around the Nagarjun and Raniban forest areas contribute to the wider environment of this part of the valley. These forested hills provide a contrast to the busy urban neighbourhoods, support local biodiversity and offer residents and visitors places for nature, recreation and quiet reflection. Their presence also highlights the importance of protecting green spaces as the city continues to grow.

Balaju is especially known for Balaju Baisdhara, popularly called 22 Dhara, a historic water heritage site within Balaju Park. The stone spouts and the annual Baisdhara Mela remain closely connected with local memory, religious practice and community gatherings. Other important cultural and religious places in the ward include Mhepi Temple, Siddhi Ganesh Temple and neighbourhood shrines, courtyards and traditional gathering spaces. Festivals, jatras and community activities continue to keep these traditions alive, particularly within Newar cultural life.

At the same time, Ward No. 16 is changing through urban development, new housing, businesses and improved infrastructure. Balancing this growth with the protection of historic places, natural surroundings and local traditions is an important shared responsibility. The ward’s heritage is not limited to monuments; it also lives through its people, everyday practices, festivals and the stories passed from one generation to the next.`,
      place: "Balaju · Kathmandu",
    },
    about: {
      title: "About us",
      lede: "A community archive of Ward 16, Balaju, built to record, respect and pass on what its people already keep alive.",
      photoCaption: "Ward 16, Balaju · Kathmandu",
      highlightsTitle: "In and around the ward",
      areas: "Balaju · Sorakhutte · Mhepi",
      sites: "Mhepi Temple · Siddhi Ganesh Temple · Balaju Baisdhara",
      culture: "Newar culture of the Kathmandu Valley",
      explore: "Explore the places",
    },
    landmarks: {
      sub: "The water and the shrine are two parts of one tradition. Each page separates what is documented from what is belief.",
      explore: "Explore",
      dharaTag: "Water heritage",
      dharaSub: "Balaju Baisdhara",
      ajimaTag: "Shrine",
      ajimaSub: "Mother-goddess shrine, Shitala Mai",
    },
    cta: {
      eyebrow: "Preserving our heritage together",
      lead: "Every place has a story.",
      accent: "Every story deserves to be kept.",
      body: "Share a memory, a photograph or a concern to help safeguard these places for the next generation. An admin reads everything before it is published.",
      share: "Share your memory",
      ask: "Ask the guide",
    },

    guide: {
      label: "Ask about Ward 16 Heritage",
      p1: "How can I reach 22 Dhara?",
      p2: "Where can I eat near Pyatho Ajima?",
      p3: "What festivals are happening nearby?",
      c1: "Tell me about Pyatho Ajima",
      c2: "How can I reach 22 Dhara?",
      ask: "Ask",
    },
    stories: {
      title: "Stories from our community",
      all: "All stories",
      shareTitle: "Share yours",
      shareSub: "Add a memory",
      shared: "shared by the community",
    },
    cards: {
      heading: "Where would you like to begin?",
      foodTitle: "Foods & Restaurants",
      foodSub: "Where to eat near the heritage places, with maps and directions.",
      heritageTitle: "Heritage Sites",
      heritageSub: "The heritage places of Ward 16, Balaju, with their stories, photographs and maps.",
      festivalTitle: "Festivals & Events",
      festivalSub: "Local festivals, recorded dates and venues.",
      explore: "Explore Now",
    },
    mapBody:
      "Both places lie inside the Balaju Baisdhara Park complex. Tap a landmark to open its page.",
    festival: {
      eyebrow: "ल्हुति पुन्हि · बैसधारा मेला",
      title: "The festival of lamps and water",
      body:
        "Each year devotees bathe at the spouts, some light lamps for relatives who have passed, and many then worship Pyatho Ajima.",
      note: "Reports give different dates. Please confirm with the local committee.",
      cta: "About the festival",
    },
    labelsBody:
      "Every statement carries a small seal, so you can tell a record from a belief.",
    ask: {
      eyebrow: "सोध्नुहोस्",
      title: "Ask the Heritage Guide",
      body: "Answers come only from the verified notes on this site.",
    },
  },

  /** Per-page copy — each key mirrors a route under app/. */
  pages: {
    sources: {
      intro:
        "These notes summarise published reporting and academic context. They do not replace the voices of Guthi members, priests, artists and residents.",
      stillToConfirm: "Still to be confirmed",
    },
    dhara: {
      subtitle:
        "Twenty-two stone spouts beside the Nagarjun forest in Balaju: public water, ritual bathing and a yearly festival.",
      badges: ["22 stone spouts", "Balaju, Kathmandu", "Lhuti Punhi festival"],
      storyIntro: "Tap a title to open it. The seal above each piece tells you how well it is documented.",
      continueTitle: "Continue to Pyatho Ajima",
      continueBody: "After bathing, many devotees worship at the nearby Ajima shrine.",
      visitCta: "Visit the shrine page",
      askCta: "Ask the guide",
    },
    ajima: {
      subtitle: "A protective mother-goddess shrine inside Balaju Baisdhara Park, also known as Shitala Mai.",
      respectStrong: "Please be respectful.",
      respectBody:
        "This is a living place of worship. Some rituals may be private or restricted, so ask the Guthi before photographing or recording.",
      storyIntro: "Local reporting and oral tradition are marked as such. Where details need confirming, we say so.",
      waterTitle: "See the water side of the story",
      waterBody: "The Ajima and the 22 spouts are two parts of one tradition.",
      visitCta: "Visit 22 Dhara",
      askCta: "Ask about Dristi Lekhan",
    },
    festival: {
      subtitle:
        "The yearly Baisdhara Mela: bathing at the spouts, lamps for the departed, and worship at the Ajima shrine.",
      dateLabel: "मिति",
      dateTitle: "This year's date",
      dateBody:
        "Reports disagree: some say the full moon of Chaitra, one 2024 report says Baisakh. We will publish the date only after it is confirmed by the local committee or Guthi.",
      askCta: "Ask the guide about the festival",
    },
    places: {
      intro: "Explore six documented heritage places in Ward 16, Balaju.",
    },
    gallery: {
      intro: "Photographs and video, shown with the care these living places deserve.",
      photos: "Photographs",
      video: "Video",
      fromVisitors: "From visitors",
      moreTitle: "More is on the way",
      moreBody:
        "Every item carries its place, date and a consent note. Restricted rituals and identifiable worshippers are not published without permission.",
      shareCta: "Share a photo of your visit",
    },
    albums: {
      back: "All albums",
      all: "All",
      photosOnly: "Photos",
      videosOnly: "Videos",
      filter: "Filter",
      items: "{n} items",
      open: "Open {caption}",
      close: "Close",
      prev: "Previous",
      next: "Next",
      sample: "Sample picture. Real photographs will replace it.",
      emptyFilter: "Nothing here yet.",
    },
    login: {
      intro: "Welcome back. Sign in to share your visit.",
    },
  },

  /** Shared component copy (Footer, AccountMenu, AuthForm, ChatWidget, PlaceCard). */
  components: {
    footer: {
      intro:
        "A community archive of 22 Dhara and Pyatho Ajima. Built to record, respect and pass on what Balaju's people already keep alive.",
      respect:
        "Please do not photograph or share restricted rituals without the permission of the Guthi and the community. Beliefs on this site are recorded as beliefs, not as medical or historical fact.",
      sourcesLink: "Sources & what still needs confirming",
      explore: "Explore",
      sites: "Heritage sites",
      aboutCol: "About",
      label: "Site footer",
      allPhotos: "All photographs",
      copyright: "© Balaju Living Heritage. A community archive.",
      backToTop: "Back to top",
      respectShort:
        "Please do not photograph or share restricted rituals without the community's permission. Beliefs on this site are recorded as beliefs, not as fact.",
    },
    account: {
      signIn: "Sign in",
      menuLabel: "Account menu",
      closeLabel: "Close menu",
      admin: "Admin",
      dashboard: "Admin dashboard",
      signOut: "Sign out",
    },
    auth: {
      errorFallback: "Something went wrong. Please try again.",
      netError: "Couldn't connect. Check your network and try again.",
      displayName: "Display name",
      namePlaceholder: "Shown on your posts",
      email: "Email",
      emailPlaceholder: "you@example.com",
      neverPublic: "Never shown publicly.",
      password: "Password",
      passwordSignup: "At least 8 characters",
      passwordLogin: "Your password",
      hide: "Hide",
      show: "Show",
      wait: "Please wait…",
      createAccount: "Create account",
      signIn: "Sign in",
      haveAccount: "Already have an account?",
      newHere: "New here?",
      createLink: "Create an account",
    },
    chat: {
      welcome:
        "Namaste! I'm the Heritage Guide. Ask me about 22 Dhara, Pyatho Ajima, or the Lhuti Punhi festival. I answer only from the verified notes on this site.",
      errorFallback: "Sorry, something went wrong.",
      netError: "I couldn't connect. Please check your network and try again.",
      openLabel: "Ask the Heritage Guide",
      dialogLabel: "Heritage Guide chat",
      closeLabel: "Close chat",
      headerNe: "सम्पदा मार्गदर्शक",
      headerEn: "Heritage Guide",
      restoreLabel: "Open the Heritage Guide conversation",
      minimizeLabel: "Minimise chat",
      sourceLabel: "Source",
      typingLabel: "Typing",
      placeholder: "Ask in English or नेपाली…",
      sendLabel: "Send",
      disclaimer: "Answers come only from verified local sources. Beliefs are not medical advice.",
    },
    nani: {
      bubble: "Namaste! I'm Nani. How can I help?",
      hover: "Namaste, I am Nani. How can I help you?",
      sitesPrompt: "What do you want to know about",
      title: "Nani",
      close: "Close chat with Nani",
      startOver: "Start over",
      greeting:
        "Namaste! I'm Nani, your guide to the heritage of Ward No. 16. Tap a question or pick a topic below.",
      topicPrompt: "Here are the questions about {topic}:",
      topicsPrompt: "Choose a topic:",
      back: "← Back",
      topics: "Topics",
      relatedHeading: "Related questions",
      optionsLabel: "Choose an option",
      didntFind: "My question isn't here",
      didntFindAnswer:
        "Sorry, I can't help with that.\nI can only answer questions about the heritage sites of Ward No. 16 and this website. Your question may be outside what I cover, or we may not have that information yet.\nFor anything else, please contact the Ward 16 office:",
      readMore: "Read more →",
      you: "You",
      bot: "Nani",
      backToTopics: "← Back to topics",
      phoneLabel: "Phone",
      emailLabel: "Email",
      dialogLabel: "Nani, the Ward 16 heritage guide",
      naniAlt: "Nani, the Ward 16 heritage guide",
      quickQuestions: "Popular questions",
      viewOnMap: "View on 3D Map",
      locationMap: "Map showing {name}",
      openOsm: "Open in OpenStreetMap (directions)",
      approximateNote: "The location on the map is approximate.",
      newTab: "(opens in a new tab)",
      viewPhoto: "View photo: {name}",
      photoViewer: "Photo viewer",
      closePhoto: "Close photo",
    },
    placeCard: {
      discover: "Discover",
    },
    spouts: {
      touch: "Touch a spout",
      ariaLabel: "Spout",
      idle: "Twenty-two stone spouts line the complex. Pick any one to see what reports say about who built them.",
      report: {
        s1: "News reports say",
        n1: "21",
        s2: "of the 22 spouts were built by King Jaya Prakash Malla, and",
        n2: "one",
        s3: "was added later by King Rana Bahadur Shah (1855 BS). The sources reviewed do not say which spout that is, and they do not confirm this with an inscription or archive record.",
      },
    },
    video: {
      unsupported: "Your browser can't play this video.",
    },
    visitorPhotos: {
      emptyTitle: "No visitor photos yet",
      emptyBody: "Approved photos from visitors will appear here.",
      altPrefix: "Visitor photo, ",
    },
    panorama: {
      loading: "Loading…",
      chooseLabel: "Choose a place to look around",
      lookAroundPrefix: "Look around: ",
      tapToLook: "Tap to look around",
      error: "The viewer couldn't start on this device. The photo is still shown in the gallery.",
      dragHint: "Drag to look around · pinch to zoom",
      photoView: "Photo view (about {hfov}° wide). A full 360° capture will replace it when available.",
    },
    map: {
      wardName: "Ward 16, Kathmandu",
      typeLabel: "Map type",
      tabMap: "Interactive map",
      tabGoogle: "Google Maps",
      lockMap: "Lock map (to scroll page)",
      unlockMap: "Unlock map to move it",
      ariaLabel: "Map of {name} with landmarks",
      loadError: "The map couldn't load. Try the Google Maps tab.",
      iframeTitle: "Google Map near {name}",
      hintMap: "Tap a landmark name to open its page. Map data © OpenStreetMap contributors.",
      hintGoogle: "Landmark pins open pages only on the Interactive map.",
      markerTitle: "{name} — open details",
    },
    admin: {
      shell: {
        adminsOnly: "Admins only",
        prompt: "Sign in with the admin account to open the dashboard.",
        signIn: "Sign in",
      },
      nav: {
        dashboard: "Dashboard",
        posts: "Posts",
        viewSite: "View site",
        ariaAdmin: "Admin",
        ariaDashboard: "Admin dashboard",
        ariaSections: "Admin sections",
        badge: "Admin",
        siteName: "Balaju Living Heritage",
      },
      dashboard: {
        ne: "प्रशासक ड्यासबोर्ड",
        title: "Admin dashboard",
        welcome: "Welcome, {name}. Your job here is to review what visitors send. You don't post yourself.",
        loadError: "Could not load the numbers. Is the backend running?",
        tilePending: "Waiting for review",
        tilePublished: "Published",
        tileRejected: "Rejected",
        needsReview: "Needs your review",
        openAll: "Open all →",
        loading: "Loading…",
        reviewThis: "Review this",
        emptyTitle: "All caught up",
        emptyBody: "No posts are waiting.",
      },
      queue: {
        loadError: "Could not load.",
        confirmDelete: "Delete this post permanently?",
        actionFailed: "Action failed.",
        tabPending: "pending",
        tabApproved: "approved",
        tabRejected: "rejected",
        loading: "Loading…",
        emptyTitle: "Nothing {status}.",
        approve: "Approve and publish",
        reasonPlaceholder: "Reason (shown to author)",
        reject: "Reject",
        deletePermanently: "Delete permanently",
        intro: "You approve or reject what visitors send. Nothing appears on the website until you approve it.",
      },
    },
  },

  /**
   * Display copy living in lib/places.ts and lib/posts.ts. English source of
   * truth stays there (single source, like lib/content.ts) — these records
   * start empty and consumers call t(path, libValue) as fallback; ne.ts
   * carries the Nepali.
   */
  placeCopy: {} as Record<string, { photoAlt: string; summary: string; mapBlurb: string }>,
  sceneCopy: {} as Record<string, { title: string; caption: string }>,
  videoCopy: {} as Record<string, string>,
};

export type Dictionary = typeof en;

/** Valid SectionTitle keys — keeps every <SectionTitle titleKey="…"> typo-free. */
export type SectionTitleKey = keyof Dictionary["titles"];
