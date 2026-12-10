/** Ward 16 GPS destinations — verified coordinates. */
export interface GpsDestination {
  id: string;
  routeOrder: number;
  name: string;
  nameNe: string;
  shortName: string;
  shortNameNe: string;
  address: string;
  addressNe: string;
  lat: number;
  lng: number;
  photoFile: string;
  shortDescription: string;
  shortDescriptionNe: string;
  heritageIds: string[];
}

export const PHOTO_BASE_PATH = '/images/map';

export const WORLD_WIDTH = 2520;
export const WORLD_HEIGHT = 1360;

export const WALKABLE_ZONES = [
  // 1. Siddhi Ganesh Courtyard (Starting Bahal)
  { id: 'zone-siddhi', x: 150, y: 780, w: 360, h: 300, kind: 'courtyard' },

  // Sideways Staircase & Upper Terrace: Siddhi Ganesh -> Koncha Dyo (isolated from Nanak Math)
  { id: 'stairs-koncha-lower', x: 350, y: 585, w: 115, h: 245, kind: 'stairs' },
  { id: 'alley-koncha-landing', x: 350, y: 560, w: 230, h: 105, kind: 'alley' },
  { id: 'stairs-koncha-upper', x: 465, y: 425, w: 115, h: 195, kind: 'stairs' },
  // 2. Koncha Dyo Upper Side Courtyard (separated by brick barrier from Nanak Math)
  { id: 'zone-koncha', x: 385, y: 245, w: 270, h: 240, kind: 'courtyard' },

  // Main Brick Galli: Exit Siddhi Ganesh -> Mhepi Ajima (eastward)
  { id: 'alley-siddhi-mhepi', x: 460, y: 875, w: 560, h: 120, kind: 'alley' },
  // 3. Mhepi Ajima Hilltop Courtyard
  { id: 'zone-mhepi', x: 960, y: 760, w: 350, h: 320, kind: 'courtyard' },

  // Sideways Terraced Ridge Stairs: Mhepi Ajima -> Nanak Math (only reachable from Mhepi Ajima)
  { id: 'stairs-nanak-lower', x: 1045, y: 585, w: 115, h: 230, kind: 'stairs' },
  { id: 'alley-nanak-ridge', x: 890, y: 560, w: 270, h: 105, kind: 'alley' },
  { id: 'stairs-nanak-upper', x: 890, y: 420, w: 115, h: 195, kind: 'stairs' },
  // 4. Nanak Math Elevated Courtyard
  { id: 'zone-nanak-math', x: 810, y: 245, w: 305, h: 240, kind: 'courtyard' },

  // Stone Path: Mhepi Ajima -> Balaju 22 Dhara (eastward)
  { id: 'alley-mhepi-balaju', x: 1250, y: 875, w: 450, h: 120, kind: 'alley' },
  // 5. Balaju 22 Dhara Water Garden Walk
  { id: 'zone-balaju', x: 1640, y: 760, w: 400, h: 320, kind: 'courtyard' },

  // Grove Path: Balaju 22 Dhara -> Pyatho Ajima (Sitalamai)
  { id: 'alley-balaju-sitala', x: 1980, y: 810, w: 200, h: 160, kind: 'alley' },
  // 6. Pyatho Ajima – Sitalamai Grove Sanctum
  { id: 'zone-sitala', x: 2110, y: 700, w: 290, h: 320, kind: 'courtyard' },
];

