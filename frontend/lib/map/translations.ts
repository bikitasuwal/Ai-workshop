export type Language = 'en' | 'ne';

export const UI_COPY: Record<
  Language,
  {
    appTitle: string;
    appTagline: string;
    welcomeDesc: (name: string) => string;
    adventureMode: string;
    guidedAdventure: string;
    freeExploration: string;
    startAdventure: string;
    realWorldMapBtn: string;
    customizeExplorer: string;
    explorerStyle: string;
    aaravDesc: string;
    lujanaDesc: string;
    tunicColour: string;
    controlsHint: string;
    discoveredCount: (found: number, total: number) => string;
    discoveriesBtn: string;
    guidedModeLabel: string;
    freeModeLabel: string;
    nextTrailStop: string;
    currentLocationLabel: (name: string) => string;
    heritageDiscoveredBadge: string;
    discoveredStatus: string;
    unvisitedStatus: string;
    walkHere: string;
    continueExploring: string;
    navigateOnRealMap: string;
    alsoInArea: string;
    mainGpsComplex: string;
    viewBtn: string;
    backToGame: string;
    proposedRoute: string;
    useMyGps: string;
    locatingGps: string;
    refreshGps: string;
    setStartOnMap: string;
    clickMapToPlaceStart: string;
    exploreInfo: string;
    startNavigation: string;
    stopNavigation: string;
    calculatingRoute: string;
    gpsStopLabel: (order: number) => string;
    arrivedMsg: (name: string) => string;
    rerouteMsg: string;
    helpTitle: string;
    helpMove: string;
    helpDiscover: string;
    helpRealWorld: string;
    helpRouteRule: string;
    backToAdventure: string;
    journalTitle: (name: string) => string;
    journalSubtitle: (found: number, total: number) => string;
    resumeAdventure: string;
    restartAdventure: string;
    walkHereInGame: string;
    lockedText: string;
    trailComplete: string;
    allDiscoveredTitle: (total: number) => string;
    allDiscoveredBody: (name: string) => string;
    openRealWorldMap: string;
    playAgain: string;
    exitSiddhiSign: string;
    gpsDeniedMsg: string;
    gpsUnavailableMsg: string;
    useSorakhutteStart: string;
    namePlaceholder: string;
    styleOneLabel: string;
    styleTwoLabel: string;
    navigateToSiteGps: (siteName: string) => string;
    usingManualSorakhutteMsg: string;
    // 3D Heritage Guide, Video, Story & Journey Trail strings
    guideNameTitle: string;
    guideFunFactsHeading: string;
    watchHeritageVideo: string;
    readFullDescription: string;
    askGuideQuestion: string;
    talkToGuide: string;
    videoModalSubtitle: string;
    playNarration: string;
    pauseNarration: string;
    voiceOn: string;
    voiceOff: string;
    detailCulturalSignificance: string;
    detailResearchNotes: string;
    chatPlaceholder: string;
    chatSend: string;
    chatSuggestedLabel: string;
    sprintBtn: string;
    sprintingBtn: string;
    interactGuideBtn: string;
    cameraDragHint: string;
  }
