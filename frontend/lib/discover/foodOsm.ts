/**
 * lib/discover/foodOsm.ts: food places around Balaju Baisdhara (22 Dhara and Pyatho Ajima), taken from
 * OpenStreetMap on 2026-11-21 (Overpass API, amenity = restaurant | cafe | fast_food | food_court,
 * within 1.5 km of 22 Dhara, named entries only).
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

export const OSM_FOOD_SNAPSHOT = "21 November 2026";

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
  }
];
