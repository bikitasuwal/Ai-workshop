export type BilingualText = { en: string; ne: string };

export type HeritageSection = {
  heading: BilingualText;
  paragraphs: BilingualText[];
};

export type HeritageVideo = {
  src: string;
  poster?: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  title: BilingualText;
  caption: BilingualText;
};

export type AdditionalHeritageSite = {
  videos?: string[];
  slug: string;
  name: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  intro: BilingualText;
  video?: HeritageVideo;
  sections: HeritageSection[];
  facts: { question: BilingualText; answer: BilingualText }[];
  next?: { href: string; name: BilingualText; hero: string };
};

export const ADDITIONAL_HERITAGE_SITES: AdditionalHeritageSite[] = [
  {
    slug: "siddhi-ganesh",
    next: { href: "/mhepi-ajima", hero: "/images/map/mhepi-ajima-photo.jpg", name: { en: "Mhepi Ajima", ne: "म्हेपी अजिमा" } },

    videos: ["/videos/siddhi-ganesh-1.mp4", "/videos/siddhi-ganesh-2.mp4"],
    name: { en: "Siddhi Ganesh Temple", ne: "सिद्धि गणेश मन्दिर" },
    title: {
      en: "Siddhi Ganesh Temple, a Living Heritage Site in Balaju",
      ne: "सिद्धि गणेश मन्दिर, बालाजुको जीवन्त सम्पदा स्थल",
    },
    subtitle: {
      en: "Discover the history, religious traditions and community heritage of Siddhi Ganesh Temple.",
      ne: "सिद्धि गणेश मन्दिरको इतिहास, धार्मिक परम्परा तथा सामुदायिक सम्पदाबारे जानकारी लिनुहोस्।",
    },
    intro: {
      en: "Siddhi Ganesh Temple is a Hindu place of worship located in the Sallaghari area of Balaju, within Ward No. 16 of Kathmandu Metropolitan City, Nepal. Dedicated to Lord Ganesh, the temple serves as a centre for worship, traditional observances and community gatherings.",
      ne: "सिद्धि गणेश मन्दिर नेपालको काठमाडौँ महानगरपालिका वडा नं. १६ अन्तर्गत बालाजुको सल्लाघारी क्षेत्रमा अवस्थित हिन्दू धार्मिक स्थल हो। भगवान् गणेशलाई समर्पित यस मन्दिर स्थानीय पूजा, परम्परागत धार्मिक अनुष्ठान तथा सामुदायिक भेलाको केन्द्रका रूपमा रहेको छ।",
    },
    video: {
      src: "/videos/siddhi-ganesh.mp4",
      width: 464,
      height: 832,
      fit: "contain",
      title: { en: "Siddhi Ganesh Temple", ne: "सिद्धि गणेश मन्दिर" },
      caption: {
        en: "A short video from Siddhi Ganesh Temple in Balaju.",
        ne: "बालाजुस्थित सिद्धि गणेश मन्दिरको छोटो भिडियो।",
      },
    },
    sections: [
      {
        heading: { en: "Historical Background", ne: "ऐतिहासिक पृष्ठभूमि" },
        paragraphs: [
          {
            en: "The precise date of the temple's establishment has not been independently established. According to local oral accounts, the temple may have originated during the reign of King Pratap Malla (1641–1674). Some accounts associate its establishment with the historical period of Rani Pokhari, although this connection has not been confirmed through dated inscriptions or archival evidence.",
            ne: "यस मन्दिरको स्थापना भएको ठ्याक्कै मिति स्वतन्त्र रूपमा पुष्टि भएको छैन। स्थानीय मौखिक कथनअनुसार यसको स्थापना राजा प्रताप मल्लको शासनकाल (१६४१–१६७४) मा भएको हुन सक्ने विश्वास गरिन्छ। केही कथनले यसको स्थापनालाई रानीपोखरी निर्माण भएको ऐतिहासिक समयसँग जोड्छन्, तर यस सम्बन्धलाई पुष्टि गर्ने मिति उल्लेखित अभिलेख वा ऐतिहासिक प्रमाण हालसम्म उपलब्ध छैनन्।",
          },
          {
            en: "Local accounts describe the earlier Sallaghari settlement as an area of agricultural fields, scattered houses and limited public water facilities. The nearby Bishnumati River and local wells were important sources of water before the neighbourhood gradually developed into a densely populated urban settlement.",
            ne: "स्थानीय कथनअनुसार पहिलेको सल्लाघारी क्षेत्र खेतीयोग्य जमिन, छरिएका घरहरू र सीमित सार्वजनिक पानी सुविधाहरू भएको बस्ती थियो। बस्ती विस्तार भएर बाक्लो सहरी क्षेत्रमा परिणत हुनुअघि नजिकैको विष्णुमती नदी र स्थानीय इनारहरू पानीका महत्त्वपूर्ण स्रोत थिए।",
          },
        ],
      },
      {
        heading: { en: "Religious Significance", ne: "धार्मिक महत्त्व" },
        paragraphs: [
          {
            en: "The principal deity is Lord Ganesh, also known as Ganapati, who is widely worshipped as the deity of wisdom, auspicious beginnings and the removal of obstacles. Local religious accounts also associate the deity with the names Veer Ganapati and Veera Vignesha, representing strength, protection and victory over difficulties.",
            ne: "यस मन्दिरका मुख्य आराध्य देवता भगवान् गणेश हुनुहुन्छ, जसलाई गणपति पनि भनिन्छ। हिन्दू परम्परामा उहाँलाई बुद्धि, शुभारम्भ र विघ्नबाधा हटाउने देवताका रूपमा पूजा गरिन्छ। स्थानीय धार्मिक मान्यतामा उहाँलाई वीर गणपति र वीरा विघ्नेश नामसँग पनि जोडिन्छ, जसले शक्ति, संरक्षण र कठिनाइमाथिको विजयलाई जनाउँछन्।",
          },
          {
            en: "Devotees visit the temple to seek blessings for prosperity, happiness, success and protection. Newly married couples are also traditionally believed to visit the shrine to pray for a harmonious and prosperous married life. These practices form part of the community's religious traditions.",
            ne: "भक्तजनहरू समृद्धि, सुख, सफलता र संरक्षणको कामना गर्दै यस मन्दिरमा पूजा गर्न आउँछन्। नवविवाहित जोडीहरूले पनि सुखमय र समृद्ध दाम्पत्य जीवनको कामना गर्दै यहाँ पूजा गर्ने स्थानीय परम्परा रहेको बताइन्छ। यी अभ्यासहरू स्थानीय समुदायको धार्मिक परम्पराका अङ्ग हुन्।",
          },
        ],
      },
      {
        heading: {
          en: "Temple Architecture and Religious Structures",
          ne: "मन्दिरको वास्तुकला तथा धार्मिक संरचनाहरू",
        },
        paragraphs: [
          {
            en: "The main shrine houses a black stone idol of Lord Ganesh adorned with silver decorations. A Buddhist Chaitya is also situated within the premises, reflecting the coexistence of Hindu and Buddhist traditions in the Kathmandu Valley.",
            ne: "मुख्य मन्दिरमा चाँदीका सजावटले सुसज्जित भगवान् गणेशको कालो ढुङ्गाको मूर्ति रहेको छ। परिसरभित्र रहेको बौद्ध चैत्यले काठमाडौँ उपत्यकामा हिन्दू तथा बौद्ध परम्पराको सहअस्तित्वलाई दर्शाउँछ।",
          },
          {
            en: "A separate Shiva shrine stands in front of the main temple. The premises also include a bhajan area with Radha-Krishna idols, another small Radha-Krishna shrine beside the staircase, and idols of Goddess Saraswati, Shani Dev, Lord Hanuman and other deities.",
            ne: "मुख्य मन्दिरको अगाडि छुट्टै शिव मन्दिर रहेको छ। परिसरमा राधा-कृष्णका मूर्तिसहितको भजन स्थल, सिँढीको छेउमा अर्को सानो राधा-कृष्ण मन्दिर तथा देवी सरस्वती, शनि देव, भगवान् हनुमान र अन्य देवीदेवताका मूर्तिहरू पनि रहेका छन्।",
          },
        ],
      },
      {
        heading: {
          en: "Local Folklore and Oral Traditions",
          ne: "स्थानीय लोककथा तथा मौखिक परम्परा",
        },
        paragraphs: [
          {
            en: "One local oral tradition tells of a giant snake believed to have lived near a well in the earlier settlement. According to the story, the movement of its tail was associated with the accumulation of water in the well. This account is part of local folklore rather than verified historical evidence.",
            ne: "स्थानीय मौखिक परम्परामा पहिलेको बस्तीमा रहेको एउटा इनारनजिक विशाल सर्प बस्ने गरेको कथा पाइन्छ। उक्त कथाअनुसार सर्पको पुच्छरको चालसँग इनारमा पानी जम्मा हुने कुरा जोडिएको थियो। यो कथा प्रमाणित ऐतिहासिक घटना नभई स्थानीय लोककथाको अंश हो।",
          },
          {
            en: "Another local belief holds that the temple remained unharmed during major earthquakes. Some devotees interpret this as a sign of Siddhi Ganesh's protection; this is a community religious belief, not an independently verified explanation of the temple's structural condition.",
            ne: "अर्को स्थानीय विश्वासअनुसार ठूला भूकम्पका समयमा पनि मन्दिरमा क्षति पुगेको थिएन। केही भक्तजन यसलाई सिद्धि गणेशको संरक्षणको सङ्केतका रूपमा लिन्छन्। यो समुदायमा प्रचलित धार्मिक विश्वास हो, संरचनात्मक अवस्थाबारे स्वतन्त्र रूपमा पुष्टि भएको तथ्य होइन।",
          },
        ],
      },
      {
        heading: {
          en: "Festivals and Religious Observances",
          ne: "चाडपर्व तथा धार्मिक अनुष्ठान",
        },
        paragraphs: [
          {
            en: "Ganesh Chaturthi is an important annual celebration at the temple. Chyamma Puja is traditionally observed one day before Fulpati during Dashain; according to local belief, the ritual is performed to seek forgiveness for mistakes committed knowingly or unknowingly throughout the year.",
            ne: "गणेश चतुर्थी यस मन्दिरको महत्त्वपूर्ण वार्षिक पर्व हो। दशैँको फूलपातीभन्दा एक दिनअघि परम्परागत रूपमा छ्याम्मा पूजा गरिन्छ। स्थानीय विश्वासअनुसार वर्षभरि जानाजानी वा अनजानमा भएका गल्तीका लागि क्षमा माग्ने उद्देश्यले यो पूजा गरिन्छ।",
          },
          {
            en: "Other observances include Devali Puja and Dumbhe Puja, which form part of the religious and family traditions maintained by the temple community.",
            ne: "देवाली पूजा र डुम्भे पूजा पनि यस मन्दिर समुदायका धार्मिक तथा पारिवारिक परम्परामा समावेश छन्।",
          },
        ],
      },
      {
        heading: { en: "Daily Religious Activities", ne: "दैनिक धार्मिक गतिविधि" },
        paragraphs: [
          {
            en: "The temple remains active throughout the year. Tuesdays are particularly significant for devotees of Lord Ganesh, and larger gatherings also take place during festivals and special religious occasions. According to local accounts, devotees and community members participate voluntarily in worship activities.",
            ne: "मन्दिर वर्षभरि धार्मिक गतिविधिका लागि सक्रिय रहन्छ। भगवान् गणेशका भक्तजनहरूका लागि मङ्गलबार विशेष महत्त्वको दिन हो र चाडपर्वमा ठूलो सङ्ख्यामा भक्तजन भेला हुन्छन्। स्थानीय कथनअनुसार भक्तजन तथा समुदायका सदस्यहरू स्वेच्छाले पूजामा सहभागी हुन्छन्।",
          },
        ],
      },
      {
        heading: {
          en: "Community Management and Preservation",
          ne: "सामुदायिक व्यवस्थापन तथा संरक्षण",
        },
        paragraphs: [
          {
            en: "The Siddhi Ganesh Puja Samiti coordinates religious activities, organizes festivals and supports the maintenance of the temple premises. Its work is supported by donations, voluntary participation and contributions from local residents and devotees.",
            ne: "सिद्धि गणेश पूजा समितिले धार्मिक गतिविधिको समन्वय, चाडपर्वको आयोजना तथा मन्दिर परिसरको मर्मतसम्भारमा सहयोग गर्छ। यसको काममा स्थानीय बासिन्दा र भक्तजनको दान तथा स्वैच्छिक सहभागिताले साथ दिन्छ।",
          },
          {
            en: "The preservation of traditional festivals, oral histories and religious practices depends on continued community participation. Documenting these traditions can help make the temple's cultural heritage accessible to future generations.",
            ne: "परम्परागत चाडपर्व, मौखिक इतिहास तथा धार्मिक अभ्यासको संरक्षण निरन्तर सामुदायिक सहभागितामा निर्भर गर्दछ। यी परम्पराहरूको अभिलेखीकरणले मन्दिरको सांस्कृतिक सम्पदालाई भावी पुस्तासम्म पुर्‍याउन मद्दत गर्न सक्छ।",
          },
        ],
      },
      {
        heading: {
          en: "Cultural and Historical Importance",
          ne: "सांस्कृतिक तथा ऐतिहासिक महत्त्व",
        },
        paragraphs: [
          {
            en: "Siddhi Ganesh Temple represents living religious heritage within the urban landscape of Balaju. Its importance extends beyond worship to include multiple religious structures, traditional observances, oral traditions and community-supported preservation.",
            ne: "सिद्धि गणेश मन्दिर बालाजुको सहरी परिवेशमा रहेको जीवन्त धार्मिक सम्पदाको उदाहरण हो। यसको महत्त्व पूजामा मात्र सीमित नभई विभिन्न धार्मिक संरचना, परम्परागत अनुष्ठान, मौखिक परम्परा तथा सामुदायिक संरक्षणसम्म फैलिएको छ।",
          },
        ],
      },
      {
        heading: { en: "Visiting the Temple", ne: "मन्दिर भ्रमण" },
        paragraphs: [
          {
            en: "Siddhi Ganesh Temple is located in the Sallaghari area of Balaju, Kathmandu Metropolitan City Ward No. 16. Visitors are encouraged to respect ongoing rituals, maintain appropriate religious etiquette and follow the customs observed by the local community.",
            ne: "सिद्धि गणेश मन्दिर काठमाडौँ महानगरपालिका वडा नं. १६ अन्तर्गत बालाजुको सल्लाघारी क्षेत्रमा अवस्थित छ। आगन्तुकहरूले सञ्चालन भइरहेका पूजाआजाको सम्मान गर्दै उचित धार्मिक शिष्टाचार पालना गर्न र स्थानीय समुदायका परम्पराहरूको आदर गर्नुपर्छ।",
          },
        ],
      },
    ],
    facts: [
      {
        question: { en: "Who is the temple dedicated to?", ne: "मन्दिर कसलाई समर्पित छ?" },
        answer: { en: "Lord Ganesh is the principal deity.", ne: "भगवान् गणेश यस मन्दिरका मुख्य आराध्य देवता हुनुहुन्छ।" },
      },
      {
        question: { en: "What other religious structure is in the premises?", ne: "परिसरमा अर्को कुन धार्मिक संरचना छ?" },
        answer: { en: "A Buddhist Chaitya stands alongside the Hindu shrines.", ne: "हिन्दू मन्दिरहरूसँगै परिसरमा एउटा बौद्ध चैत्य पनि छ।" },
      },
      {
        question: { en: "Which annual celebration is especially important here?", ne: "यहाँ कुन वार्षिक पर्व विशेष महत्त्वपूर्ण छ?" },
        answer: { en: "Ganesh Chaturthi is an important annual celebration at the temple.", ne: "गणेश चतुर्थी यस मन्दिरको महत्त्वपूर्ण वार्षिक पर्व हो।" },
      },
      {
        question: { en: "What is the temple's reported establishment date?", ne: "मन्दिर स्थापना भएको मिति के हो?" },
        answer: { en: "It has not been independently established; accounts connecting it with the reign of Pratap Malla remain local oral accounts.", ne: "स्वतन्त्र रूपमा पुष्टि भएको मिति छैन; प्रताप मल्लको शासनकालसँग जोड्ने विवरण स्थानीय मौखिक कथन हुन्।" },
      },
    ],
  },
  {
    slug: "mhepi-ajima",
    next: { href: "/nanak-mantha", hero: "/images/map/nanak-math-photo.jpg", name: { en: "Nanak Math", ne: "नानक मठ" } },

    name: { en: "Mhepi Ajima", ne: "म्हेपी अजिमा" },
    title: {
      en: "Mhepi Ajima: The Northern Seat of the Ashtamatrikas",
      ne: "म्हेपी अजिमा: अष्टमातृकाको उत्तरतर्फको पीठ",
    },
    subtitle: {
      en: "Discover the history, Buddhist and Hindu traditions, legends and living heritage of Yogambar Jnaneshwari.",
      ne: "योगाम्बर ज्ञानेश्वरीको इतिहास, बौद्ध तथा हिन्दू परम्परा, किंवदन्ती र जीवन्त सम्पदाबारे जान्नुहोस्।",
    },
    intro: {
      en: "The temple of Yogambar Jnaneshwari, known to all as Mhepi Ajima, stands on a small wooded hill in Naya Bazar. It is the northern seat among Kathmandu's Ashtamatrika goddesses and is honoured by Buddhists and Hindus alike.",
      ne: "सबैले म्हेपी अजिमा भनेर चिन्ने योगाम्बर ज्ञानेश्वरीको मन्दिर नयाँ बजारको सानो वनयुक्त थुम्कोमा अवस्थित छ। यो काठमाडौँका अष्टमातृकामध्ये उत्तरतर्फको पीठ हो, जहाँ बौद्ध र हिन्दू दुवै धर्मावलम्बीले श्रद्धापूर्वक पूजा गर्छन्।",
    },
    video: {
      src: "/videos/mhepi-ajima.mp4",
      width: 848,
      height: 478,
      fit: "cover",
      title: { en: "Mhepi Ajima", ne: "म्हेपी अजिमा" },
      caption: {
        en: "A short video from Mhepi Ajima in Naya Bazar.",
        ne: "नयाँ बजारस्थित म्हेपी अजिमाको छोटो भिडियो।",
      },
    },
    sections: [
      {
        heading: { en: "History", ne: "इतिहास" },
        paragraphs: [
          {
            en: "The establishment date is not recorded. The temple's tradition traces its history to the Swayambhu Purana. Most images in the temple grounds are believed to have been placed before 2030 B.S.",
            ne: "मन्दिरको स्थापना मिति लिखित रूपमा अभिलेख गरिएको छैन। मन्दिरको परम्पराले यसको इतिहास स्वयम्भू पुराणसँग जोड्छ। परिसरका धेरैजसो मूर्ति वि.सं. २०३० भन्दा अगाडि राखिएका मानिन्छन्।",
          },
          {
            en: "The temple's main deity is Yogambar Jnaneshwari, but most people know the temple simply as Mhepi Ajima. Daily worship is carried on by the temple priest, following the tradition maintained by his father and grandfather.",
            ne: "मन्दिरका मूल देवता योगाम्बर ज्ञानेश्वरी हुनुहुन्छ, तर जनमानसमा यो मन्दिर म्हेपी अजिमा भनेर चिनिन्छ। पुरोहितले आफ्ना बुवा र बाजेले गर्दै आउनुभएको नित्य पूजाको परम्परालाई निरन्तरता दिइरहनुभएको छ।",
          },
        ],
      },
      {
        heading: { en: "How the Name Mhepi Came About", ne: "म्हेपी नाम कसरी रह्यो" },
        paragraphs: [
          {
            en: "According to the temple's story, the body of a holy man's son was buried here and the sacred seat was built above it. In Nepal Bhasa, mha means body. A seat built over a body was therefore called Mhasa Peeth, a name that gradually became Mhepi.",
            ne: "मन्दिरको कथाअनुसार एक गुरुको छोराको शरीर यहाँ गाडेर त्यसमाथि पीठ स्थापना गरिएको थियो। नेपाल भाषामा म्ह भनेको शरीर हो। शरीरमाथि बनेको पीठलाई म्हसा पीठ भनियो, जुन समयक्रममा म्हेपी भयो।",
          },
        ],
      },
      {
        heading: {
          en: "What the Inscriptions Record",
          ne: "अभिलेखहरूमा उल्लेखित विवरण",
        },
        paragraphs: [
          {
            en: "Inscriptions record offerings made to the temple, including a two-tiered brass roof offered in Nepal Sambat 1120 and marble flooring dedicated by a local family. Other inscriptions record metal-sheet work contributed to the main temple.",
            ne: "अभिलेखहरूमा मन्दिरलाई चढाइएका सामग्री उल्लेख छन्। ने.सं. ११२० मा चढाइएको पित्तलको दुईतले छाना र स्थानीय परिवारले समर्पण गरेको संगमरमरको भुइँ त्यसका उदाहरण हुन्। अन्य अभिलेखमा मूल मन्दिरमा गरिएको धातुको पाताको काम उल्लेख छ।",
          },
          {
            en: "The bhajan house was built in 2029 B.S. and later renovated with devotees' support after it deteriorated. Its commemorative plaque is dated Jestha 6, 2069 B.S.",
            ne: "भजन घर वि.सं. २०२९ मा निर्माण भएको थियो र जीर्ण भएपछि भक्तजनको सहयोगमा जीर्णोद्धार गरियो। यसको स्मृति शिलालेख वि.सं. २०६९ जेठ ६ गतेको हो।",
          },
        ],
      },
      {
        heading: { en: "Legends and Beliefs", ne: "किंवदन्ती र आस्था" },
        paragraphs: [
          {
            en: "According to the Swayambhu Purana, the Kathmandu Valley was once a lake known as Nagdaha. Manjushri came to see the divine light on a lotus flower and cut the hill at Chobhar with his sword, allowing the water to drain and making the valley suitable for settlement.",
            ne: "स्वयम्भू पुराणअनुसार काठमाडौँ उपत्यका पहिले नागदह नामको तलाउ थियो। कमलको फूलमाथि रहेको दिव्य ज्योतिरूपको दर्शन गर्न मञ्जुश्री आउनुभयो। उहाँले चोभारमा खड्गले डाँडा काटेर पानी निकास गर्नुभयो र उपत्यकालाई बस्ती बस्न योग्य बनाउनुभयो।",
          },
          {
            en: "Buddhists and Hindus both worship at the temple. Mahayana lamas from Tibet also worship the goddess as a yogini. Many Bajracharya, Shakya and other families in Patan worship her as their kul devata, or lineage deity.",
            ne: "यस मन्दिरमा बौद्ध र हिन्दू दुवै धर्मावलम्बीले पूजा गर्छन्। तिब्बतबाट आउने महायानी लामाहरूले देवीलाई योगिनीका रूपमा पुज्छन्। पाटनका धेरै बज्राचार्य, शाक्य तथा अन्य परिवारले उहाँलाई कुल देवताका रूपमा पूजा गर्छन्।",
          },
        ],
      },
      {
        heading: { en: "Festivals and Jatras", ne: "चाडपर्व र जात्रा" },
        paragraphs: [
          {
            en: "Charhe is observed on Krishna Paksha Chaturdashi, the fourteenth day of the dark lunar fortnight. It is the main puja at the temple.",
            ne: "कृष्ण पक्षको चतुर्दशीलाई चह्रे भनिन्छ। यस दिन मन्दिरमा मुख्य पूजा हुन्छ।",
          },
          {
            en: "On Chaitra Shukla Chaturdashi, images of the Ashtamatrika goddesses are brought from Tanlachhi on a khat, installed at the temple and worshipped through the night. A mela is held at the temple, and the images are later carried in procession through several neighbourhoods.",
            ne: "चैत्र शुक्ल चतुर्दशीमा अष्टमातृका देवीका मूर्तिहरू टाँलाछीबाट खटमा राखेर विधिपूर्वक मन्दिरमा ल्याई स्थापना गरिन्छ र रातभरि पूजा हुन्छ। यस अवसरमा मन्दिरमा मेला लाग्छ र पछि मूर्तिहरू विभिन्न स्थान हुँदै जात्रामा लगिन्छन्।",
          },
        ],
      },
      {
        heading: { en: "Architecture and Community", ne: "वास्तुकला तथा समुदाय" },
        paragraphs: [
          {
            en: "The temple stands on a small wooded hill. At its centre is Jnaneshwari, the principal seat of the Ashtamatrikas, represented by sacred stones and a peeth rather than an image. The grounds also contain Mahadev, Vishnu, Krishna and Buddha.",
            ne: "मन्दिर सानो वनयुक्त थुम्कोमा अवस्थित छ। यसको केन्द्रमा अष्टमातृकाको मुख्य पीठ ज्ञानेश्वरी हुनुहुन्छ, जसलाई मूर्तिको सट्टा पवित्र शिला र पीठले प्रतिनिधित्व गर्छन्। परिसरमा महादेव, विष्णु, कृष्ण र बुद्धका मूर्तिहरू पनि छन्।",
          },
          {
            en: "The Mhepi Conservation and Management Committee was founded in 2054 B.S. (1997/98 A.D.) and looks after the old images, daily worship, the wooded hill, security and cleaning. Its activities are supported by donations.",
            ne: "म्हेपी संरक्षण तथा व्यवस्थापन समिति वि.सं. २०५४ (सन् १९९७/९८) मा स्थापना भएको हो। यसले पुराना मूर्ति, नित्य पूजा, वनयुक्त थुम्को, सुरक्षा र सरसफाइको हेरचाह गर्छ। यसको काममा दाताहरूको सहयोग रहन्छ।",
          },
        ],
      },
      {
        heading: {
          en: "Present Day and Community Management",
          ne: "वर्तमान अवस्था तथा सामुदायिक व्यवस्थापन",
        },
        paragraphs: [
          {
            en: "The Mhepi Conservation and Management Committee was founded in 2054 B.S. (1997/98 A.D.) and looks after the old images, daily worship, the wooded hill, security and cleaning. Its activities are supported by donations.",
            ne: "म्हेपी संरक्षण तथा व्यवस्थापन समिति वि.सं. २०५४ (सन् १९९७/९८) मा स्थापना भएको हो। यसले पुराना मूर्ति, नित्य पूजा, वनयुक्त थुम्को, सुरक्षा र सरसफाइको हेरचाह गर्छ। यसको काममा दाताहरूको सहयोग रहन्छ।",
          },
          {
            en: "A bhajan mandal holds bhajan-kirtan in the bhajan house. The grounds also include the Shantikar Dhyanagar Dhyanashram meditation hall.",
            ne: "भजन मण्डलले भजन घरमा भजन कीर्तन गर्छ। परिसरमा शान्तिकर ध्यानागार ध्यानाश्रम पनि रहेको छ।",
          },
        ],
      },
      {
        heading: { en: "How to Visit", ne: "कसरी पुग्ने" },
        paragraphs: [
          {
            en: "Mhepi Ajima is located on a small wooded hill in Naya Bazar, Kathmandu Metropolitan City Ward No. 16, and is open to people of every faith. Daily puja begins at 4:00 a.m. and finishes around 5:30 a.m.",
            ne: "म्हेपी अजिमा काठमाडौँ महानगरपालिका वडा नं. १६ अन्तर्गत नयाँ बजारको सानो वनयुक्त थुम्कोमा अवस्थित छ र सबै धर्मावलम्बीका लागि खुला छ। नित्य पूजा बिहान ४:०० बजे सुरु भएर करिब ५:३० बजे सकिन्छ।",
          },
          {
            en: "Visitors are requested not to set up stalls in front of the temple entrance and to respect ongoing religious activities.",
            ne: "मन्दिरको ढोका अगाडि कुनै पनि पसल नराख्न अनुरोध गरिएको छ। आगन्तुकहरूले सञ्चालन भइरहेका धार्मिक गतिविधिको सम्मान गर्नुपर्छ।",
          },
        ],
      },
    ],
    facts: [
      {
        question: { en: "What is the temple's principal deity called?", ne: "मन्दिरका मुख्य देवताको नाम के हो?" },
        answer: { en: "Yogambar Jnaneshwari; many people know the temple as Mhepi Ajima.", ne: "योगाम्बर ज्ञानेश्वरी; धेरैले मन्दिरलाई म्हेपी अजिमा भनेर चिन्छन्।" },
      },
      {
        question: { en: "Why is Mhepi considered a distinctive seat?", ne: "म्हेपीलाई किन विशिष्ट पीठ मानिन्छ?" },
        answer: { en: "It is described as the northern seat among Kathmandu's Ashtamatrika goddesses.", ne: "यसलाई काठमाडौँका अष्टमातृकामध्ये उत्तरतर्फको पीठका रूपमा वर्णन गरिएको छ।" },
      },
      {
        question: { en: "When is the main puja, Charhe, observed?", ne: "मुख्य पूजा चह्रे कहिले मनाइन्छ?" },
        answer: { en: "Charhe is observed on Krishna Paksha Chaturdashi, the fourteenth day of the dark lunar fortnight.", ne: "चह्रे कृष्ण पक्षको चतुर्दशी, अर्थात् औँसीतर्फको पक्षको चौधौँ दिनमा मनाइन्छ।" },
      },
      {
        question: { en: "When does daily puja take place?", ne: "नित्य पूजा कहिले हुन्छ?" },
        answer: { en: "It begins at 4:00 a.m. and finishes around 5:30 a.m.; the temple is open to people of every faith.", ne: "नित्य पूजा बिहान ४:०० बजे सुरु भएर करिब ५:३० बजे सकिन्छ; मन्दिर सबै धर्मावलम्बीका लागि खुला छ।" },
      },
    ],
  },
  {
    slug: "nanak-mantha",
    next: { href: "/koncha-dyo", hero: "/images/map/koncha-dyo-photo.jpg", name: { en: "Koncha Dyo", ne: "कोंचा द्यो" } },

    name: { en: "Nanak Mantha", ne: "नानक मन्था" },
    title: {
      en: "Prachin Udashin Nanak Matha",
      ne: "प्राचीन उदासीन नानक मठ",
    },
    subtitle: {
      en: "A living Bhu-Samadhi site and a sacred seat of the Nepali Guru–Shishya Mahanta tradition.",
      ne: "जीवित भू-समाधिस्थल तथा नेपाली गुरु–शिष्य महन्त परम्पराको पवित्र गुरुगद्दी।",
    },
    intro: {
      en: "Prachin Udashin Nanak Matha stands beside the Bishnumati River in Nayabazar, Balaju. It is known as the living Bhu-Samadhi site of Mahayogi Shri Brahmaharidas Maharaj and the sacred seat of the Nepali Guru–Shishya Mahanta tradition.",
      ne: "प्राचीन उदासीन नानक मठ विष्णुमती किनार, नयाँ बजार बालाजुमा अवस्थित छ। यो महायोगी श्री ब्रह्महरिदास महाराजको जीवित भू-समाधिस्थल र नेपाली गुरु–शिष्य महन्त परम्पराको पवित्र गुरुगद्दीका रूपमा परिचित छ।",
    },
    video: {
      src: "/videos/nanak-mantha.mp4",
      width: 848,
      height: 478,
      fit: "cover",
      title: { en: "Nanak Mantha", ne: "नानक मन्था" },
      caption: {
        en: "A short video from Prachin Udashin Nanak Matha in Balaju.",
        ne: "बालाजुस्थित प्राचीन उदासीन नानक मठको छोटो भिडियो।",
      },
    },
    sections: [
      {
        heading: { en: "Name and Location", ne: "नाम र स्थान" },
        paragraphs: [
          {
            en: "Known by names such as Nandi Ban, Tapoban, Shankha Ban, Shankhabari, Mahanta Ban, Sangat Ban and Sadhukuti, this ancient matha has served as a sacred place of spiritual practice for sadhus and saints.",
            ne: "नन्दी वन, तपोवन, शङ्ख वन, शङ्खबारी, महन्त वन, संगत वन र साधुकुटीका नामले समेत प्रसिद्ध यस प्राचीन मठ साधुसन्तहरूको पवित्र तपस्थलीका रूपमा रहिआएको छ।",
          },
          {
            en: "Renunciate Mahantas of the Nepali Guru–Shishya tradition have managed and preserved the matha since ancient times. A guru initiates and trains a disciple in the daily rituals and spiritual practices of the lineage before formally proclaiming a new Mahanta.",
            ne: "नेपाली गुरु–शिष्य परम्पराका विरक्त महन्तहरूले प्राचीनकालदेखि यस मठको सञ्चालन तथा व्यवस्थापन गर्दै आउनुभएको छ। गुरुले शिष्यलाई नित्यकर्म र परम्पराका साधना सिकाई योग्य भएपछि नयाँ महन्त घोषणा गर्ने चलन छ।",
          },
        ],
      },
      {
        heading: { en: "Living Bhu-Samadhi Temple", ne: "जीवित भू-समाधि मन्दिर" },
        paragraphs: [
          {
            en: "According to the tradition preserved by the matha, Mahayogi Shri Brahmaharidasji Maharaj was born in 1432 B.S. on Baishakh Purnima. The account states that he practised spiritual discipline at this matha from 1450 B.S. and entered living Bhu-Samadhi in 1664 B.S. on Baishakh Akshaya Tritiya, together with two disciples.",
            ne: "मठमा संरक्षित परम्परागत विवरणअनुसार समाधि सिद्ध महायोगी श्री ब्रह्महरिदासजी महाराजको जन्म वि.सं. १४३२ वैशाख पूर्णिमामा भएको थियो। उहाँले वि.सं. १४५० देखि यस मठमा साधना गर्नुभएको र वि.सं. १६६४ वैशाख अक्षय तृतीयाका दिन आफ्ना दुई शिष्यसँगै जीवित भू-समाधि लिनुभएको बताइन्छ।",
          },
        ],
      },
      {
        heading: { en: "Mahanta Lineage", ne: "महन्त परम्परा" },
        paragraphs: [
          {
            en: "The Guru–Shishya lineage is traditionally traced through Lord Shri Ram, Janaki Mata, Hanumanji, Brahmaji, Sanaka, Sanandana, Sanatana, Sanatkumara and Narada, continuing through the Mahantas of this matha. Shri Nawal Kishor Dasji Maharaj is identified as the twenty-third Mahanta and the current head of the tradition.",
            ne: "यस गुरु–शिष्य परम्परालाई भगवान श्रीराम, जानकी माता, हनुमानजी, ब्रह्माजी, सनक, सनन्दन, सनातन, सनत्कुमार र नारद हुँदै यस मठका महन्तहरूसम्म जोडिएको मानिन्छ। हाल श्री नवल किशोर दासजी महाराज यस परम्पराका तेइसौँ महन्त हुनुहुन्छ।",
          },
        ],
      },
      {
        heading: { en: "Legends and Beliefs", ne: "किंवदन्ती र आस्था" },
        paragraphs: [
          {
            en: "Local traditions tell that Nandi performed penance here, received a vision of Lord Shiva and asked to become his divine mount. An ancient stone image of Nandi remains at the site.",
            ne: "स्थानीय परम्पराअनुसार नन्दीले यहाँ तपस्या गरी शिवजीको साक्षात् दर्शन पाउनुभयो र शिवजीको वाहन बन्ने वरदान माग्नुभयो। यस स्थानमा नन्दीको प्राचीन शिला मूर्ति अझै रहेको छ।",
          },
          {
            en: "The matha is renowned as the place where three spiritual masters are believed to have entered living samadhi beneath the earth. Sadhus and saints from different parts of India visit the site to pay homage.",
            ne: "तीन सिद्ध महापुरुषहरूले भूमिगत रूपमा जीवित समाधि लिनुभएको पवित्र स्थलका रूपमा यस मठको ख्याति रहेको छ। भारतका विभिन्न स्थानबाट साधुसन्तहरू यस समाधि मन्दिरको दर्शन गर्न आउने गर्नुहुन्छ।",
          },
        ],
      },
      {
        heading: {
          en: "Festivals and Daily Worship",
          ne: "चाडपर्व तथा नित्य पूजा",
        },
        paragraphs: [
          {
            en: "The matha observes Akshaya Tritiya, Teej, Krishna Ashtami, Sharadiya Navaratri, Bijaya Dashami, Basanta Panchami, Maha Shivaratri and other annual religious occasions.",
            ne: "यस मठमा अक्षय तृतीया, तीज, कृष्ण अष्टमी, शारदीय नवरात्र, विजया दशमी, वसन्त पञ्चमी, महाशिवरात्रि लगायतका वार्षिक धार्मिक पर्वहरू मनाइन्छन्।",
          },
          {
            en: "Daily worship includes prayers and scripture recitation, morning and evening rituals, abhishekam, aarati and bhog. The practices also include service to Gau Mata and worship at the Samadhi Temple, Hanuman Temple and Shivalinga.",
            ne: "नित्य पूजामा प्रार्थना र ग्रन्थ पाठ, बिहान–बेलुकाको पूजा, अभिषेक, आरती र भोग समावेश छन्। गौमाताको सेवा तथा समाधि मन्दिर, हनुमान मन्दिर र शिवलिङ्गको पूजा पनि गरिन्छ।",
          },
        ],
      },
      {
        heading: { en: "Heritage and Present Day", ne: "सम्पदा तथा वर्तमान अवस्था" },
        paragraphs: [
          {
            en: "The matha preserves religious, historical and architectural heritage including the Vishnu Panchayatan Temple, Nandishwar Mahadev Temple, Sankatmochan Siddha Hanuman Temple, Tulsi matha, Vishnu Paduka, Gaushala, Shivalaya and the living Bhu-Samadhi Temple.",
            ne: "यस मठमा विष्णु पञ्चायतन मन्दिर, नन्दीश्वर महादेव मन्दिर, सङ्कटमोचन सिद्ध हनुमान मन्दिर, तुलसीको मठ, विष्णु पादुका, गौशाला, शिवालय र जीवित भू-समाधि मन्दिरजस्ता धार्मिक, ऐतिहासिक तथा वास्तुकलासम्बन्धी सम्पदा रहेका छन्।",
          },
          {
            en: "The matha is currently managed by its twenty-third Mahanta, Shri Nawal Kishor Dasji Maharaj. Daily worship and community activities continue alongside the care of visiting saints and the preservation of the site.",
            ne: "यस मठको सञ्चालन तथा व्यवस्थापन हाल तेइसौँ महन्त श्री नवल किशोर दासजी महाराजले गरिरहनुभएको छ। आगन्तुक साधुसन्तको सेवा र स्थलको संरक्षणसँगै यहाँ नित्य पूजा तथा सामुदायिक गतिविधि जारी छन्।",
          },
        ],
      },
      {
        heading: { en: "How to Visit", ne: "कसरी पुग्ने" },
        paragraphs: [
          {
            en: "The matha is beside the Bishnumati River near Bishnumati Bridge in Nayabazar, Balaju, Ward No. 16. From Balaju Chowk, head east towards the bridge; the matha's signboard is visible along the Bishnumati Corridor, with steps leading up to the site.",
            ne: "यो मठ वडा नं. १६, बालाजु नयाँ बजारस्थित विष्णुमती पुल नजिकै नदी किनारमा रहेको छ। बालाजु चोकबाट पूर्वतर्फ पुल पुग्दा विष्णुमती कोरिडोरको छेउमा मठको साइनबोर्ड देखिन्छ र त्यहाँबाट सिँढी चढेर मठ पुग्न सकिन्छ।",
          },
          {
            en: "Opening hours are 7:00 a.m. to 6:00 p.m. The matha is open to all visitors.",
            ne: "खुल्ने समय बिहान ७ बजेदेखि बेलुका ६ बजेसम्म हो। मठ सबै दर्शनार्थीका लागि खुला छ।",
          },
        ],
      },
    ],
    facts: [
      {
        question: { en: "Where is the matha located?", ne: "मठ कहाँ अवस्थित छ?" },
        answer: { en: "Beside the Bishnumati River near Bishnumati Bridge in Nayabazar, Balaju.", ne: "बालाजु नयाँ बजारमा विष्णुमती पुल नजिकै नदी किनारमा।" },
      },
      {
        question: { en: "Who is identified as the current Mahanta?", ne: "हालका महन्तका रूपमा कसलाई चिनाइएको छ?" },
        answer: { en: "Shri Nawal Kishor Dasji Maharaj, identified in the supplied account as the twenty-third Mahanta.", ne: "दिइएको विवरणमा तेइसौँ महन्तका रूपमा श्री नवल किशोर दासजी महाराजलाई चिनाइएको छ।" },
      },
      {
        question: { en: "What traditions are associated with the matha?", ne: "मठसँग कुन परम्पराहरू जोडिएका छन्?" },
        answer: { en: "The Nepali Guru–Shishya Mahanta tradition and the living Bhu-Samadhi tradition.", ne: "नेपाली गुरु–शिष्य महन्त परम्परा र जीवित भू-समाधि परम्परा।" },
      },
      {
        question: { en: "What are the listed visiting hours?", ne: "भ्रमणका लागि खुल्ने समय के हो?" },
        answer: { en: "7:00 a.m. to 6:00 p.m.; the matha is open to all visitors.", ne: "बिहान ७:०० देखि बेलुका ६:०० बजेसम्म; मठ सबै आगन्तुकका लागि खुला छ।" },
      },
    ],
  },
  {
    slug: "koncha-dyo",
    videos: ["/videos/koncha-dyo.mp4"],
    name: { en: "Koncha Dyo", ne: "कोँचा द्यो" },
    title: { en: "Koncha Dyo", ne: "कोँचा द्यो" },
    subtitle: {
      en: "A living religious and cultural heritage site in Ward 16, Balaju.",
      ne: "बालाजु वडा नं. १६ मा रहेको जीवन्त धार्मिक तथा सांस्कृतिक सम्पदा स्थल।",
    },
    intro: {
      en: "Koncha Dyo, also known as Ghyampethan, is a distinctive religious and cultural heritage site in Ward 16, Balaju. Associated with traditional Gagro vessels, religious offerings, and the living cultural practices of the local Newar community, the site represents an important part of the neighbourhood's heritage.",
      ne: "घ्याम्पेथानका नामले समेत चिनिने कोँचा द्यो बालाजु वडा नं. १६ मा रहेको विशिष्ट धार्मिक तथा सांस्कृतिक सम्पदा स्थल हो। परम्परागत गाग्रो, धार्मिक चढावा र स्थानीय नेवार समुदायका जीवित सांस्कृतिक अभ्याससँग जोडिएको यस स्थलले यस क्षेत्रको महत्वपूर्ण सांस्कृतिक सम्पदालाई प्रतिनिधित्व गर्दछ।",
    },
    video: {
      src: "/videos/koncha-dyo.mp4",
      width: 464,
      height: 832,
      fit: "contain",
      title: { en: "Koncha Dyo", ne: "कोँचा द्यो" },
      caption: {
        en: "A short video from Koncha Dyo in Ward 16, Balaju.",
        ne: "बालाजु वडा नं. १६ स्थित कोँचा द्योको छोटो भिडियो।",
      },
    },
    sections: [
      {
        heading: { en: "Historical Background", ne: "ऐतिहासिक पृष्ठभूमि" },
        paragraphs: [
          {
            en: "Koncha Dyo is closely associated with the traditional Newar community and its religious practices. It forms part of the cultural landscape of Ward 16, where smaller religious structures and traditional places of worship have been maintained through community participation.",
            ne: "कोँचा द्यो परम्परागत नेवार समुदाय र उनीहरूका धार्मिक अभ्याससँग नजिकबाट जोडिएको छ। यो वडा नं. १६ को सांस्कृतिक परिदृश्यको एउटा हिस्सा हो, जहाँ समुदायको सहभागितामार्फत साना धार्मिक संरचना र परम्परागत पूजास्थलहरूको संरक्षण हुँदै आएको छ।",
          },
          {
            en: "The structure resembles a traditional Gagro, a vessel historically used for storing liquids. The available community documentation does not establish a precise construction date or confirmed historical founder.",
            ne: "यस संरचनाको स्वरूप परम्परागत गाग्रोसँग मिल्दोजुल्दो छ। गाग्रो पहिले तरल पदार्थ भण्डारण गर्न प्रयोग गरिने भाँडो हो। उपलब्ध सामुदायिक अभिलेखले यसको निर्माण मिति वा ऐतिहासिक संस्थापकको निश्चित पुष्टि गर्दैन।",
          },
        ],
      },
      {
        heading: {
          en: "Religious and Cultural Significance",
          ne: "धार्मिक तथा सांस्कृतिक महत्व",
        },
        paragraphs: [
          {
            en: "Koncha Dyo holds religious significance within the traditional practices of the local Newar community. Its identity is associated with the use of alcohol as a ritual offering, a practice found in certain Newar religious and cultural ceremonies.",
            ne: "स्थानीय नेवार समुदायका परम्परागत अभ्यासमा कोँचा द्योको धार्मिक महत्व रहेको छ। यसको पहिचान मदिरालाई धार्मिक चढावाका रूपमा प्रयोग गर्ने परम्परासँग जोडिएको छ, जुन नेवार समुदायका केही धार्मिक तथा सांस्कृतिक समारोहमा प्रचलित छ।",
          },
          {
            en: "The site also has a traditional connection with Samay Baje, an important Newar food offering associated with religious ceremonies, festivals, family gatherings, and community celebrations.",
            ne: "यस स्थलको सम्बन्ध समयबजीसँग पनि रहेको छ। समयबजी नेवार समुदायको महत्वपूर्ण परम्परागत परिकार तथा चढावा हो, जुन धार्मिक समारोह, चाडपर्व, पारिवारिक जमघट र सामुदायिक उत्सवमा प्रयोग गरिन्छ।",
          },
          {
            en: "These religious practices and interpretations are based on local community accounts. They are presented as cultural traditions rather than universal religious rules or independently verified historical claims.",
            ne: "यहाँ वर्णन गरिएका धार्मिक अभ्यास र व्याख्याहरू स्थानीय समुदायका भनाइमा आधारित छन्। तिनलाई सर्वमान्य धार्मिक नियम वा स्वतन्त्र रूपमा प्रमाणित ऐतिहासिक तथ्यका रूपमा नभई सांस्कृतिक परम्पराका रूपमा प्रस्तुत गरिएको छ।",
          },
        ],
      },
      {
        heading: { en: "The Traditional Gagro", ne: "परम्परागत गाग्रो" },
        paragraphs: [
          {
            en: "One of the most distinctive features of Koncha Dyo is its resemblance to the traditional Gagro, a vessel used in traditional households for storing liquids. Its form connects the site to older patterns of domestic life, ritual preparation, and religious observance.",
            ne: "कोँचा द्योको सबैभन्दा विशिष्ट विशेषतामध्ये यसको परम्परागत गाग्रोसँग मिल्दोजुल्दो स्वरूप एक हो। गाग्रो परम्परागत घरपरिवारमा तरल पदार्थ भण्डारण गर्न प्रयोग गरिने भाँडो हो। यसको स्वरूपले यस स्थललाई पुरानो घरेलु जीवनशैली, धार्मिक तयारी र पूजापद्धतिसँग जोड्छ।",
          },
        ],
      },
      {
        heading: {
          en: "Marriage-Related Beliefs",
          ne: "विवाहसम्बन्धी विश्वास",
        },
        paragraphs: [
          {
            en: "According to local accounts, newly married couples visit the site to seek blessings for a happy, prosperous, and successful married life. Visiting a sacred place after marriage is understood as a way of expressing devotion and beginning married life with blessings.",
            ne: "स्थानीय भनाइअनुसार नवविवाहित जोडीले सुखी, समृद्ध र सफल दाम्पत्य जीवनको आशीर्वाद लिन यस स्थलमा दर्शन गर्ने गर्दछन्। विवाहपछि पवित्र स्थलमा दर्शन गर्नु भक्ति प्रकट गर्ने र आशीर्वादसहित नयाँ जीवन सुरु गर्ने परम्पराका रूपमा बुझिन्छ।",
          },
        ],
      },
      {
        heading: { en: "Community Involvement", ne: "सामुदायिक सहभागिता" },
        paragraphs: [
          {
            en: "The continued maintenance of Koncha Dyo depends largely on the local community. Religious activities and the general upkeep of the site are supported by residents and the local Puja Samiti through donations, voluntary assistance and participation in traditional observances.",
            ne: "कोँचा द्योको निरन्तर संरक्षण मुख्यतः स्थानीय समुदायको सहभागितामा निर्भर छ। धार्मिक गतिविधि र मर्मतसम्भारमा स्थानीय बासिन्दा तथा पूजा समितिले दान, स्वैच्छिक सहयोग र परम्परागत पूजामा सहभागितामार्फत योगदान पुर्‍याउँछन्।",
          },
          {
            en: "Knowledge about the site's form, ritual offerings and traditional stories is largely preserved through local experience and oral explanations. Older generations and community members familiar with these customs help pass this knowledge on.",
            ne: "यस स्थलको स्वरूप, धार्मिक चढावा र परम्परागत कथाबारेको ज्ञान स्थानीय अनुभव र मौखिक व्याख्यामार्फत सुरक्षित रहिआएको छ। यी संस्कारबारे जानकार ज्येष्ठ पुस्ता र समुदायका सदस्यहरूले यो ज्ञान अरूमा हस्तान्तरण गर्न मद्दत गर्छन्।",
          },
        ],
      },
      {
        heading: { en: "Cultural Preservation", ne: "सांस्कृतिक संरक्षण" },
        paragraphs: [
          {
            en: "One concern is limited awareness of Koncha Dyo's historical and cultural significance. As urban neighbourhoods change, smaller religious structures can become less visible, and the meanings attached to them may become less familiar if traditional practices are not explained or documented.",
            ne: "कोँचा द्योको ऐतिहासिक तथा सांस्कृतिक महत्वबारे सीमित जनचेतना हुनु एउटा चिन्ताको विषय हो। सहरी बस्ती परिवर्तन हुँदै जाँदा साना धार्मिक संरचना ओझेलमा पर्न सक्छन् र परम्परागत अभ्यासको व्याख्या वा अभिलेखीकरण नभए तिनका अर्थ अपरिचित हुन सक्छन्।",
          },
          {
            en: "Digital documentation, local heritage education and community-led awareness activities could make information about Koncha Dyo more accessible. Preservation should involve the community whose traditions give the site meaning.",
            ne: "डिजिटल अभिलेखीकरण, स्थानीय सम्पदासम्बन्धी शिक्षा र समुदायको नेतृत्वमा हुने जनचेतनामूलक गतिविधिले कोँचा द्योबारेको जानकारी सहज बनाउन सक्छन्। यस स्थललाई अर्थ दिने परम्पराको समुदाय संरक्षणमा सहभागी हुनु आवश्यक छ।",
          },
        ],
      },
    ],
    facts: [
      {
        question: { en: "What is another name for Koncha Dyo?", ne: "कोँचा द्योको अर्को नाम के हो?" },
        answer: { en: "It is also known as Ghyampethan.", ne: "यसलाई घ्याम्पेथानका नामले पनि चिनिन्छ।" },
      },
      {
        question: { en: "What traditional object does its form resemble?", ne: "यसको स्वरूप कुन परम्परागत वस्तुसँग मिल्छ?" },
        answer: { en: "Its form resembles a Gagro, a vessel traditionally used to store liquids.", ne: "यसको स्वरूप गाग्रोसँग मिल्छ, जुन परम्परागत रूपमा तरल पदार्थ राख्न प्रयोग गरिने भाँडो हो।" },
      },
      {
        question: { en: "What do local accounts say newly married couples do?", ne: "स्थानीय कथनअनुसार नवविवाहित जोडीले के गर्छन्?" },
        answer: { en: "They visit the site to seek blessings for married life.", ne: "दाम्पत्य जीवनका लागि आशीर्वाद लिन उनीहरू यस स्थलमा दर्शन गर्न आउँछन्।" },
      },
      {
        question: { en: "Are the site's ritual interpretations universal rules?", ne: "के यहाँका अनुष्ठानिक व्याख्याहरू सर्वमान्य नियम हुन्?" },
        answer: { en: "No. The descriptions are presented as local community traditions, not universal religious rules or independently verified history.", ne: "होइन। यी विवरण स्थानीय सामुदायिक परम्पराका रूपमा प्रस्तुत छन्, सर्वमान्य धार्मिक नियम वा स्वतन्त्र रूपमा प्रमाणित इतिहासका रूपमा होइन।" },
      },
    ],
  },
];
