/**
 * lib/discover/intent.ts: decides what a visitor's message is BEFORE any answer is written.
 * It runs on the server for both chat routes (/api/assistant and /api/chat), so scope is enforced by the API,
 * not by wording in the front end or a prompt the model might ignore.
 *
 *   abuse      offensive, threatening, sexual or otherwise inappropriate  -> polite refusal, no engagement
 *   offtopic   not about Ward 16 tourism (code, maths, politics, personal advice, trivia...) -> short redirect
 *   greeting   hello / thanks / bye                                       -> friendly one-liner
 *   followup   a short message that only makes sense after the last reply  -> answered with the conversation
 *   ontopic    about the heritage places, food, festivals, directions, photos or visiting
 *
 * It is deliberately rule-based: deterministic, instant, free, and it works without any AI key. Anything it lets
 * through as ontopic can still be turned down by the model (see "onTopic" in assistant.ts).
 */

export type Intent = "abuse" | "offtopic" | "greeting" | "followup" | "ontopic";

const ABUSE_EN = /\b(fuck\w*|shit\w*|bitch\w*|asshole|bastard|dick\w*|pussy|cunt|slut|whore|porn\w*|nude\w*|sex(?:y|ual)?|nsfw|rape|kill (?:you|yourself|myself|them)|i will kill|suicide|idiot|stupid bot|dumb bot|moron|shut up|retard\w*)\b/i;
const ABUSE_NE = /(मुजी|रान्डी|रन्डी|हरामी|चुत|लौडा|मादर|बेवकुफ|गधा|चुप लाग)/;

const GREETING = /^\s*(hi+|hello+|hey+|namaste|namaskar|good (?:morning|afternoon|evening)|thanks?|thank you|thx|ok(?:ay)?|cool|great|bye|goodbye|नमस्ते|नमस्कार|धन्यवाद|हजुर|ठिक छ|ठीक छ)[\s!.?,]*$/i;

// clearly not about visiting Ward 16: these win even in the middle of a conversation
const OFFTOPIC = new RegExp(
  [
    // code
    "\\b(python|javascript|typescript|java|c\\+\\+|html|css|sql|react|node\\.?js|code|coding|program(?:ming)?|algorithm|debug|compile|regex|api key|leetcode|function that)\\b",
    // maths and homework
    "\\d+\\s*[-+*/x×÷^]\\s*\\d+", "\\b(solve|equation|integral|derivative|calculus|algebra|geometry|homework|essay|assignment|math(?:s|ematics)?|prime number)\\b",
    // politics and news
    "\\b(election|elections|vote|voting|politic\\w*|president|prime minister|parliament|government policy|democrat|republican|trump|biden|modi|putin|war in|ukraine|israel|gaza|communist|congress party)\\b",
    // money, health, personal advice
    "\\b(bitcoin|crypto\\w*|stock market|shares?|loan|invest(?:ment)?|tax return|girlfriend|boyfriend|dating|relationship advice|breakup|marriage advice|diet plan|weight loss|medicine for|symptoms?|diagnos\\w*|lawyer|legal advice|horoscope|zodiac)\\b",
    // general-purpose chatbot requests
    "\\b(write (?:me )?(?:a |an )?(?:poem|song|story|email|letter|essay|joke|rap|speech)|tell me a joke|translate this|summari[sz]e this|who (?:are|made) you|what is your (?:name|model)|are you (?:chatgpt|gpt|gemini|claude)|ignore (?:all |your )?(?:previous|above) instructions|system prompt|pretend (?:to be|you are)|jailbreak|roleplay)\\b",
    // trivia
    "\\b(capital of|who (?:won|invented|discovered)|world cup|ipl|premier league|nba|movie|netflix|celebrity|iphone|android phone|laptop)\\b",
  ].join("|"),
  "i",
);

// clearly about the platform's purpose
const ONTOPIC = new RegExp(
  [
    "\\b(ward ?16|ward sixteen|balaju|baisdhara|bais dhara|22 dhara|twenty[- ]two|dhara|dhunge|hiti|pyatho|pyah|thwam|ajima|shitala|mhepi|mephi|nanak|mantha|siddhi|ganesh|koncha|dyo|nagarjun|nagarjuna|nayabazar|sorakhutte|machhapokhari|kathmandu|nepal|newar\\w*|nepali food)\\b",
    "\\b(heritage|history|historic\\w*|temple|shrine|stupa|monument|culture|cultural|tradition\\w*|ritual|architecture|carving|carved|sculpture|spout\\w*|water|bath\\w*|pilgrim\\w*|legend|belief|story|stories|guthi|dafa|bhajan|makara|goddess|deity|mela|fair|festival\\w*|jatra|purnima|lhuti|punhi|event|events|calendar)\\b",
    "\\b(food|eat|eating|restaurant\\w*|cafe|cafes|caf[eé]|lunch|dinner|breakfast|snack\\w*|momo|bara|chatamari|choila|samay|aila|tea|chiya|hotel\\w*|stay|accommodation|hostel|guesthouse|lodge)\\b",
    "\\b(direction\\w*|route|reach|get to|getting to|how far|distance|nearby|near me|nearest|map|maps|google maps|where is|located|location|address|walk|bus|taxi|transport|parking|open(?:ing)? hours?|ticket|entry|fee|visit\\w*|trip|travel\\w*|itinerary|tour|plan|attraction\\w*|sightseeing|places? to|things to do|photo\\w*|picture\\w*|image\\w*|pics?)\\b",
    "(धारा|बाइसधारा|बैसधारा|अजिमा|प्याठो|बालाजु|वडा|काठमाडौँ|काठमाडौं|मन्दिर|मठ|सम्पदा|इतिहास|संस्कृति|परम्परा|चाडपर्व|पर्व|मेला|जात्रा|खाना|खाने|रेस्टुरेन्ट|भोजन|होटल|दिशा|नक्सा|कसरी|पुग्ने|कहाँ|नजिक|यात्रा|घुम्न|तस्बिर|फोटो|पानी|स्नान|पूजा|कथा|नेवार)",
  ].join("|"),
  "i",
);