export const LOCATIONS = [
  {
    id: 'siddhi-ganesh',
    order: 1,
    name: 'Siddhi Ganesh Temple – Sorakhutte',
    nameNe: 'सिद्धि गणेश मन्दिर – सोह्रखुट्टे',
    shortName: 'Siddhi Ganesh',
    shortNameNe: 'सिद्धि गणेश',
    newariName: 'सिद्धि गणेश',
    subtitle: 'A shrine of faith and new beginnings',
    subtitleNe: 'आस्था र शुभ सुरुवातको मन्दिर',
    district: 'Ward 16 · Sorakhutte Courtyard',
    districtNe: 'वडा १६ · सोह्रखुट्टे चोक',
    imageFile: 'siddhi-ganesh.jpg',
    photoFile: 'siddhi-ganesh-photo.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=8rQKHZHIJOs',
    description:
      'Dedicated to Lord Ganesha, this neighbourhood shrine is a place where devotees seek blessings for wisdom, prosperity and the removal of obstacles. It remains part of the everyday religious life of the area.',
    descriptionNe:
      'भगवान् गणेशलाई समर्पित यो टोलको मन्दिरमा भक्तजनहरूले बुद्धि, समृद्धि र विघ्नबाधा निवारणको कामना गर्दै पूजाआजा गर्छन्। यो स्थान स्थानीय दैनिक धार्मिक जीवनको अभिन्न अङ्ग बनेको छ।',
    culturalSignificance:
      'Siddhi Ganesh anchors the southern start of the Ward 16 heritage route at Sorakhutte. Neighbours stop here during daily worship for auspicious beginnings, while its courtyard stairs connect directly to the nearby shrine of Koncha Dyo.',
    culturalSignificanceNe:
      'सोह्रखुट्टेस्थित सिद्धि गणेश मन्दिर वडा १६ सम्पदा यात्राको सुरुवाती केन्द्र हो। स्थानीय बासिन्दाहरू दैनिक पूजाआजाका लागि यहाँ आउँछन् र यहाँको सिँढीले नजिकैको कोन्चा द्योसँग जोड्छ।',
    researchNote: 'Primary GPS area 1 also includes the nearby shrine of Koncha Dyo.',
    researchNoteNe: 'यो मुख्य जीपीएस क्षेत्र १ भित्र नजिकैको कोन्चा द्यो पनि पर्दछ।',
    guideGreeting:
      'Namaste! Welcome to Siddhi Ganesh Temple in Sorakhutte. I am Aasha, your Ward 16 heritage guide—many locals start their mornings and new journeys right here.',
    guideGreetingNe:
      'नमस्ते! सोह्रखुट्टेस्थित सिद्धि गणेश मन्दिरमा स्वागत छ। म आशा, तपाईंकी वडा १६ सम्पदा गाइड हुँ—यहाँबाटै स्थानीय बासिन्दाहरू शुभ कार्यको सुरुवात गर्छन्।',
    funFacts: [
      'Worshipped for wisdom, prosperity, and removing obstacles before starting new work or journeys.',
      'Deeply woven into everyday Sorakhutte neighbourhood life rather than reserved only for grand festivals.',
      'Shares Ward 16 GPS Stop 1 with the upper courtyard shrine of Koncha Dyo just up the side steps.',
    ],
    funFactsNe: [
      'नयाँ काम वा यात्राको सुरुवातअघि बुद्धि, समृद्धि र विघ्न निवारणको कामना गर्दै यहाँ पूजा गरिन्छ।',
      'ठूला चाडपर्वमा मात्र नभई सोह्रखुट्टे टोलको दैनिक धार्मिक जीवनसँग यो मन्दिर अभिन्न रूपमा जोडिएको छ।',
      'यही क्षेत्रको सिँढीमाथि रहेको कोन्चा द्यो पनि मुख्य जीपीएस गन्तव्य १ भित्रै पर्दछ।',
    ],
    suggestedQuestions: [
      'Why is this temple important to the local community?',
      'What is the story of the giant snake and the well?',
      'Why do newly married couples visit Siddhi Ganesh?',
      'What is Chyamma Puja?',
    ],
    suggestedQuestionsNe: [
      'यो मन्दिर स्थानीय समुदायका लागि किन महत्त्वपूर्ण छ?',
      'ठूलो सर्प र बनेको इनारको कथा के हो?',
      'नवविवाहित जोडीले सिद्धि गणेशलाई किन?',
      'Chyamma Puja के हो?',
    ],
    guidedHint: 'Step into Siddhi Ganesh courtyard to begin, or climb sideways stairs to Koncha Dyo.',
    guidedHintNe: 'सुरु गर्न सिद्धि गणेश परिसरमा जानुहोस्, वा सिँढी हुँदै कोन्चा द्यो चढ्नुहोस्।',
    gpsDestinationId: 'gps-siddhi-ganesh',
    companionId: 'koncha-dyo',
    worldPos: { x: 320, y: 925 },
    checkpointRadius: 74,
    mapCoords: { x: 64, y: 175 },
    neighbors: ['koncha-dyo', 'mhepi-ajima'],
  },
  {
    id: 'koncha-dyo',
    order: 2,
    name: 'Koncha Dyo',
    nameNe: 'कोन्चा द्यो',
    shortName: 'Koncha Dyo',
    shortNameNe: 'कोन्चा द्यो',
    newariName: 'कोन्चा द्यो',
    subtitle: 'A tradition linked with prosperity and married life',
    subtitleNe: 'समृद्धि र वैवाहिक जीवनसँग जोडिएको परम्परा',
    district: 'Ward 16 · Siddhi Ganesh Area',
    districtNe: 'वडा १६ · सिद्धि गणेश क्षेत्र',
    imageFile: 'koncha-dyo.jpg',
    photoFile: 'koncha-dyo-photo.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=2CFFHtjsK5U',
    description:
      "According to the local account shared for this report, an offering of alcohol is kept at the shrine and is believed to ensure that a household's prosperity never runs empty. The site is also said to hold special significance for married couples.",
    descriptionNe:
      'स्थानीय जनविश्वासअनुसार यहाँ मदिरा चढाउनाले घरपरिवारको समृद्धि कहिल्यै रित्तिँदैन भन्ने मान्यता छ। विवाहित जोडीहरूका लागि पनि यस स्थानको विशेष धार्मिक महत्व रहेको बताइन्छ।',
    culturalSignificance:
      'Rather than relying on carved stone chronicles, Koncha Dyo’s heritage survives through oral community memory in Ward 16—connecting ritual offerings with lasting household abundance and married life.',
    culturalSignificanceNe:
      'औपचारिक शिलालेखभन्दा पनि स्थानीय मौखिक इतिहास र जनविश्वासबाट कोन्चा द्योको परम्परा पुस्तान्तरण हुँदै आएको छ।',
    researchNote:
      'These beliefs make local oral history important to understanding Koncha Dyo. Return down to Siddhi Ganesh to continue toward Mhepi Ajima.',
    researchNoteNe:
      'स्थानीय मौखिक इतिहासले कोन्चा द्योको महत्व झल्काउँछ। म्हेपी अजिमा जान सिँढीबाट सिद्धि गणेश फर्कनुहोस्।',
    guideGreeting:
      'Namaste! Welcome up the stairs to Koncha Dyo. This quiet courtyard preserves one of Ward 16’s most fascinating oral traditions.',
    guideGreetingNe:
      'नमस्ते! सिँढी उक्लिएर कोन्चा द्यो आइपुग्नुभएकोमा स्वागत छ। यस शान्त चोकमा वडा १६ को अनौठो मौखिक परम्परा सुरक्षित छ।',
    funFacts: [
      'Local belief holds that keeping an offering of alcohol at this shrine keeps household prosperity from running empty.',
      'The shrine is especially meaningful for married couples seeking enduring household harmony.',
      'Its story is preserved primarily through living local oral history inside the Siddhi Ganesh area.',
    ],
    funFactsNe: [
      'यहाँ मदिरा चढाउनाले घरपरिवारको समृद्धि कहिल्यै नघट्ने स्थानीय जनविश्वास छ।',
      'विवाहित दम्पतीहरूको सुख र समृद्धिसँग यस तीर्थस्थलको विशेष सम्बन्ध रहेको मानिन्छ।',
      'यस स्थलको महत्व स्थानीय बासिन्दाहरूको मौखिक इतिहासमा जीवित छ।',
    ],
    suggestedQuestions: [
      'What is Koncha Dyo?',
      'Why is its structure compared to a Gagro?',
      'What traditional offerings are associated with this shrine?',
      'What is the history of Koncha Dyo?',
    ],
    suggestedQuestionsNe: [
      'कोन्चा द्यो के हो?',
      'यसको संरचना गाग्रोसँग किन तुलना गरिन्छ?',
      'यस मन्दिरसँग कस्ता परम्परागत अर्पणहरू जोडिएका छन्?',
      'कोन्चा द्योको इतिहास के हो?',
    ],
    guidedHint: 'Climb the sideways stairs from Siddhi Ganesh to discover Koncha Dyo.',
    guidedHintNe: 'कोन्चा द्यो हेर्न सिद्धि गणेशबाट सिँढी हुँदै माथि जानुहोस्।',
    gpsDestinationId: 'gps-siddhi-ganesh',
    parentAreaId: 'siddhi-ganesh',
    worldPos: { x: 520, y: 365 },
    checkpointRadius: 74,
    mapCoords: { x: 104, y: 56 },
    neighbors: ['siddhi-ganesh'],
  },
  {
    id: 'mhepi-ajima',
    order: 3,
    name: 'Mhepi Ajima – Mhepi Mandir',
    nameNe: 'म्हेपी अजिमा – म्हेपी मन्दिर',
    shortName: 'Mhepi Ajima',
    shortNameNe: 'म्हेपी अजिमा',
    newariName: 'म्हेपी अजिमा',
    subtitle: 'A sacred hill where traditions meet',
    subtitleNe: 'परम्पराहरूको संगम भएको पवित्र थुम्को',
    district: 'Ward 16 · Mhepi Hilltop',
    districtNe: 'वडा १६ · म्हेपी थुम्को',
    imageFile: 'mhepi-ajima.jpg',
    photoFile: 'mhepi-ajima-photo.jpg',
    videoUrl: '',
    description:
      'This hilltop goddess shrine reflects the close relationship between Hindu and Buddhist traditions in Newar religious life. Its annual khat jatra keeps neighbourhood ties and ritual customs alive.',
    descriptionNe:
      'थुम्कोमा रहेको यो अजिमा मन्दिरले नेवार धार्मिक जीवनमा हिन्दू र बौद्ध परम्पराबीचको घनिष्ठ सम्बन्ध झल्काउँछ। यहाँको वार्षिक खट जात्राले टोलछिमेकको एकता र रीतिरिवाजलाई जीवन्त राखेको छ।',
    culturalSignificance:
      'Standing atop the Mhepi hillock, Mhepi Ajima is both a shared spiritual meeting ground for Hindu and Buddhist Newars and the hub for the annual palanquin procession (khat jatra) uniting Ward 16 households.',
    culturalSignificanceNe:
      'म्हेपी थुम्कोमा अवस्थित यो शक्तिपीठ हिन्दू र बौद्ध नेवार समुदायको साझा आस्थाको केन्द्र हो। वार्षिक खट जात्राले सम्पूर्ण टोललाई एउटै सूत्रमा बाँध्छ।',
    researchNote: 'From Mhepi Ajima, head east to Balaju 22 Dhara or climb the ridge stairs to Nanak Math.',
    researchNoteNe: 'म्हेपी अजिमाबाट पूर्वतर्फ बालाजु २२ धारा जान वा डाँडाको सिँढी उक्लिएर नानक मठ पुग्न सकिन्छ।',
    guideGreeting:
      'Namaste! Welcome to Mhepi Ajima—our sacred hilltop shrine where Newar Hindu and Buddhist devotion come together.',
    guideGreetingNe:
      'नमस्ते! म्हेपी अजिमा मन्दिरमा स्वागत छ—यो पवित्र थुम्कोमा नेवार हिन्दू र बौद्ध परम्पराको अद्भुत संगम देख्न पाइन्छ।',
    funFacts: [
      'Mhepi Ajima reflects the close harmony between Hindu and Buddhist practices in Newar heritage.',
      'Its annual khat jatra palanquin festival actively sustains neighbourhood ties across generations.',
      'In the Ward 16 alley route, Mhepi Ajima acts as the crossroads leading both east to Balaju and up to Nanak Math.',
    ],
    funFactsNe: [
      'म्हेपी अजिमा नेवार समाजमा हिन्दू र बौद्ध धर्मको गहिरो सहअस्तित्वको प्रतीक हो।',
      'यहाँको वार्षिक खट जात्राले टोलवासीबीचको सद्भाव र परम्परालाई जीवन्त राख्दछ।',
      'वडा १६ को गल्ली मार्गमा यहीँबाट बालाजु २२ धारा र नानक मठतर्फको बाटो छुट्टिन्छ।',
    ],
    suggestedQuestions: [
      'What is Mhepi Khat Jatra?',
      'What is the cultural significance of this tradition?',
      'What is the traditional celebration period?',
      'Who takes care of Mhepi Mandir today?',
    ],
    suggestedQuestionsNe: [
      'म्हेपी खट जात्रा के हो?',
      'यो परम्पराको सांस्कृतिक महत्त्व के हो?',
      'परम्परागत उत्सव कति दिन?',
      'आज म्हेपी मन्दिरको हेरचाह कसले गर्छ?',
    ],
    guidedHint: 'Return to Siddhi Ganesh, then walk east through the brick galli to Mhepi Ajima.',
    guidedHintNe: 'सिद्धि गणेश फर्किएर पूर्वतर्फको इँटा गल्ली हुँदै म्हेपी अजिमा जानुहोस्।',
    gpsDestinationId: 'gps-mhepi-ajima',
    worldPos: { x: 1135, y: 925 },
    checkpointRadius: 74,
    mapCoords: { x: 224, y: 175 },
    neighbors: ['siddhi-ganesh', 'guru-nanak-math', 'balaju-22-dhara'],
  },
  {
    id: 'guru-nanak-math',
    order: 4,
    name: 'Nanak Math – Balaju',
    nameNe: 'नानक मठ – बालाजु',
    shortName: 'Nanak Math',
    shortNameNe: 'नानक मठ',
    newariName: 'नानक मठ',
    subtitle: 'A living connection to Sikh heritage',
    subtitleNe: 'सिख सम्पदासँगको जीवित सम्बन्ध',
    district: 'Ward 16 · Balaju / Nayabazar Ridge',
    districtNe: 'वडा १६ · बालाजु / नयाँबजार क्षेत्र',
    imageFile: 'guru-nanak-math.jpg',
    photoFile: 'nanak-math-photo.jpg',
    videoUrl: '',
    description:
      "Sikh tradition associates this sacred site with Guru Nanak's visit to Nepal. The Math is an important reminder of Kathmandu's religious diversity and the history of Sikh and Udasi devotional traditions.",
    descriptionNe:
      'सिख परम्पराले यो पवित्र स्थललाई गुरु नानकको नेपाल भ्रमणसँग जोड्दछ। यो मठ काठमाडौंको धार्मिक विविधता र सिख तथा उदासी भक्ति परम्पराको महत्वपूर्ण प्रमाण हो।',
    culturalSignificance:
      'Nanak Math stands as a living testament to Kathmandu’s spiritual pluralism—preserving centuries-old Sikh and Udasi devotional heritage right beside traditional Newari neighbourhoods in Ward 16.',
    culturalSignificanceNe:
      'नानक मठले काठमाडौंको धार्मिक सहिष्णुता र विविधतालाई झल्काउँछ, जहाँ सिख र उदासी भक्ति परम्परा नेवारी बस्तीसँगै संरक्षित छ।',
    researchNote: 'Only reachable via the terraced ridge stairs from Mhepi Ajima.',
    researchNoteNe: 'यो मठमा म्हेपी अजिमाबाट मात्र सिँढी उक्लिएर पुग्न सकिन्छ।',
    guideGreeting:
      'Namaste and Sat Sri Akal! Welcome up the ridge to Nanak Math—a serene sanctuary linking Ward 16 to Guru Nanak Dev’s visit to Nepal.',
    guideGreetingNe:
      'नमस्ते र सत श्री अकाल! नानक मठमा स्वागत छ—यो शान्त स्थल गुरु नानक देवको नेपाल भ्रमण र सिख सम्पदासँग जोडिएको छ।',
    funFacts: [
      'Sikh tradition associates Nanak Math with Guru Nanak’s historical journey through Nepal.',
      'The sanctuary preserves both Sikh and Udasi devotional heritage in Kathmandu.',
      'In the Ward 16 trail topology, the terraced ridge steps rise exclusively from Mhepi Ajima courtyard.',
    ],
    funFactsNe: [
      'सिख परम्पराले नानक मठलाई गुरु नानकको नेपाल भ्रमणसँग जोडेको छ।',
      'यस मठले काठमाडौंमा सिख र उदासी दुवै भक्ति परम्परालाई जीवित राखेको छ।',
      'खेलको गल्ली नक्सामा म्हेपी अजिमाबाट उक्लने सिँढीमार्फत मात्र यहाँ पुग्न सकिन्छ।',
    ],
    suggestedQuestions: [
      'What is Nanak Math?',
      'Which Sikh tradition is linked to this site?',
      'What does the stone footprint mark?',
      'What are the earlier names of this Math?',
    ],
    suggestedQuestionsNe: [
      'नानक मठ के हो?',
      'कुन सिख परम्परा यस स्थलसँग जोडिएको छ?',
      'ढुङ्गे पाउको चिन्हले के जनाउँछ?',
      'यस मठका पुराना नामहरू के हुन्?',
    ],
    guidedHint: 'From Mhepi Ajima, ascend the sideways ridge stairs to Nanak Math.',
    guidedHintNe: 'म्हेपी अजिमाबाट सिँढी उक्लिएर नानक मठ पुग्नुहोस्।',
    gpsDestinationId: 'gps-nanak-math',
    worldPos: { x: 945, y: 365 },
    checkpointRadius: 74,
    mapCoords: { x: 184, y: 56 },
    neighbors: ['mhepi-ajima'],
  },
  {
    id: 'balaju-22-dhara',
    order: 5,
    name: 'Balaju 22 Dhara – Baisdhara',
    nameNe: 'बालाजु २२ धारा – बाइसधारा',
    shortName: 'Balaju 22 Dhara',
    shortNameNe: 'बालाजु २२ धारा',
    newariName: 'बाइस धारा · बालाजु',
    subtitle: 'Where water, history and devotion come together',
    subtitleNe: 'पानी, इतिहास र आस्थाको संगम',
    district: 'Ward 16 · Baisdhara Complex',
    districtNe: 'वडा १६ · बाइसधारा परिसर',
    imageFile: 'balaju-22-dhara.jpg',
    photoFile: 'balaju-22-dhara-photo.jpg',
    videoUrl: '',
    description:
      'The 22 traditional stone spouts are commonly associated with the late Malla and early Shah periods. Their water heritage and the annual Baisdhara Mela make this a landmark of traditional engineering and living pilgrimage.',
    descriptionNe:
      'यी २२ वटा परम्परागत ढुङ्गेधाराहरू उत्तर मल्ल र प्रारम्भिक शाह कालसँग सम्बन्धित मानिन्छन्। यहाँको जल सम्पदा र वार्षिक बाइसधारा मेलाले यसलाई परम्परागत इन्जिनियरिङ र जीवित तीर्थस्थल बनाएको छ।',
    culturalSignificance:
      'Balaju 22 Dhara pairs stone hydraulic engineering from the late Malla and early Shah eras with sacred pilgrimage during the annual Baisdhara Mela, sheltering Pyatho Ajima – Sitalamai inside the same garden complex.',
    culturalSignificanceNe:
      'उत्तर मल्ल र प्रारम्भिक शाह कालको जल इन्जिनियरिङ र वार्षिक बाइसधारा मेलाको संगम हो बालाजु २२ धारा, जसभित्रै शीतलामाई मन्दिर पनि अवस्थित छ।',
    researchNote: 'Primary GPS complex 3 also encompasses Pyatho Ajima – Sitalamai.',
    researchNoteNe: 'यसै मुख्य जीपीएस क्षेत्र ३ भित्र प्याथो अजिमा (शीतलामाई) मन्दिर पनि रहेको छ।',
    guideGreeting:
      'Namaste! Welcome to Balaju 22 Dhara—listen to the flowing stone spouts where traditional Nepali water engineering and pilgrimage meet.',
    guideGreetingNe:
      'नमस्ते! बालाजु २२ धारा (बाइसधारा) मा स्वागत छ—परम्परागत ढुङ्गेधारा इन्जिनियरिङ र धार्मिक मेलाको यो अद्भुत संगम हो।',
    funFacts: [
      'The 22 carved stone water spouts are commonly linked with the late Malla and early Shah periods.',
      'Devotees gather every year for the vibrant Baisdhara Mela to take sacred baths beneath the spouts.',
      'The same Baisdhara garden complex also houses Pyatho Ajima – Sitalamai.',
    ],
    funFactsNe: [
      'यी २२ वटा ढुङ्गेधाराहरू उत्तर मल्ल र प्रारम्भिक शाह कालसँग सम्बन्धित मानिन्छन्।',
      'वार्षिक बाइसधारा मेलामा श्रद्धालुहरू पवित्र स्नान गर्न यहाँ भेला हुन्छन्।',
      'यसै बाइसधारा परिसरभित्र प्याथो अजिमा (शीतलामाई) मन्दिर पनि रहेको छ।',
    ],
    suggestedQuestions: [
      'Why are there 22 water spouts?',
      'What is the Baisdhara Mela?',
      'What is the connection between Lhuti Punhi and this place?',
      'Which historical periods are linked with the spouts?',
    ],
    suggestedQuestionsNe: [
      'बाइस धारा किन?',
      'बाइसधारा मेला के हो?',
      'ल्हुति पुन्ही र यस स्थलको सम्बन्ध के हो?',
      'धाराहरू कुन ऐतिहासिक कालसँग जोडिएका छन्?',
    ],
    guidedHint: 'Head down from Nanak Math to Mhepi Ajima, then walk east to Balaju 22 Dhara.',
    guidedHintNe: 'नानक मठबाट म्हेपी अजिमा झरेर पूर्वतर्फ बालाजु २२ धारा जानुहोस्।',
    gpsDestinationId: 'gps-balaju-22-dhara',
    companionId: 'sitala-ajima',
    worldPos: { x: 1840, y: 925 },
    checkpointRadius: 78,
    mapCoords: { x: 356, y: 175 },
    neighbors: ['mhepi-ajima', 'sitala-ajima'],
  },
  {
    id: 'sitala-ajima',
    order: 6,
    name: 'Pyatho Ajima – Sitalamai',
    nameNe: 'प्याथो अजिमा – शीतलामाई',
    shortName: 'Pyatho Ajima',
    shortNameNe: 'प्याथो अजिमा',
    newariName: 'प्याथो अजिमा · शीतलामाई',
    subtitle: 'A mother goddess associated with protection',
    subtitleNe: 'संरक्षणसँग जोडिएकी मातृदेवी',
    district: 'Ward 16 · Baisdhara Complex',
    districtNe: 'वडा १६ · बाइसधारा परिसर',
    imageFile: 'sitala-ajima.jpg',
    photoFile: 'sitalamai-photo.jpg',
    videoUrl: '',
    description:
      'Located within the Baisdhara complex, Sitalamai is worshipped in Newar tradition for the well-being and protection of children. The shrine becomes especially significant during the annual Baisdhara Mela.',
    descriptionNe:
      'बाइसधारा परिसरभित्र रहेको शीतलामाई मन्दिरमा नेवार परम्पराअनुसार बालबालिकाको सुस्वास्थ्य र रक्षाको लागि पूजा गरिन्छ। वार्षिक बाइसधारा मेलाको समयमा यहाँ विशेष भीड लाग्छ।',
    culturalSignificance:
      'Resting in the quiet sacred grove of the Baisdhara complex, Pyatho Ajima – Sitalamai expresses maternal care in Newar devotion, drawing families praying for children’s health and protection.',
    culturalSignificanceNe:
      'बाइसधारा परिसरको शान्त बगैंचामा रहेकी शीतलामाई मातृ वात्सल्य र बालबालिकाको रक्षाको प्रतीक मानिन्छिन्।',
    researchNote: 'Located inside the Baisdhara complex; shares the Balaju 22 Dhara GPS destination.',
    researchNoteNe: 'बाइसधारा परिसरभित्रै रहेकोले यसको जीपीएस गन्तव्य बालाजु २२ धारा नै हो।',
    guideGreeting:
      'Namaste! Right beside the 22 stone spouts stands Pyatho Ajima (Sitalamai)—a gentle mother-goddess shrine beloved by families for protecting children.',
    guideGreetingNe:
      'नमस्ते! बाइसधाराको छेवैमा प्याथो अजिमा (शीतलामाई) मन्दिर रहेको छ—नेवार परम्परामा बालबालिकाको रक्षा र स्वास्थ्यका लागि यहाँ पूजा गरिन्छ।',
    funFacts: [
      'Worshipped in Newar tradition especially for the well-being and protection of children.',
      'Nestled directly inside the Baisdhara complex next to Balaju 22 Dhara.',
      'Receives heartfelt family prayers and offerings during the annual Baisdhara Mela.',
    ],
    funFactsNe: [
      'नेवार परम्परामा बालबालिकाको सुस्वास्थ्य र सुरक्षाका लागि शीतलामाईको विशेष पूजा गरिन्छ।',
      'यो मन्दिर बालाजु २२ धारा परिसरभित्रै अवस्थित छ।',
      'वार्षिक बाइसधारा मेलामा परिवारजनहरूले यहाँ विशेष प्रार्थना गर्दछन्।',
    ],
    suggestedQuestions: [
      'Who is Pyatho Ajima also known as?',
      'What is she worshipped for?',
      'When is she especially honoured?',
      'Where exactly is her shrine located?',
    ],
    suggestedQuestionsNe: [
      'प्याथो अजिमालाई अर्को नामले के भनिन्छ?',
      'उ के कार्यका लागि पूजिन्छ?',
      'उको मन्दिर कहाँ अवस्थित छ?',
      'उनको मन्दिर कहाँ अवस्थित छ?',
    ],
    guidedHint: 'Step into the sacred grove right next to Balaju 22 Dhara to visit Pyatho Ajima.',
    guidedHintNe: 'बालाजु २२ धाराको छेवैको बगैंचामा रहेको प्याथो अजिमा (शीतलामाई) जानुहोस्।',
    gpsDestinationId: 'gps-balaju-22-dhara',
    parentAreaId: 'balaju-22-dhara',
    worldPos: { x: 2255, y: 860 },
    checkpointRadius: 74,
    mapCoords: { x: 434, y: 160 },
    neighbors: ['balaju-22-dhara'],
  },
];

