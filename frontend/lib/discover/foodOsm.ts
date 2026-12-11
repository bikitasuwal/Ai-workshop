/**
 * lib/discover/foodOsm.ts: food places around Ward 16 heritage sites (22 Dhara, Pyatho Ajima,
 * Siddhi Ganesh Temple, Koncha Dyo, Mhepi Ajima, and Nanak Mantha), taken from OpenStreetMap
 * (Overpass API, amenity = restaurant | cafe | fast_food | food_court, named entries only).
 *
 * This is community-mapped data: it lists names, types and positions, but not ratings, prices or opening
 * hours (shown only where a place has them tagged). Place cards link to Google Maps for live details.
 * Data © OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright
 */

export type FoodPlace = {
  id: string; // OpenStreetMap element id, e.g. n123
  name: string;
  kind: "restaurant" | "cafe" | "fast_food" | "food_court";
  cuisine?: string;
  phone?: string;
  lat: number;
  lng: number;
};

export const OSM_FOOD_SNAPSHOT = "11 December 2026";

export const OSM_FOOD: FoodPlace[] = [
  {
    "id": "n4931969060",
    "name": "Machhapokhari Foodland",
    "kind": "food_court",
    "lat": 27.735953,
    "lng": 85.304802
  },
  {
    "id": "n4931756051",
    "name": "Lumbini Tanduri Dhawa and Bhojanalaya",
    "kind": "restaurant",
    "lat": 27.735927,
    "lng": 85.305149
  },
  {
    "id": "n3766701903",
    "name": "मिर्लुङ होटल",
    "kind": "restaurant",
    "lat": 27.735141,
    "lng": 85.306116
  },
  {
    "id": "n10011219675",
    "name": "Snooker Cafe",
    "kind": "cafe",
    "lat": 27.7355,
    "lng": 85.307678
  },
  {
    "id": "n4931756052",
    "name": "Namaste Lumbini Momo palace",
    "kind": "restaurant",
    "lat": 27.737924,
    "lng": 85.306482
  },
  {
    "id": "n10011219685",
    "name": "फ्रेश टप म म",
    "kind": "restaurant",
    "lat": 27.735478,
    "lng": 85.307884
  },
  {
    "id": "n10011219641",
    "name": "Tashi Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.73638,
    "lng": 85.307962
  },
  {
    "id": "n10011219639",
    "name": "Daju Bhai Sekuwa Sukuti and Tongba Corner",
    "kind": "restaurant",
    "lat": 27.736446,
    "lng": 85.308022
  },
  {
    "id": "n10011219704",
    "name": "Parbat Samjhana Sekuwa and Momo House",
    "kind": "restaurant",
    "lat": 27.735338,
    "lng": 85.308665
  },
  {
    "id": "n10011219617",
    "name": "Dhaulagiri Lumbini Tandoori Restaurant",
    "kind": "restaurant",
    "lat": 27.736976,
    "lng": 85.308479
  },
  {
    "id": "n4167509491",
    "name": "मो: मो र बार्बिक्यु",
    "kind": "restaurant",
    "lat": 27.733236,
    "lng": 85.309295
  },
  {
    "id": "n7037774485",
    "name": "कान्तिपुर ए बी पार्टी प्यालेस",
    "kind": "restaurant",
    "lat": 27.74156,
    "lng": 85.302473
  },
  {
    "id": "n4167607289",
    "name": "Local BBQ",
    "kind": "restaurant",
    "lat": 27.732012,
    "lng": 85.309393
  },
  {
    "id": "n10009346107",
    "name": "Myagdi Bipisa Khaja Ghar",
    "kind": "restaurant",
    "phone": "9860471107",
    "lat": 27.736605,
    "lng": 85.309679
  },
  {
    "id": "n10009346090",
    "name": "Ilam Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.73665,
    "lng": 85.309803
  },
  {
    "id": "n10009346096",
    "name": "Phupu Bhadaini Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.7366,
    "lng": 85.310076
  },
  {
    "id": "n10009476891",
    "name": "Gulmi Guest House",
    "kind": "restaurant",
    "lat": 27.735281,
    "lng": 85.310478
  },
  {
    "id": "n10009346097",
    "name": "Baglung Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.736563,
    "lng": 85.310254
  },
  {
    "id": "n10009476886",
    "name": "स्टेशन क्याफे",
    "kind": "restaurant",
    "lat": 27.735579,
    "lng": 85.310511
  },
  {
    "id": "n10009601884",
    "name": "Kumari Guest House",
    "kind": "restaurant",
    "lat": 27.735308,
    "lng": 85.310577
  },
  {
    "id": "n10009476887",
    "name": "Yellow Pepper Restraunt & Bhansaghar",
    "kind": "restaurant",
    "lat": 27.73559,
    "lng": 85.31054
  },
  {
    "id": "n10009601885",
    "name": "ह्यारी पोर्टर ग्येस्ट हाउस",
    "kind": "restaurant",
    "lat": 27.735337,
    "lng": 85.310583
  },
  {
    "id": "n10009601887",
    "name": "Purbeli Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.735439,
    "lng": 85.310593
  },
  {
    "id": "n10009346098",
    "name": "Rolpali",
    "kind": "restaurant",
    "lat": 27.736511,
    "lng": 85.310354
  },
  {
    "id": "n10009601889",
    "name": "Siddhartha Restaraunt",
    "kind": "restaurant",
    "lat": 27.735495,
    "lng": 85.310618
  },
  {
    "id": "n10009346099",
    "name": "Pachthar Syarumba Gest House",
    "kind": "restaurant",
    "lat": 27.736492,
    "lng": 85.310415
  },
  {
    "id": "n10009601894",
    "name": "Puthan Phopli Guest House",
    "kind": "restaurant",
    "lat": 27.735626,
    "lng": 85.310691
  },
  {
    "id": "n10009346110",
    "name": "Hamro Junction Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.736282,
    "lng": 85.310569
  },
  {
    "id": "n10009601896",
    "name": "Choice Thakali Bhansa Ghar",
    "kind": "restaurant",
    "lat": 27.73568,
    "lng": 85.310711
  },
  {
    "id": "n10009476876",
    "name": "मिलिजुली गेस्ट हाउस",
    "kind": "restaurant",
    "lat": 27.736074,
    "lng": 85.310678
  },
  {
    "id": "n10009601904",
    "name": "Las Kush Newari Restaurant",
    "kind": "restaurant",
    "lat": 27.735938,
    "lng": 85.310818
  },
  {
    "id": "n10009476873",
    "name": "मोमो सेन्टर",
    "kind": "restaurant",
    "lat": 27.736198,
    "lng": 85.310784
  },
  {
    "id": "n10009601911",
    "name": "Rapti Top Choice Guest House And Restaraunt",
    "kind": "restaurant",
    "lat": 27.736173,
    "lng": 85.31095
  },
  {
    "id": "n10011751906",
    "name": "A One MoMo Center",
    "kind": "restaurant",
    "lat": 27.736482,
    "lng": 85.311035
  },
  {
    "id": "n10009628519",
    "name": "CFC Cafe",
    "kind": "restaurant",
    "phone": "014361907",
    "lat": 27.736299,
    "lng": 85.311185
  },
  {
    "id": "n9404115380",
    "name": "JG Burger House",
    "kind": "restaurant",
    "lat": 27.738648,
    "lng": 85.31021
  },
  {
    "id": "n10011755625",
    "name": "Myagdi Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.73641,
    "lng": 85.311237
  },
  {
    "id": "n10011751897",
    "name": "Spicy Laphing & Noodles",
    "kind": "restaurant",
    "lat": 27.736822,
    "lng": 85.311165
  },
  {
    "id": "n10011755627",
    "name": "Sindhupalchok Khaja Ghar",
    "kind": "restaurant",
    "phone": "9841028512",
    "lat": 27.736381,
    "lng": 85.311338
  },
  {
    "id": "n10011751914",
    "name": "सुभकामना खजा घर",
    "kind": "restaurant",
    "lat": 27.736888,
    "lng": 85.31129
  },
  {
    "id": "n10011751909",
    "name": "P. and P. Fruit And Juice Shop",
    "kind": "fast_food",
    "cuisine": "juice",
    "phone": "9849836529",
    "lat": 27.736999,
    "lng": 85.311359
  },
  {
    "id": "n10009628528",
    "name": "HD Holiday Guest House And Restaurnt",
    "kind": "restaurant",
    "lat": 27.736208,
    "lng": 85.311733
  },
  {
    "id": "n10009628529",
    "name": "Lumbini Dhaulagiri Kalinchok Guest House",
    "kind": "restaurant",
    "lat": 27.736197,
    "lng": 85.311802
  },
  {
    "id": "n10009628531",
    "name": "Myagdi Chhantyal Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.736179,
    "lng": 85.311851
  },
  {
    "id": "n10011950819",
    "name": "Gorkha Garden Guest House",
    "kind": "restaurant",
    "lat": 27.735962,
    "lng": 85.311924
  },
  {
    "id": "n10011950820",
    "name": "S^3 Guest House And Restarunt",
    "kind": "restaurant",
    "lat": 27.735945,
    "lng": 85.311934
  },
  {
    "id": "n10012154571",
    "name": "Myagdi Hotel Radhunga",
    "kind": "restaurant",
    "lat": 27.73544,
    "lng": 85.312114
  },
  {
    "id": "n10012154572",
    "name": "R Cafe & Fast Food",
    "kind": "restaurant",
    "lat": 27.735416,
    "lng": 85.312121
  },
  {
    "id": "n10012154573",
    "name": "Gulmi Kali Gandaki Guest House",
    "kind": "restaurant",
    "phone": "01-4381867",
    "lat": 27.735353,
    "lng": 85.312162
  },
  {
    "id": "n10012154583",
    "name": "Myagdi Sada Khana",
    "kind": "restaurant",
    "lat": 27.735953,
    "lng": 85.312111
  },
  {
    "id": "n10012154584",
    "name": "Kamana Hodel And Lodge",
    "kind": "restaurant",
    "lat": 27.735917,
    "lng": 85.312122
  },
  {
    "id": "n10011873428",
    "name": "Bhumika Guest House",
    "kind": "restaurant",
    "phone": "9803335363",
    "lat": 27.736203,
    "lng": 85.312067
  },
  {
    "id": "n10012154595",
    "name": "New Salyani Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.736139,
    "lng": 85.312365
  },
  {
    "id": "n10011873431",
    "name": "Myagdi Baglung Purano Cutting Tatha Sekwa Corner",
    "kind": "restaurant",
    "lat": 27.736207,
    "lng": 85.312414
  },
  {
    "id": "n10012154598",
    "name": "Hotel Rupakot",
    "kind": "restaurant",
    "lat": 27.736148,
    "lng": 85.312464
  },
  {
    "id": "n10011873433",
    "name": "palpali Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.736188,
    "lng": 85.312551
  },
  {
    "id": "n4284141385",
    "name": "TFC Momo House",
    "kind": "restaurant",
    "lat": 27.72367,
    "lng": 85.306772
  },
  {
    "id": "n2002501568",
    "name": "Namaste Tandoori &Sekuwa Corner",
    "kind": "fast_food",
    "lat": 27.734623,
    "lng": 85.315067
  },
  {
    "id": "n2002501577",
    "name": "Silo Family Restaurant",
    "kind": "restaurant",
    "lat": 27.734648,
    "lng": 85.315297
  },
  {
    "id": "n5147935512",
    "name": "Donpo restaurant",
    "kind": "restaurant",
    "lat": 27.723583,
    "lng": 85.308304
  },
  {
    "id": "n6267292885",
    "name": "साकुरा रेस्टुरेन्ट",
    "kind": "restaurant",
    "cuisine": "sausage, burger, noodles, american",
    "phone": "9862457598",
    "lat": 27.728977,
    "lng": 85.314778
  },
  {
    "id": "n4924452525",
    "name": "Mjheri Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.733865,
    "lng": 85.316174
  },
  {
    "id": "n4924452318",
    "name": "Lumbini Khaja Ghar",
    "kind": "restaurant",
    "lat": 27.733595,
    "lng": 85.316205
  },
  {
    "id": "n9528660623",
    "name": "गोरखा रोधी घर",
    "kind": "restaurant",
    "lat": 27.735368,
    "lng": 85.316201
  },
  {
    "id": "n1399507907",
    "name": "Cuppas Cafe",
    "kind": "cafe",
    "cuisine": "coffee",
    "lat": 27.723191,
    "lng": 85.293966
  },
  {
    "id": "n5094291072",
    "name": "Samrat garden restaurant",
    "kind": "restaurant",
    "lat": 27.728161,
    "lng": 85.314889
  },
  {
    "id": "n4293342628",
    "name": "Family Cafe",
    "kind": "restaurant",
    "lat": 27.726861,
    "lng": 85.314175
  },
  {
    "id": "n5808956853",
    "name": "Delicious Food Cafe",
    "kind": "restaurant",
    "lat": 27.730458,
    "lng": 85.287001
  },
  {
    "id": "n5094291071",
    "name": "doban resturants",
    "kind": "cafe",
    "lat": 27.727997,
    "lng": 85.314995
  },
  {
    "id": "n708987886",
    "name": "Delima Garden",
    "kind": "restaurant",
    "cuisine": "regional",
    "lat": 27.715374,
    "lng": 85.309771
  },
  {
    "id": "n1349658488",
    "name": "मोमो स्टार",
    "kind": "restaurant",
    "lat": 27.716006,
    "lng": 85.311386
  },
  {
    "id": "n1349658498",
    "name": "मोमोटारु रेस्टुरेन्ट",
    "kind": "restaurant",
    "cuisine": "japanese",
    "phone": "+977 4417670",
    "lat": 27.716211,
    "lng": 85.311681
  },
  {
    "id": "n1349697691",
    "name": "Nepal fastfood",
    "kind": "fast_food",
    "cuisine": "sandwich",
    "lat": 27.715487,
    "lng": 85.311379
  },
  {
    "id": "n1349697710",
    "name": "निर्मला",
    "kind": "cafe",
    "lat": 27.716135,
    "lng": 85.30995
  },
  {
    "id": "n1964972218",
    "name": "Bajeko Sekuwa",
    "kind": "restaurant",
    "lat": 27.719563,
    "lng": 85.309069
  },
  {
    "id": "n2085898921",
    "name": "B.K's Place",
    "kind": "fast_food",
    "lat": 27.716531,
    "lng": 85.310525
  },
  {
    "id": "n2127154507",
    "name": "Tass & Sekuwa Mahal (Chitwan's)",
    "kind": "restaurant",
    "lat": 27.71878,
    "lng": 85.308269
  },
  {
    "id": "n2127168040",
    "name": "न्यू एभरेष्ट मःमः सेन्टर",
    "kind": "restaurant",
    "cuisine": "local",
    "lat": 27.718374,
    "lng": 85.31117
  },
  {
    "id": "n2127192048",
    "name": "unplugged restro & bar",
    "kind": "restaurant",
    "lat": 27.717939,
    "lng": 85.306782
  },
  {
    "id": "n2584754046",
    "name": "Moon light",
    "kind": "restaurant",
    "cuisine": "regional",
    "lat": 27.716962,
    "lng": 85.308037
  },
  {
    "id": "n3092671527",
    "name": "Besmullah",
    "kind": "cafe",
    "lat": 27.71744,
    "lng": 85.312282
  },
  {
    "id": "n3365537206",
    "name": "The Ship",
    "kind": "restaurant",
    "lat": 27.717212,
    "lng": 85.312987
  },
  {
    "id": "n3439270857",
    "name": "Black Olives",
    "kind": "restaurant",
    "cuisine": "regional;european",
    "lat": 27.7172,
    "lng": 85.310194
  },
  {
    "id": "n3439274069",
    "name": "म्याकडोनाल्ड रेस्टुरेन्ट",
    "kind": "restaurant",
    "cuisine": "nepaleese",
    "lat": 27.716508,
    "lng": 85.311578
  },
  {
    "id": "n3477018027",
    "name": "Places",
    "kind": "restaurant",
    "cuisine": "breakfast;american;international;local;pancake;asian",
    "lat": 27.715732,
    "lng": 85.30924
  },
  {
    "id": "n3560223529",
    "name": "चटामरि छें",
    "kind": "restaurant",
    "cuisine": "Newari_Food",
    "lat": 27.718449,
    "lng": 85.312398
  },
  {
    "id": "n3751765601",
    "name": "रीफ रेस्टुरेन्ट र लाउन्ज बार",
    "kind": "restaurant",
    "cuisine": "Continental,",
    "lat": 27.716568,
    "lng": 85.311944
  },
  {
    "id": "n3856047839",
    "name": "Cookie Walla",
    "kind": "restaurant",
    "cuisine": "ice_cream",
    "lat": 27.716136,
    "lng": 85.310248
  },
  {
    "id": "n4294385095",
    "name": "Crazy burger",
    "kind": "restaurant",
    "cuisine": "american;hot_dog;italian",
    "lat": 27.715843,
    "lng": 85.310506
  },
  {
    "id": "n4363030844",
    "name": "Bamboo Club",
    "kind": "restaurant",
    "lat": 27.716759,
    "lng": 85.31026
  },
  {
    "id": "n4364127053",
    "name": "Thamel Restaurant",
    "kind": "restaurant",
    "lat": 27.717878,
    "lng": 85.310091
  },
  {
    "id": "n4430995991",
    "name": "Falful Chowk",
    "kind": "restaurant",
    "lat": 27.719216,
    "lng": 85.30696
  },
  {
    "id": "n4543448689",
    "name": "गुस्टो इटालियानो रेस्ट्रो र बार",
    "kind": "restaurant",
    "lat": 27.715996,
    "lng": 85.310311
  },
  {
    "id": "n4686906805",
    "name": "थकाली भान्सा घर",
    "kind": "restaurant",
    "lat": 27.716767,
    "lng": 85.310128
  },
  {
    "id": "n4686989695",
    "name": "मिराज क्याफे र बेकरी",
    "kind": "cafe",
    "cuisine": "breakfast;coffee_shop;noodles;pancake;tea",
    "lat": 27.718679,
    "lng": 85.311913
  },
  {
    "id": "n4690227189",
    "name": "La Bella Cafe",
    "kind": "restaurant",
    "lat": 27.715391,
    "lng": 85.31033
  },
  {
    "id": "n4731782221",
    "name": "Friends",
    "kind": "restaurant",
    "phone": "01-4700063",
    "lat": 27.715299,
    "lng": 85.310818
  },
  {
    "id": "n4767787528",
    "name": "कौशी",
    "kind": "restaurant",
    "lat": 27.715892,
    "lng": 85.309652
  },
  {
    "id": "n4771209718",
    "name": "Lakha Chhen",
    "kind": "fast_food",
    "lat": 27.719193,
    "lng": 85.309681
  },
  {
    "id": "n4776041621",
    "name": "थमेल डोनर केबाब",
    "kind": "restaurant",
    "lat": 27.71738,
    "lng": 85.310239
  },
  {
    "id": "n4915476486",
    "name": "Avataar Cafe",
    "kind": "restaurant",
    "cuisine": "indian",
    "lat": 27.716904,
    "lng": 85.309786
  },
  {
    "id": "n4963053321",
    "name": "Vegetarian cheap restaurant",
    "kind": "restaurant",
    "lat": 27.717795,
    "lng": 85.309346
  },
  {
    "id": "n5094137122",
    "name": "बार बार ब्ल्याक सिप",
    "kind": "restaurant",
    "phone": "+977 1 4700413",
    "lat": 27.715879,
    "lng": 85.309584
  },
  {
    "id": "n5174340121",
    "name": "कफी र शाकाहारी खाना",
    "kind": "restaurant",
    "lat": 27.717685,
    "lng": 85.309405
  },
  {
    "id": "n5234210522",
    "name": "मोमो सेन्टर",
    "kind": "restaurant",
    "lat": 27.719368,
    "lng": 85.312527
  },
  {
    "id": "n5406526021",
    "name": "नमस्ते फूड कर्नर",
    "kind": "restaurant",
    "lat": 27.715869,
    "lng": 85.308534
  },
  {
    "id": "n5477269721",
    "name": "डी-राम्रो फ्राइड चिकन",
    "kind": "fast_food",
    "cuisine": "chicken;noodles",
    "lat": 27.716004,
    "lng": 85.310209
  },
  {
    "id": "n5545531134",
    "name": "बी. पी. एन पिज्जा हाउस",
    "kind": "restaurant",
    "cuisine": "italian_pizza",
    "phone": "9869531333",
    "lat": 27.718746,
    "lng": 85.312213
  },
  {
    "id": "n5736645521",
    "name": "ठमेल डोनर कबाब",
    "kind": "restaurant",
    "lat": 27.71748,
    "lng": 85.310269
  },
  {
    "id": "n5933556793",
    "name": "Street Momos",
    "kind": "fast_food",
    "lat": 27.715632,
    "lng": 85.310432
  },
  {
    "id": "n5963249286",
    "name": "काठमाडौं ग्रिल रेस्टुरेन्ट",
    "kind": "restaurant",
    "lat": 27.718829,
    "lng": 85.312308
  },
  {
    "id": "n6002015504",
    "name": "मोमोस र अरू धेरै",
    "kind": "restaurant",
    "lat": 27.719815,
    "lng": 85.312583
  },
  {
    "id": "n6021113417",
    "name": "Surya Dev Mithai Pasal",
    "kind": "fast_food",
    "lat": 27.71918,
    "lng": 85.309509
  },
  {
    "id": "n6024633385",
    "name": "स्यानको",
    "kind": "cafe",
    "lat": 27.718054,
    "lng": 85.312456
  },
  {
    "id": "n6031122716",
    "name": "Ink Link Tattoo;The Kathmandu Kitchen",
    "kind": "restaurant",
    "phone": "4413355",
    "lat": 27.715677,
    "lng": 85.311501
  },
  {
    "id": "n6041868688",
    "name": "Dalai la",
    "kind": "restaurant",
    "lat": 27.716414,
    "lng": 85.30991
  },
  {
    "id": "n6085430985",
    "name": "Tokyo Izakaya",
    "kind": "restaurant",
    "lat": 27.715721,
    "lng": 85.311276
  },
  {
    "id": "n6292879485",
    "name": "भिल्ला एभरेस्ट कोरियाली रेस्टुरेन्ट",
    "kind": "restaurant",
    "lat": 27.717067,
    "lng": 85.313053
  },
  {
    "id": "n6342532344",
    "name": "हिमालयन ब्रु कफी",
    "kind": "cafe",
    "lat": 27.718273,
    "lng": 85.311853
  },
  {
    "id": "n6487188985",
    "name": "Northfield Café and bar",
    "kind": "restaurant",
    "cuisine": "indian;mexican;american",
    "lat": 27.715526,
    "lng": 85.30996
  },
  {
    "id": "n6536357485",
    "name": "मेन्जसँग कफी",
    "kind": "cafe",
    "lat": 27.715509,
    "lng": 85.309197
  },
  {
    "id": "n6740120723",
    "name": "Himali Farmers Kitchen",
    "kind": "restaurant",
    "lat": 27.715966,
    "lng": 85.310384
  },
  {
    "id": "n6934577585",
    "name": "प्रेमपूर्ण हृदय शाकाहारी रेस्टुरेन्ट",
    "kind": "restaurant",
    "lat": 27.716842,
    "lng": 85.309766
  },
  {
    "id": "n7001390285",
    "name": "French Creperie & Bar",
    "kind": "restaurant",
    "cuisine": "breakfast;pancake;french;savory_pancakes",
    "lat": 27.715359,
    "lng": 85.310105
  },
  {
    "id": "n8401530596",
    "name": "घाँसकोट क्याफे र बार",
    "kind": "restaurant",
    "cuisine": "regional;international",
    "phone": "9841225722",
    "lat": 27.715808,
    "lng": 85.309551
  },
  {
    "id": "n8695693424",
    "name": "सगरमाथा शेर्पा रेष्टुरेन्ट",
    "kind": "restaurant",
    "lat": 27.716012,
    "lng": 85.312747
  },
  {
    "id": "n8696390254",
    "name": "Cafe Cacao",
    "kind": "cafe",
    "lat": 27.71746,
    "lng": 85.311815
  },
  {
    "id": "n8696390256",
    "name": "Thamel House Restaurant",
    "kind": "restaurant",
    "lat": 27.71704,
    "lng": 85.311721
  },
  {
    "id": "n9662688967",
    "name": "Czech Pub",
    "kind": "restaurant",
    "cuisine": "regional;czech",
    "phone": "+977 985-1056107",
    "lat": 27.717268,
    "lng": 85.310224
  },
  {
    "id": "n10252895009",
    "name": "स्थानीय रेस्ट्रो र बार",
    "kind": "restaurant",
    "cuisine": "local",
    "phone": "+977 9813415777",
    "lat": 27.715809,
    "lng": 85.309567
  },
  {
    "id": "n10799443216",
    "name": "लाफिङ सेन्टर र मंगोलियन हाउस",
    "kind": "restaurant",
    "phone": "+9779851115790",
    "lat": 27.718898,
    "lng": 85.306657
  },
  {
    "id": "n11019621907",
    "name": "Shenature Cafe",
    "kind": "cafe",
    "phone": "+977 985-1255281",
    "lat": 27.716157,
    "lng": 85.313068
  },
  {
    "id": "n11116182551",
    "name": "Aniyor vegetarian and vegan restaurant",
    "kind": "restaurant",
    "lat": 27.717764,
    "lng": 85.311975
  },
  {
    "id": "n11257674772",
    "name": "Coffee & Bites",
    "kind": "cafe",
    "cuisine": "coffee_shop",
    "lat": 27.716259,
    "lng": 85.310736
  },
  {
    "id": "n11804484770",
    "name": "Nectar Carpe Diem lounge and bakery",
    "kind": "restaurant",
    "phone": "+9779803068006",
    "lat": 27.717245,
    "lng": 85.307971
  },
  {
    "id": "n12266045501",
    "name": "Fire Pizza",
    "kind": "restaurant",
    "lat": 27.715563,
    "lng": 85.30921
  },
  {
    "id": "n12328192832",
    "name": "The Best kathmandu Kitchen",
    "kind": "restaurant",
    "cuisine": "multi_cusine;local;indian;nepalese",
    "phone": "+977-01-4513355",
    "lat": 27.715657,
    "lng": 85.311503
  },
  {
    "id": "n12675767201",
    "name": "Kathmandu Grill",
    "kind": "restaurant",
    "lat": 27.716397,
    "lng": 85.309975
  },
  {
    "id": "n12681210401",
    "name": "Elegant Café & Restaurant",
    "kind": "restaurant",
    "lat": 27.717387,
    "lng": 85.309244
  },
  {
    "id": "n12715278801",
    "name": "Club House Restaurant and Bar",
    "kind": "restaurant",
    "lat": 27.716351,
    "lng": 85.312596
  },
  {
    "id": "n12734108101",
    "name": "Green Villy Restaurant",
    "kind": "restaurant",
    "lat": 27.716482,
    "lng": 85.308737
  },
  {
    "id": "n13301386974",
    "name": "Fresh Food Home",
    "kind": "restaurant",
    "lat": 27.717732,
    "lng": 85.309238
  },
  {
    "id": "n13306126104",
    "name": "T's Your Palate",
    "kind": "restaurant",
    "lat": 27.716736,
    "lng": 85.309756
  },
  {
    "id": "n13312729701",
    "name": "Kutee Restaurant & Bar",
    "kind": "restaurant",
    "lat": 27.717102,
    "lng": 85.310316
  },
  {
    "id": "n13392819801",
    "name": "Chef Knife Restaurant",
    "kind": "restaurant",
    "lat": 27.715789,
    "lng": 85.308496
  },
  {
    "id": "n13511216401",
    "name": "SHERPA BARISTA THAMEL",
    "kind": "restaurant",
    "phone": "9802377055",
    "lat": 27.716277,
    "lng": 85.312627
  },
  {
    "id": "n13580561501",
    "name": "Smashing Burger",
    "kind": "fast_food",
    "lat": 27.717323,
    "lng": 85.311637
  },
  {
    "id": "n13854903601",
    "name": "The twist grill",
    "kind": "fast_food",
    "lat": 27.718131,
    "lng": 85.309746
  },
  {
    "id": "w206081017",
    "name": "Krua Thai Restaurant",
    "kind": "restaurant",
    "lat": 27.716784,
    "lng": 85.310319
  },
  {
    "id": "w208509600",
    "name": "Ace Food Cafe",
    "kind": "cafe",
    "cuisine": "regional,_thakali_set, newari khaja",
    "phone": "+9779847620285",
    "lat": 27.733023,
    "lng": 85.305783
  },
  {
    "id": "w517827501",
    "name": "HipHop Food Garage",
    "kind": "restaurant",
    "lat": 27.730327,
    "lng": 85.314966
  },
  {
    "id": "w904211554",
    "name": "Rukameli Malla Hotel",
    "kind": "restaurant",
    "phone": "9864367070",
    "lat": 27.729595,
    "lng": 85.310512
  },
  {
    "id": "w907015100",
    "name": "Ascol canteen",
    "kind": "fast_food",
    "cuisine": "chowmein;nepali_typical_food;samosa;tea",
    "lat": 27.717972,
    "lng": 85.313214
  }
];