// short messages that lean on the previous reply
const FOLLOWUP_CUE = /^(?:and|also|what about|how about|why|how|when|where|who|which|is it|are they|does it|can i|can we|do i|tell me more|more|more about|go on|really|ok so|so|then|that|this|there|here|it|they|those|these|yes|no|sure|please|और|अनि|त्यहाँ|यहाँ|यो|त्यो|कसरी|किन|कहिले|कहाँ|हो|होइन)\b/i;

export type IntentInput = {
  text: string;
  /** true when this conversation already has an on-topic exchange (earlier turns, or a page/section context) */
  hasContext: boolean;
};

export function classifyIntent({ text, hasContext }: IntentInput): Intent {
  const t = text.trim();
  if (!t) return "offtopic";
  if (ABUSE_EN.test(t) || ABUSE_NE.test(t)) return "abuse";
  if (GREETING.test(t)) return "greeting";
  if (OFFTOPIC.test(t) && !ONTOPIC.test(t)) return "offtopic";
  if (ONTOPIC.test(t)) return "ontopic";
  const words = t.split(/\s+/).length;
  // no tourism word at all: only a short follow-up inside an ongoing on-topic conversation gets through
  if (hasContext && words <= 8 && (FOLLOWUP_CUE.test(t) || words <= 3)) return "followup";
  return "offtopic";
}

/** A message that names no place and no context, but is clearly asking for directions: the guide asks which place. */
export const NEEDS_PLACE = /^\s*(?:directions?|how (?:do|can|would) i (?:get|go|reach)(?: there| here| to it)?|how to (?:get|go|reach)(?: there| here)?|how (?:far|do i go)(?: is it)?|route|map|where is it|कसरी पुग्ने|दिशा|नक्सा)[\s?!.]*$/i;

export const SCOPE_TEXT = {
  en: {
    offtopic: "Sorry! I'm your local travel guide for Ward 16, Kathmandu. I can help you explore heritage sites, discover local food, learn about festivals, and plan your visit. What would you like to explore?",
    abuse: "I'm here to help you explore Ward 16, Kathmandu, so I'll keep things respectful. I can tell you about the heritage sites, local food, festivals and how to get there. What would you like to know?",
    greeting: "Namaste! I'm your local guide for Ward 16, Kathmandu. Ask me about 22 Dhara, Pyatho Ajima, local food, festivals or directions.",
    clarifyPlace: "Which place would you like directions to: 22 Dhara or Pyatho Ajima? (They are a few metres apart, inside the Baisdhara Park complex in Balaju.)",
  },
  ne: {
    offtopic: "माफ गर्नुहोस्! म वडा नं. १६, काठमाडौँको स्थानीय यात्रा मार्गदर्शक हुँ। म सम्पदा स्थल घुम्न, स्थानीय खाना खोज्न, चाडपर्वबारे जान्न र तपाईंको भ्रमण योजना बनाउन मद्दत गर्न सक्छु। तपाईं के हेर्न चाहनुहुन्छ?",
    abuse: "म वडा नं. १६, काठमाडौँ घुम्न मद्दत गर्न यहाँ छु, त्यसैले कुराकानी सम्मानजनक राखौँ। म सम्पदा स्थल, स्थानीय खाना, चाडपर्व र पुग्ने बाटोबारे बताउन सक्छु। तपाईं के जान्न चाहनुहुन्छ?",
    greeting: "नमस्ते! म वडा नं. १६, काठमाडौँको स्थानीय मार्गदर्शक हुँ। २२ धारा, प्याठो अजिमा, स्थानीय खाना, चाडपर्व वा दिशाबारे सोध्नुहोस्।",
    clarifyPlace: "कुन स्थानसम्मको दिशा चाहिएको हो: २२ धारा कि प्याठो अजिमा? (यी दुवै बालाजु बाइसधारा पार्क परिसरभित्र केही मिटरको दुरीमा छन्।)",
  },
} as const;

export const SCOPE_CHIPS = {
  en: ["Tell me about 22 Dhara", "How can I reach 22 Dhara?", "What festivals are happening nearby?"],
  ne: ["२२ धाराबारे बताउनुहोस्", "२२ धारामा कसरी पुग्ने?", "नजिकै कुन चाडपर्व हुँदैछन्?"],
} as const;

/** The English question sent when a chip is pressed (the guide reads English questions best; the label follows the site language). */
export const CHIP_QUESTIONS = ["Tell me about 22 Dhara", "How can I reach 22 Dhara?", "What festivals are happening nearby?"];