> = {
  en: {
    appTitle: 'Ward Galli',
    appTagline: 'WARD 16 · 3D HERITAGE EXPLORATION & REAL-WORLD GPS',
    welcomeDesc: (name) =>
      `Walk a sunlit 3D Kathmandu Ward 16 neighbourhood as ${name}—meet local heritage guide Aasa at six sacred shrines from Siddhi Ganesh to Balaju 22 Dhara and Nanak Math, then navigate the real streets on foot.`,
    adventureMode: 'Adventure Mode',
    guidedAdventure: 'Guided Adventure',
    freeExploration: 'Free Exploration',
    startAdventure: 'Start 3D Adventure',
    realWorldMapBtn: '3D Real-World GPS Map',
    customizeExplorer: 'Customize Male Tourist',
    explorerStyle: 'Hat Style',
    aaravDesc: 'Bucket Hat & Backpack',
    lujanaDesc: 'Sun Hat & Backpack',
    tunicColour: 'T-Shirt Colour',
    controlsHint:
      'WASD / Arrows / Joystick or Click Alley to Walk · Drag Scene to Rotate Camera · Enter Checkpoints to Meet Guide Aasa',
    discoveredCount: (found, total) => `${found}/${total} Discovered`,
    discoveriesBtn: 'Discoveries',
    guidedModeLabel: 'Guided Mode',
    freeModeLabel: 'Free Mode',
    nextTrailStop: 'Next Stop',
    currentLocationLabel: (name) => `${name} · 3D Ward 16`,
    heritageDiscoveredBadge: 'Heritage Discovered!',
    discoveredStatus: 'Discovered',
    unvisitedStatus: 'Unvisited',
    walkHere: 'Walk Here in 3D',
    continueExploring: 'Continue Exploring',
    navigateOnRealMap: 'Navigate in Real World',
    alsoInArea: 'Also in this area',
    mainGpsComplex: 'Main GPS Complex',
    viewBtn: 'View →',
    backToGame: 'Back to Home',
    proposedRoute: 'Ward 16 Route:',
    useMyGps: 'Use My GPS',
    locatingGps: 'Locating GPS...',
    refreshGps: 'Refresh GPS',
    setStartOnMap: 'Set Start on Map',
    clickMapToPlaceStart: 'Click Map to Place Start',
    exploreInfo: 'Read Heritage Story',
    startNavigation: 'Start Navigation',
    stopNavigation: 'Stop Navigation',
    calculatingRoute: 'Calculating Route...',
    gpsStopLabel: (order) => `GPS Stop 0${order} of 04`,
    arrivedMsg: (name) => `You have arrived at ${name}!`,
    rerouteMsg: 'Off-route detected · Recalculating pedestrian path...',
    helpTitle: 'How to Explore Ward Galli 3D',
    helpMove:
      'Walk & Look Around: Use WASD / Arrow Keys, drag the Virtual Joystick, or click any stone alley. Drag the screen with mouse or touch to rotate the camera manually.',
    helpDiscover:
      'Meet Guide Aasa & Discover 6 Sites: Walk into glowing courtyard rings to hear Guide Aasa introduce each site, then watch your linked heritage video or read the full history.',
    helpRouteRule:
      'Alley Route Rule: Climb from Siddhi Ganesh to Koncha Dyo, then return down to Siddhi Ganesh before heading east to Mhepi Ajima and ascending the ridge stairs to Nanak Math.',
    helpRealWorld:
      '4 Real-World GPS Destinations: Open the 3D MapLibre pedestrian map anytime for real street routing between Siddhi Ganesh, Mhepi Ajima, Balaju 22 Dhara, and Nanak Math.',
    backToAdventure: 'Back to Home',
    journalTitle: (name) => `${name}’s Heritage Discoveries`,
    journalSubtitle: (found, total) => `${found}/${total} Ward 16 Heritage Entries Discovered`,
    resumeAdventure: 'Resume 3D Adventure',
    restartAdventure: 'Restart Adventure',
    walkHereInGame: 'Walk Here in 3D',
    lockedText: 'Walk through the 3D Newari brick alleys and stone staircases to unlock this shrine.',
    trailComplete: 'Ward 16 Heritage Trail Complete',
    allDiscoveredTitle: (total) => `All ${total} Heritage Sites Discovered!`,
    allDiscoveredBody: (name) =>
      `${name} and Guide Aasa have visited Siddhi Ganesh, Koncha Dyo, Mhepi Ajima, Nanak Math, Balaju 22 Dhara, and Pyatho Ajima (Sitalamai). Ready to walk the real Ward 16 trail?`,
    openRealWorldMap: 'Open 3D Real-World GPS Map',
    playAgain: 'Play Again',
    exitSiddhiSign: 'Exit Siddhi Ganesh → Main Galli',
    gpsDeniedMsg:
      'Location permission was denied. Click anywhere on the map or choose "Set Start on Map" to pick a starting point manually.',
    gpsUnavailableMsg:
      'Unable to acquire live GPS signal. Click anywhere on the map to set a manual starting point.',
    useSorakhutteStart: 'Use Sorakhutte Chowk as manual start',
    namePlaceholder: 'Enter your name (Y/N)',
    styleOneLabel: 'Bucket Hat',
    styleTwoLabel: 'Sun Hat',
    navigateToSiteGps: (siteName) => `GPS Route to ${siteName}`,
    usingManualSorakhutteMsg:
      'Live GPS unavailable · Showing route from Sorakhutte Chowk. Click map or tap "Use My GPS" to change start.',
    guideNameTitle: 'Aasa · Nepali Heritage Guide',
    guideFunFactsHeading: 'Verified Ward 16 Heritage Highlights',
    watchHeritageVideo: 'Watch Heritage Video',
    readFullDescription: 'Read Full Description & History',
    askGuideQuestion: 'Ask the Guide a Question',
    talkToGuide: 'Talk to Guide Aasa',
    videoModalSubtitle: 'Ward 16 Heritage Video',
    playNarration: 'Play',
    pauseNarration: 'Pause',
    voiceOn: 'Voice On',
    voiceOff: 'Voice Off',
    detailCulturalSignificance: 'Cultural Significance & Heritage Role',
    detailResearchNotes: 'Ward 16 Field Research Note',
    chatPlaceholder: 'Ask Aasa about this shrine’s tradition, beliefs, or history...',
    chatSend: 'Ask',
    chatSuggestedLabel: 'Suggested questions',
    sprintBtn: 'Sprint',
    sprintingBtn: 'Sprinting',
    interactGuideBtn: 'Interact',
    cameraDragHint: 'Drag view to rotate camera',
  },
  ne: {
    appTitle: 'काठमाडौं गल्ली',
    appTagline: 'वडा १६ · ३डी सम्पदा यात्रा र वास्तविक जीपीएस नेभिगेसन',
    welcomeDesc: (name) =>
      `${name} को रूपमा घमाइलो ३डी काठमाडौं वडा १६ का गल्लीहरू घुम्नुहोस्—सिद्धि गणेशदेखि बालाजु २२ धारा र नानक मठसम्म स्थानीय गाइड आसासँग ६ वटा जीवित सम्पदा बुझ्नुहोस् र वास्तविक सडकमार्गमा हिँड्नुहोस्।`,
    adventureMode: 'यात्राको मोड',
    guidedAdventure: 'निर्देशित यात्रा',
    freeExploration: 'स्वतन्त्र भ्रमण',
    startAdventure: '३डी यात्रा सुरु गर्नुहोस्',
    realWorldMapBtn: '३डी वास्तविक जीपीएस नक्सा',
    customizeExplorer: 'पर्यटक सजाउनुहोस्',
    explorerStyle: 'टोपीको प्रकार',
    aaravDesc: 'बकेट टोपी र ब्याकप्याक',
    lujanaDesc: 'घाम टोपी र ब्याकप्याक',
    tunicColour: 'टिसर्टको रङ',
    controlsHint:
      'WASD / एरो कि / जोयस्टिक वा बाटोमा क्लिक गरी हिँड्नुहोस् · दृश्य घुमाउन तान्नुहोस् · गाइड आसासँग भेट्नुहोस्',
    discoveredCount: (found, total) => `${found}/${total} फेला परेको`,
    discoveriesBtn: 'सम्पदा सूची',
    guidedModeLabel: 'निर्देशित मोड',
    freeModeLabel: 'स्वतन्त्र मोड',
    nextTrailStop: 'अर्को गन्तव्य',
    currentLocationLabel: (name) => `${name} · ३डी वडा १६`,
    heritageDiscoveredBadge: 'सम्पदा फेला पर्‍यो!',
    discoveredStatus: 'खोजिएको',
    unvisitedStatus: 'बाँकी',
    walkHere: '३डी मा यहाँ हिँड्नुहोस्',
    continueExploring: 'भ्रमण जारी राख्नुहोस्',
    navigateOnRealMap: 'वास्तविक नक्सामा जानुहोस्',
    alsoInArea: 'यसै क्षेत्रभित्रको सम्पदा',
    mainGpsComplex: 'मुख्य जीपीएस क्षेत्र',
    viewBtn: 'हेर्नुहोस् →',
    backToGame: 'गृहपृष्ठमा फर्कनुहोस्',
    proposedRoute: 'वडा १६ मार्ग:',
    useMyGps: 'मेरो जीपीएस प्रयोग गर्नुहोस्',
    locatingGps: 'जीपीएस खोजिँदैछ...',
    refreshGps: 'जीपीएस ताजा गर्नुहोस्',
    setStartOnMap: 'नक्सामा सुरु स्थान छान्नुहोस्',
    clickMapToPlaceStart: 'सुरु स्थान राख्न नक्सामा क्लिक गर्नुहोस्',
    exploreInfo: 'सम्पदा विवरण हेर्नुहोस्',
    startNavigation: 'नेभिगेसन सुरु गर्नुहोस्',
    stopNavigation: 'नेभिगेसन रोक्नुहोस्',
    calculatingRoute: 'पैदल बाटो खोजिँदैछ...',
    gpsStopLabel: (order) => `जीपीएस गन्तव्य ०${order} / ०४`,
    arrivedMsg: (name) => `तपाईं ${name} मा आइपुग्नुभयो!`,
    rerouteMsg: 'तपाईं बाटोबाट बाहिर जानुभयो · नयाँ पैदल मार्ग खोजिँदैछ...',
    helpTitle: 'काठमाडौं गल्ली ३डी कसरी खेल्ने',
    helpMove:
      'हिँड्ने र क्यामेरा: WASD वा एरो कि थिच्नुहोस्, जोयस्टिक तान्नुहोस्, वा बाटोमा क्लिक गर्नुहोस्। क्यामेरा घुमाउन स्क्रिन तान्नुहोस्।',
    helpDiscover:
      'गाइड आसा र ६ सम्पदा: चम्किलो घेराभित्र पसेपछि गाइड आसाले छोटो परिचय दिनुहुन्छ र तपाईंको भिडियो लिङ्क वा पूर्ण इतिहास खोल्न सकिन्छ।',
    helpRouteRule:
      'गल्लीको नियम: सिद्धि गणेशबाट कोन्चा द्यो चढेपछि पुनः सिद्धि गणेश फर्किएर पूर्वतर्फ म्हेपी अजिमा जानुपर्छ, र त्यहाँबाट मात्र नानक मठ उक्लन मिल्छ।',
    helpRealWorld:
      '४ वास्तविक जीपीएस गन्तव्य: सिद्धि गणेश, म्हेपी अजिमा, बालाजु २२ धारा र नानक मठको वास्तविक पैदल बाटो हेर्न जुनसुकै बेला ३डी नक्सा खोल्नुहोस्।',
    backToAdventure: 'गृहपृष्ठमा फर्कनुहोस्',
    journalTitle: (name) => `${name} को सम्पदा डायरी`,
    journalSubtitle: (found, total) => `वडा १६ का ${found}/${total} सम्पदा फेला परेका छन्`,
    resumeAdventure: '३डी यात्रा जारी राख्नुहोस्',
    restartAdventure: 'फेरि सुरु गर्नुहोस्',
    walkHereInGame: '३डी मा यहाँ जानुहोस्',
    lockedText: 'यो सम्पदा अनलक गर्न ३डी नेवारी इँटाको गल्ली र ढुङ्गे सिँढी हुँदै अगाडि बढ्नुहोस्।',
    trailComplete: 'वडा १६ सम्पदा यात्रा पूरा भयो',
    allDiscoveredTitle: (total) => `सबै ${total} सम्पदा स्थलहरू फेला परे!`,
    allDiscoveredBody: (name) =>
      `${name} र गाइड आसाले सिद्धि गणेश, कोन्चा द्यो, म्हेपी अजिमा, नानक मठ, बालाजु २२ धारा र प्याथो अजिमा (शीतलामाई) सबैको भ्रमण पूरा गर्नुभयो। अब वास्तविक वडा १६ मार्गमा हिँड्न चाहनुहुन्छ?`,
    openRealWorldMap: '३डी वास्तविक जीपीएस नक्सा खोल्नुहोस्',
    playAgain: 'फेरि खेल्नुहोस्',
    exitSiddhiSign: 'सिद्धि गणेश निकास → मुख्य गल्ली',
    gpsDeniedMsg:
      'स्थान अनुमति अस्वीकार गरिएको छ। नक्सामा क्लिक गर्नुहोस् वा "नक्सामा सुरु स्थान छान्नुहोस्" प्रयोग गर्नुहोस्।',
    gpsUnavailableMsg:
      'प्रत्यक्ष जीपीएस सिग्नल प्राप्त भएन। नक्सामा क्लिक गरेर सुरु स्थान छान्नुहोस्।',
    useSorakhutteStart: 'सोह्रखुट्टे चोकलाई सुरु स्थान बनाउनुहोस्',
    namePlaceholder: 'तपाईंको नाम लेख्नुहोस् (Y/N)',
    styleOneLabel: 'बकेट टोपी',
    styleTwoLabel: 'घाम टोपी',
    navigateToSiteGps: (siteName) => `${siteName} जीपीएस बाटो`,
    usingManualSorakhutteMsg:
      'प्रत्यक्ष जीपीएस उपलब्ध नभएकोले सोह्रखुट्टे चोकबाट बाटो देखाइएको छ। सुरु स्थान बदल्न नक्सामा क्लिक गर्नुहोस्।',
    guideNameTitle: 'आसा · नेपाली सम्पदा गाइड',
    guideFunFactsHeading: 'वडा १६ का प्रमाणित मुख्य तथ्यहरू',
    watchHeritageVideo: 'सम्पदा भिडियो हेर्नुहोस्',
    readFullDescription: 'पूर्ण विवरण र इतिहास पढ्नुहोस्',
    askGuideQuestion: 'गाइडलाई प्रश्न सोध्नुहोस्',
    talkToGuide: 'गाइड आसासँग कुरा गर्नुहोस्',
    videoModalSubtitle: 'वडा १६ सम्पदा भिडियो',
    playNarration: 'चलाउनुहोस्',
    pauseNarration: 'रोक्नुहोस्',
    voiceOn: 'आवाज चालु',
    voiceOff: 'आवाज बन्द',
    detailCulturalSignificance: 'सांस्कृतिक महत्व र भूमिका',
    detailResearchNotes: 'वडा १६ स्थलगत अध्ययन नोट',
    chatPlaceholder: 'यस मन्दिरको परम्परा वा इतिहासबारे आसालाई सोध्नुहोस्...',
    chatSend: 'सोध्नुहोस्',
    chatSuggestedLabel: 'सुझाव गरिएका प्रश्नहरू',
    sprintBtn: 'दौड',
    sprintingBtn: 'दौडँदै',
    interactGuideBtn: 'भेट्नुहोस्',
    cameraDragHint: 'क्यामेरा घुमाउन तान्नुहोस्',
  },
};