// Exact 4 main real-world GPS destinations in required sequence:
// 1. Siddhi Ganesh (+ Koncha Dyo) -> 2. Mhepi Ajima -> 3. Balaju 22 Dhara (+ Sitala Ajima) -> 4. Nanak Math

export const GPS_DESTINATIONS = [
  {
    id: 'gps-ward16-office',
    routeOrder: 0,
    name: 'Ward 16 Office – KMC Balaju',
    nameNe: 'वडा १६ कार्यालय – बालेजु',
    shortName: 'Ward 16 Office',
    shortNameNe: 'वडा १६ कार्यालय',
    address: 'P8F3+R75, Paknajol Marg, Balaju, Ward 16, Kathmandu',
    addressNe: 'पाक्नाजोल मार्ग, बालाजु, वाडा १६, काठमाडौं',
    lat: 27.724507,
    lng: 85.303241,
    photoFile: 'ward16-office.png',
    shortDescription:
      'Kathmandu Metropolitan City Ward 16 office on Paknajol Marg, Balaju — the administrative centre for the ward.',
    shortDescriptionNe:
      'पाक्नाजोल मार्ग, बालाजुस्थित काठमाडौं महानगरपालिका वाडा १६ कार्यालय — वाडाको प्रशासनिक केन्द्र।',
    heritageIds: [],
  },
  {
    id: 'gps-siddhi-ganesh',
    routeOrder: 1,
    name: 'Siddhi Ganesh Temple – Sorakhutte',
    nameNe: 'सिद्धि गणेश मन्दिर – सोह्रखुट्टे',
    shortName: 'Siddhi Ganesh',
    shortNameNe: 'सिद्धि गणेश',
    address: 'Naya Bazaar Marg, Sorakhutte, Ward 16, Kathmandu',
    addressNe: 'नयाँबजार मार्ग, सोह्रखुट्टे, वडा १६, काठमाडौं',
    lat: 27.7188696,
    lng: 85.3104511,
    photoFile: 'siddhi-ganesh-photo.jpg',
    shortDescription:
      'Neighbourhood Ganesha shrine at Sorakhutte marking GPS Stop 1. Koncha Dyo is discovered nearby within this area.',
    shortDescriptionNe:
      'वडा १६ यात्राको जीपीएस गन्तव्य १ सोह्रखुट्टेस्थित सिद्धि गणेश मन्दिर। कोन्चा द्यो पनि यसै क्षेत्रभित्र पर्दछ।',
    heritageIds: ['siddhi-ganesh', 'koncha-dyo'],
  },
  {
    id: 'gps-koncha-dyo',
    routeOrder: 2,
    name: 'Koncha Dyo – Sorakhutte',
    nameNe: 'कोंचा द्यो – सोह्रखुट्टे',
    shortName: 'Koncha Dyo',
    shortNameNe: 'कोंचा द्यो',
    address: 'Sorakhutte, near Siddhi Ganesh Temple, Ward 16, Kathmandu',
    addressNe: 'सोह्रखुट्टे, सिद्धि गणेश मन्दिर नजिक,çilik',
    lat: 27.71990,
    lng: 85.31060,
    photoFile: 'koncha-dyo-photo.jpg',
    shortDescription:
      'Upper courtyard shrine reached by side stairs above Siddhi Ganesh; associated in local tradition with alcohol offerings and married couples.',
    shortDescriptionNe:
      'सिद्धि गणेशमाथिको सिँढीबाट जाने माथिल्लो आँगनको मन्दिर; स्थानीय परम्पराअनुसार रक्सी अर्पण र विबाहित दम्पतीहरूसँग जोडिएको मानिन्छ।',
    heritageIds: ['koncha-dyo'],
  },
  {
    id: 'gps-mhepi-ajima',
    routeOrder: 4,
    name: 'Mhepi Ajima – Mhepi Mandir',
    nameNe: 'म्हेपी अजिमा – म्हेपी मन्दिर',
    shortName: 'Mhepi Ajima',
    shortNameNe: 'म्हेपी अजिमा',
    address: 'Mhepi Marg, Ward 16, Kathmandu',
    addressNe: 'म्हेपी मार्ग, वडा १६, काठमाडौं',
    lat: 27.7274733,
    lng: 85.3085223,
    photoFile: 'mhepi-ajima-photo.jpg',
    shortDescription:
      'Sacred hilltop mother-goddess temple reflecting Newar Hindu and Buddhist traditions and the annual khat jatra.',
    shortDescriptionNe:
      'हिन्दू र बौद्ध नेवार परम्पराको संगम तथा वार्षिक खट जात्रा हुने पवित्र म्हेपी अजिमा मन्दिर।',
    heritageIds: ['mhepi-ajima'],
  },
  {
    id: 'gps-balaju-22-dhara',
    routeOrder: 5,
    name: 'Balaju 22 Dhara – Baisdhara',
    nameNe: 'बालाजु २२ धारा – बाइसधारा',
    shortName: 'Balaju 22 Dhara',
    shortNameNe: 'बालाजु २२ धारा',
    address: 'Baisdhara Park, Balaju, Ward 16, Kathmandu',
    addressNe: 'बाइसधारा उद्यान, बालाजु, वडा १६, काठमाडौं',
    lat: 27.7338701,
    lng: 85.3022279,
    photoFile: 'balaju-22-dhara-photo.jpg',
    shortDescription:
      'Historic 22 stone spouts from the late Malla and early Shah periods. Pyatho Ajima (Sitalamai) rests within this complex.',
    shortDescriptionNe:
      'ऐतिहासिक २२ ढुङ्गेधारा र बाइसधारा मेला लाग्ने स्थल। प्याथो अजिमा (शीतलामाई) यसै परिसरभित्र पर्दछ।',
    heritageIds: ['balaju-22-dhara', 'sitala-ajima'],
  },
  {
    id: 'gps-nanak-math',
    routeOrder: 3,
    name: 'Nanak Math – Nayabazar / Balaju',
    nameNe: 'नानक मठ – नयाँबजार / बालाजु',
    shortName: 'Nanak Math',
    shortNameNe: 'नानक मठ',
    address: 'Nayabazar / Balaju, Ward 16, Kathmandu',
    addressNe: 'नयाँबजार / बालाजु, वडा १६, काठमाडौं',
    lat: 27.7257958,
    lng: 85.306675,
    photoFile: 'nanak-math-photo.jpg',
    shortDescription:
      'Historic Sikh and Udasi heritage sanctuary commemorating Guru Nanak Dev’s visit to Nepal.',
    shortDescriptionNe:
      'गुरु नानक देवको नेपाल भ्रमणसँग सम्बन्धित ऐतिहासिक सिख तथा उदासी आस्थाको पवित्र स्थल।',
    heritageIds: ['guru-nanak-math'],
  },
  {
    id: 'gps-pyatho-ajima',
    routeOrder: 6,
    name: 'Pyatho Ajima – Sitalamai (Baisdhara)',
    nameNe: 'प्याथो अजिमा – शीतलामाई (बाइसधारा)',
    shortName: 'Pyatho Ajima',
    shortNameNe: 'प्याथो अजिमा',
    address: 'Baisdhara complex, Balaju, Ward 16, Kathmandu',
    addressNe: 'बाइसधारा परिसर, बालाजु, वाडा १६, काठमाडौं',
    lat: 27.73395,
    lng: 85.30235,
    photoFile: 'sitalamai-photo.jpg',
    shortDescription:
      'Sitalamai shrine inside the Balaju Baisdhara complex, honoured during the annual Lhuti Punhi Mela for protection of children.',
    shortDescriptionNe:
      'बालाजु बाइसधारा परिसरभित्रको शीतलामाई मन्दिर; ल्हुति पुन्ही मेलामा बालबालिकाको सुरक्षाका लागि सम्मानित।',
    heritageIds: ['sitala-ajima'],
  },
];