export function translateDirectionInstruction(instruction: string, lang: Language): string {
  if (lang === 'en') return instruction;
  const lower = instruction.toLowerCase();
  if (lower.includes('arrive')) return 'तपाईं वडा १६ को सम्पदा गन्तव्यमा आइपुग्नुभयो';
  if (lower.includes('turn sharp left')) return instruction.replace(/turn sharp left/i, 'बायाँ तीव्र मोड लिनुहोस्');
  if (lower.includes('turn slight left') || lower.includes('keep left'))
    return instruction.replace(/(turn slight left|keep left)/i, 'बायाँतर्फ लाग्नुहोस्');
  if (lower.includes('turn left')) return instruction.replace(/turn left/i, 'बायाँ मोड्नुहोस्');
  if (lower.includes('turn sharp right')) return instruction.replace(/turn sharp right/i, 'दायाँ तीव्र मोड लिनुहोस्');
  if (lower.includes('turn slight right') || lower.includes('keep right'))
    return instruction.replace(/(turn slight right|keep right)/i, 'दायाँतर्फ लाग्नुहोस्');
  if (lower.includes('turn right')) return instruction.replace(/turn right/i, 'दायाँ मोड्नुहोस्');
  if (lower.includes('start walking')) return instruction.replace(/start walking/i, 'पैदल यात्रा सुरु गर्नुहोस्');
  if (lower.includes('continue')) return instruction.replace(/continue/i, 'सिधा अगाडि बढ्नुहोस्');
  return instruction;
}
