const areas={
knightsbridge:{
  image:"assets/knightsbridge-area.jpg",kicker:"KNIGHTSBRIDGE",
  title:{en:"Luxury at full volume.",ar:"الفخامة بأوضح صورها."},
  story:{en:"Knightsbridge brings luxury shopping, Hyde Park and major five-star hotels into one compact part of London. It is especially strong for guests who want Harrods, Sloane Street and premium hotel service within easy reach.",ar:"تجمع نايتسبريدج بين التسوق الفاخر وهايد بارك والفنادق الخمس نجوم في منطقة واحدة مدمجة. وهي مناسبة جداً لمن يريد هارودز وسلون ستريت وخدمة فندقية راقية على مسافة قريبة."},
  highlights:[["Harrods","Luxury department store"],["Sloane Street","Designer flagships"],["Hyde Park","Green space beside the district"],["Belgravia","Quiet luxury nearby"]],
  hotels:[
    ["Mandarin Oriental Hyde Park","66 Knightsbridge","Best for Hyde Park + Harrods","Historic luxury between Knightsbridge and Hyde Park."],
    ["Bvlgari Hotel London","171 Knightsbridge","Best for privacy + design","Contemporary luxury close to Harrods and Hyde Park."],
    ["The Berkeley","Wilton Place","Best for modern luxury","Design-led stay between Knightsbridge and Belgravia."],
    ["Jumeirah Carlton Tower","Cadogan Place","Best for Sloane Street","Elegant base for Knightsbridge and Belgravia."]
  ]},
mayfair:{
  image:"assets/mayfair-area.jpg",kicker:"MAYFAIR",
  title:{en:"Timeless London prestige.",ar:"هيبة لندن الكلاسيكية."},
  story:{en:"Mayfair is the classic address for Bond Street, Mount Street, Park Lane, elegant dining and some of London’s most established hotels. It suits guests who want prestige, discretion and central access.",ar:"مايفير هي العنوان الكلاسيكي لبوند ستريت وماونت ستريت وبارك لين والمطاعم الراقية وبعض أشهر فنادق لندن. وهي تناسب من يريد الهيبة والخصوصية والموقع المركزي."},
  highlights:[["Bond Street","Designer fashion and jewellery"],["Mount Street","Refined boutiques and dining"],["Park Lane","Hyde Park on the western edge"],["Savile Row","Bespoke tailoring"]],
  hotels:[
    ["Claridge’s","Brook Street","Best for heritage","Art Deco Mayfair icon with discreet service."],
    ["The Dorchester","Park Lane","Best for classic grandeur","Hyde Park-facing London landmark."],
    ["The Connaught","Carlos Place","Best for discreet luxury","Refined Mayfair institution with an intimate atmosphere."],
    ["Four Seasons Park Lane","Hamilton Place","Best for families","Reliable service with strong Mayfair access."]
  ]},
belgravia:{
  image:"assets/belgravia-area.jpg",kicker:"BELGRAVIA",
  title:{en:"Quiet luxury, beautifully residential.",ar:"فخامة هادئة بطابع سكني راقٍ."},
  story:{en:"Belgravia offers a calmer side of luxury London: elegant streets, garden squares, boutique shopping and close access to Sloane Street and Knightsbridge. It is ideal for guests who value privacy and a residential atmosphere.",ar:"تقدم بلغرافيا جانباً أكثر هدوءاً من لندن الفاخرة: شوارع أنيقة وساحات خضراء ومتاجر راقية وقرب من سلون ستريت ونايتسبريدج. وهي مناسبة لمن يقدّر الخصوصية والأجواء السكنية."},
  highlights:[["Motcomb Street","Boutiques and cafés"],["Sloane Street","Luxury shopping nearby"],["Garden squares","Prestigious residential character"],["Privacy","Quieter than major shopping districts"]],
  hotels:[
    ["The Hari","Chesham Place","Best for boutique luxury","Design-focused hotel in Belgravia."],
    ["Jumeirah Carlton Tower","Cadogan Place","Best for Sloane Street","Belgravia location with Knightsbridge access."],
    ["The Goring","Beeston Place","Best for British tradition","Family-owned luxury near Buckingham Palace."],
    ["The Berkeley","Wilton Place","Best for contemporary style","Easy reach of Belgravia and Knightsbridge."]
  ]},
hydepark:{
  image:"assets/hydepark-area.jpg",kicker:"HYDE PARK / PARK LANE",
  title:{en:"London with room to breathe.",ar:"لندن بمساحة أكبر للهدوء."},
  story:{en:"Hyde Park and Park Lane are strong for families, longer stays and guests who value open space without leaving central London. Mayfair and Knightsbridge remain close while the park gives the stay a calmer rhythm.",ar:"هايد بارك وبارك لين مناسبان للعائلات والإقامات الطويلة ولمن يقدّر المساحات المفتوحة مع البقاء في وسط لندن. تبقى مايفير ونايتسبريدج قريبتين بينما تمنح الحديقة الإقامة إيقاعاً أكثر هدوءاً."},
  highlights:[["Hyde Park","Royal park at the doorstep"],["Park Lane","Prestigious Mayfair address"],["Family friendly","Outdoor space nearby"],["Central access","Mayfair and Knightsbridge close by"]],
  hotels:[
    ["The Dorchester","Park Lane","Best for iconic park views","Classic landmark directly opposite Hyde Park."],
    ["Four Seasons Park Lane","Hamilton Place","Best for flexible family stays","Mayfair hotel overlooking Hyde Park."],
    ["45 Park Lane","Park Lane","Best for contemporary exclusivity","Smaller luxury address facing Hyde Park."],
    ["Mandarin Oriental Hyde Park","Knightsbridge","Best for dual location","Knightsbridge and Hyde Park in one stay."]
  ]},
marylebone:{
  image:"assets/marylebone-area.jpg",kicker:"MARYLEBONE",
  title:{en:"Village character with central London ease.",ar:"طابع حي هادئ مع سهولة الوصول لوسط لندن."},
  story:{en:"Marylebone feels more local and residential while remaining close to Oxford Street, Regent’s Park and the West End. It suits repeat London visitors who want independent shops, quality restaurants and a calmer base.",ar:"تتميز ماريليبون بأجواء محلية وسكنية مع قربها من أكسفورد ستريت وريجنتس بارك وويست إند. وهي مناسبة لزوار لندن المتكررين الذين يريدون متاجر مستقلة ومطاعم جيدة وقاعدة أكثر هدوءاً."},
  highlights:[["Marylebone High Street","Independent shops and cafés"],["Regent’s Park","Green space nearby"],["West End","Easy access"],["Local atmosphere","More residential feel"]],
  hotels:[
    ["The Langham, London","Portland Place","Best for classic service","Historic luxury near Regent Street."],
    ["The Landmark London","Marylebone Road","Best for spacious grandeur","Large Victorian hotel with dramatic interiors."],
    ["The Prince Akatoki","Great Cumberland Place","Best for calm design","Japanese-inspired boutique luxury near Marble Arch."],
    ["The Marylebone Hotel","Welbeck Street","Best for neighbourhood feel","Strong base for Marylebone and Oxford Street."]
  ]}
};

const collection=[["The Dorchester","Mayfair / Park Lane",["family","park","heritage"],"Classic Park Lane grandeur opposite Hyde Park."],["Claridge’s","Mayfair",["heritage","shopping"],"Art Deco Mayfair prestige and discreet service."],["The Connaught","Mayfair",["heritage","shopping"],"Refined Mayfair luxury close to Mount Street."],["Four Seasons Park Lane","Mayfair / Hyde Park",["family","park"],"Family-friendly Mayfair base overlooking Hyde Park."],["Mandarin Oriental Hyde Park","Knightsbridge",["family","shopping","park"],"Harrods, Hyde Park and established five-star service."],["Bvlgari Hotel London","Knightsbridge",["modern","shopping"],"Contemporary privacy and design in Knightsbridge."],["The Berkeley","Knightsbridge / Belgravia",["modern","shopping"],"Design-led luxury between Knightsbridge and Belgravia."],["Jumeirah Carlton Tower","Belgravia / Knightsbridge",["family","shopping"],"Cadogan Place, Sloane Street and Knightsbridge access."],["The Emory","Belgravia / Hyde Park",["modern","park"],"Ultra-private all-suite luxury overlooking Hyde Park."],["The Lanesborough","Hyde Park Corner / Knightsbridge",["family","park","heritage"],"Regency grandeur and dedicated butler service."],["45 Park Lane","Park Lane",["modern","park"],"Contemporary luxury facing Hyde Park."],["The Goring","Belgravia",["heritage","family"],"Traditional British hospitality near Buckingham Palace."],["The Hari","Belgravia",["modern"],"Boutique luxury in residential Belgravia."],["The Peninsula London","Belgravia / Hyde Park Corner",["family","modern"],"Grand new-generation luxury beside Hyde Park Corner."],["Mandarin Oriental Mayfair","Mayfair / Hanover Square",["modern","shopping"],"Contemporary Mayfair luxury beside Bond Street."],["The Langham, London","Marylebone / Regent Street",["heritage","shopping"],"Historic luxury beside Regent Street."],["The Landmark London","Marylebone",["family","heritage"],"Grand Victorian scale and generous interiors."],["The Marylebone Hotel","Marylebone",["family","shopping"],"Neighbourhood-led luxury near Marylebone High Street."],["Raffles London at The OWO","Whitehall / St James’s",["heritage","modern"],"Historic Old War Office transformed into ultra-luxury hospitality."],["Corinthia London","Whitehall / Embankment",["family","modern"],"Expansive suites and destination wellness near the Thames."],["The Savoy","The Strand / Covent Garden",["heritage","family"],"A defining London grand hotel between Covent Garden and the Thames."],["Rosewood London","Holborn",["family","heritage"],"Urban manor-house luxury with residential-style suites."],["Shangri-La The Shard","London Bridge",["modern"],"Skyline luxury with panoramic views across London."]];

const tr={
en:{door:"We are the door of London",nav_areas:"Areas",nav_hotels:"Hotels",nav_story:"Our Story",nav_services:"Services",nav_contact:"Contact",hero_kicker:"PRIVATE LONDON CONCIERGE",hero_title:"London, personally arranged.",hero_copy:"A private collection of London hotels, neighbourhoods and concierge services for guests who value discretion, comfort and personal attention.",discover:"Discover London",private_rate:"Request Private Rate",proof1:"Private rates",proof1b:"Quoted personally",proof2:"Arabic-friendly",proof2b:"Bilingual experience",proof3:"London expertise",proof3b:"Area-led recommendations",enquiry_kicker:"YOUR LONDON STAY",enquiry_title:"Tell us where you want to stay.",area:"Area",checkin:"Check in",checkout:"Check out",guests:"Guests",rooms:"Rooms",browse_area:"EXPLORE THIS AREA",enquiry_note:"No online checkout. Brooks replies personally with options and a private partner rate.",story_kicker:"THE BROOKS STORY",story_title:"More than a booking. A relationship with London.",story_p1:"Brooks Concierge is built around personal service. The goal is not simply to find a room — it is to understand the guest, the family, the neighbourhood, the pace of the stay and the details that make London feel effortless.",story_p2:"From hotel accommodation and airport transfers to shopping, dining and special requests, Brooks keeps the experience connected through one trusted point of contact.",v1:"Relationships first",v2:"Privacy always",v3:"Personal response",area_kicker:"LONDON BY AREA",area_title:"Choose the neighbourhood before the hotel.",area_intro:"The right area changes the entire London stay — shopping, privacy, park access, family convenience, dining and evening atmosphere.",see_hotels:"See recommended hotels ↓",recommended:"RECOMMENDED HOTELS",recommended_copy:"Chosen for location, atmosphere and the type of stay each property suits.",collection_kicker:"BROOKS PRIVATE COLLECTION",collection_title:"Hotels with a story, not just a star rating.",collection_intro:"Explore a broader collection across London. Each hotel is positioned by experience — family, shopping, heritage, privacy, park views or contemporary design.",all:"All",family:"Family",shopping:"Shopping",park:"Park views",heritage:"Heritage",modern:"Modern",services_kicker:"ONE CONVERSATION",services_title:"Hotel, transport and concierge — connected.",services_intro:"The stay does not begin at reception. Brooks can coordinate the journey around the hotel as well.",s1:"Hotel Accommodation",s1b:"Luxury rooms, suites, connecting arrangements and long stays.",s2:"Private Transport",s2b:"Airport transfers, executive vehicles and chauffeur journeys.",s3:"Personal Concierge",s3b:"Dining, shopping and special requests handled around the stay.",contact_kicker:"PRIVATE ENQUIRY",contact_title:"Tell Brooks how you want London to feel.",contact_copy:"Share your preferred area, hotel style, dates, guests and any special requirements. Brooks will reply personally with suitable options and the best private partner rate available.",footer1:"We are the door of London.",footer2:"Hotel accommodation, transport and personal concierge services."},
ar:{door:"نحن بوابتك إلى لندن",nav_areas:"المناطق",nav_hotels:"الفنادق",nav_story:"قصتنا",nav_services:"الخدمات",nav_contact:"تواصل معنا",hero_kicker:"كونسيرج لندن الخاص",hero_title:"لندن، مرتبة لك شخصياً.",hero_copy:"مجموعة خاصة من فنادق وأحياء وخدمات لندن للضيوف الذين يقدّرون الخصوصية والراحة والاهتمام الشخصي.",discover:"اكتشف لندن",private_rate:"اطلب السعر الخاص",proof1:"أسعار خاصة",proof1b:"يتم تقديمها شخصياً",proof2:"مناسب للعربية",proof2b:"تجربة ثنائية اللغة",proof3:"خبرة في لندن",proof3b:"ترشيحات حسب المنطقة",enquiry_kicker:"إقامتك في لندن",enquiry_title:"أخبرنا أين تريد الإقامة.",area:"المنطقة",checkin:"الوصول",checkout:"المغادرة",guests:"الضيوف",rooms:"الغرف",browse_area:"استكشف هذه المنطقة",enquiry_note:"لا يوجد دفع أو حجز إلكتروني. بروكس يرد عليك شخصياً بالخيارات والسعر الخاص.",story_kicker:"قصة بروكس",story_title:"أكثر من حجز. علاقة مع لندن.",story_p1:"بروكس كونسيرج مبني على الخدمة الشخصية. الهدف ليس مجرد إيجاد غرفة، بل فهم الضيف والعائلة والمنطقة وإيقاع الإقامة والتفاصيل التي تجعل لندن سهلة.",story_p2:"من الإقامة الفندقية ونقل المطار إلى التسوق والمطاعم والطلبات الخاصة، يحافظ بروكس على تجربة مترابطة من خلال جهة اتصال واحدة موثوقة.",v1:"العلاقات أولاً",v2:"الخصوصية دائماً",v3:"رد شخصي",area_kicker:"لندن حسب المنطقة",area_title:"اختر الحي قبل الفندق.",area_intro:"المنطقة المناسبة تغير تجربة لندن بالكامل — التسوق والخصوصية والحدائق وسهولة إقامة العائلة والمطاعم وأجواء المساء.",see_hotels:"شاهد الفنادق المقترحة ↓",recommended:"فنادق مقترحة",recommended_copy:"مختارة حسب الموقع والأجواء ونوع الإقامة المناسبة.",collection_kicker:"مجموعة بروكس الخاصة",collection_title:"فنادق لها حكاية، لا مجرد تصنيف نجوم.",collection_intro:"استكشف مجموعة أوسع من فنادق لندن. كل فندق مصنف حسب التجربة — العائلة أو التسوق أو التاريخ أو إطلالات الحديقة أو التصميم العصري.",all:"الكل",family:"العائلة",shopping:"التسوق",park:"إطلالات الحديقة",heritage:"التاريخ",modern:"عصري",services_kicker:"محادثة واحدة",services_title:"الفندق والنقل والكونسيرج — مترابطة.",services_intro:"الإقامة لا تبدأ عند مكتب الاستقبال. يستطيع بروكس تنسيق الرحلة حول الفندق أيضاً.",s1:"الإقامة الفندقية",s1b:"غرف وأجنحة فاخرة وترتيبات متصلة وإقامات طويلة.",s2:"النقل الخاص",s2b:"استقبال من المطار وسيارات تنفيذية وخدمة سائق.",s3:"كونسيرج شخصي",s3b:"المطاعم والتسوق والطلبات الخاصة حول الإقامة.",contact_kicker:"استفسار خاص",contact_title:"أخبر بروكس كيف تريد أن تشعر لندن بالنسبة لك.",contact_copy:"شارك المنطقة المفضلة ونمط الفندق والتواريخ وعدد الضيوف وأي متطلبات خاصة. سيرد بروكس شخصياً بالخيارات المناسبة وأفضل سعر شريك خاص متاح.",footer1:"نحن بوابتك إلى لندن.",footer2:"الإقامة الفندقية والنقل وخدمات الكونسيرج الشخصية."}
};

const hotelImages={"The Dorchester": "https://commons.wikimedia.org/wiki/Special:Redirect/file/The%20Dorchester%2C%20Park%20Lane%202025-06-07.jpg", "Claridge’s": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Claridges%20Hotel%20-%20geograph.org.uk%20-%201064579.jpg", "The Lanesborough": "https://commons.wikimedia.org/wiki/Special:Redirect/file/The%20Lanesborough%20Hotel%20%28formerly%20St%20George%27s%20Hospital%29%20-%20Hyde%20Park%20Corner%2C%20London.jpg", "Jumeirah Carlton Tower": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Jumeirah%20Carlton%20Tower%20Hotel.jpg", "The Landmark London": "https://commons.wikimedia.org/wiki/Special:Redirect/file/The%20Landmark%20London%20Hotel%20-%20geograph.org.uk%20-%208278418.jpg", "The Savoy": "https://m.ahstatic.com/is/image/accorhotels/aja_p_7252-01%3A8by10?dpr=on%2C1.5&fmt=jpg&hei=1178&qlt=80&wid=943", "The Emory": "https://regardingluxury.com/wp-content/uploads/2024/12/The-Emory-London-Exterior.jpg"};
const hotelGalleries={"The Dorchester": ["assets/dorchester-1.jpg", "assets/dorchester-2.jpg", "assets/dorchester-3.jpg", "assets/dorchester-4.jpg"], "Claridge’s": ["assets/claridges-1.jpg", "assets/claridges-2.jpg", "assets/claridges-3.jpg", "assets/claridges-4.jpg"], "The Connaught": ["https://library.maybourne.com/transform/e3053454-e537-4b4f-963a-fa3bd8f0f8be/CON-INTERIOR-LOBBY-03?format=webp&io=transform%3Afill%2Cwidth%3A1200%2Cheight%3A800&quality=88&resolution=high", "https://library.maybourne.com/transform/c2b2da05-98b0-4795-aaa9-c5e7dc59339f/CON-CONNAUGHT-SUITE-305-01-jpg?format=webp&io=transform%3Afill%2Cwidth%3A1200%2Cheight%3A800&quality=88&resolution=high", "https://library.maybourne.com/transform/873faac7-6866-41df-9172-31f91ca35f8d/CON-CONNAUGHT-SUITE-205-03-jpg?format=webp&io=transform%3Afill%2Cwidth%3A1200%2Cheight%3A800&quality=88&resolution=high", "https://library.maybourne.com/transform/4f880109-1833-466b-93bd-6dbacccf77d9/CON-CONNAUGHT-SUITE-205-05-jpg?format=webp&io=transform%3Afill%2Cwidth%3A1200%2Cheight%3A800&quality=88&resolution=high"], "Four Seasons Park Lane": ["assets/four-seasons-park-lane-1.png", "assets/four-seasons-park-lane-2.png", "assets/four-seasons-park-lane-3.png", "assets/four-seasons-park-lane-4.png", "assets/four-seasons-park-lane-5.png"], "Mandarin Oriental Hyde Park": ["https://press.mandarinoriental.com/wp-content/uploads/2026/01/5776c7a509abafc6d5d4cc217d12093a-l.jpg", "https://press.mandarinoriental.com/wp-content/uploads/2025/11/43dfca0ebda4f7ee191d244d4415183b-l.jpg", "https://press.mandarinoriental.com/wp-content/uploads/2025/12/39092cf586fabd60f4c58d49dd60c604-l.jpg", "https://mandarin-oriental.epresspack.me/storage/clients/822/molon-icon-award-for-media-centre_1764320039.jpg"], "Bvlgari Hotel London": ["https://www.bulgarihotels.com/.imaging/bhr-standard-small-jpg/dam/LONDON/THE-HOTEL/Hotel-Facade_gallery.jpg/jcr%3Acontent", "https://www.bulgarihotels.com/.imaging/bhr-standard-small-jpg/dam/LONDON/THE-HOTEL/Bvlgari-Hotel-London-The-Bvlgari-Lounge-Fireplace.jpg/jcr%3Acontent", "https://www.bulgarihotels.com/.imaging/bhr-standard-small-jpg/dam/LONDON/Accommodation/SUITES/Bvlgari-Suite-VI---Dining-Room.jpg/jcr%3Acontent", "https://www.bulgarihotels.com/.imaging/bhr-standard-small-jpg/dam/LONDON/New-Foto/BvlgariHotelLondon_TheBvlgariSpa_Pool_1_HR.jpg/jcr%3Acontent"], "The Berkeley": ["https://library.maybourne.com/transform/80652645-025b-4fb4-be42-37f1ed17729d/BER-EXTERIOR-03?format=webp&io=transform%3Afill%2Cwidth%3A1600%2Cheight%3A1000&quality=88&resolution=high", "https://library.maybourne.com/transform/b96f728d-a8f8-40ea-95b3-496c9aa6caf7/BER-KNIGHTSBRIDGE-PAVILION-PENTHOUSE-03?format=webp&io=transform%3Afill%2Cwidth%3A1600%2Cheight%3A1000&quality=88&resolution=high", "https://library.maybourne.com/transform/3e4b8806-f24e-433a-9501-2badb97e7095/BER-HYDE-PARK-PENTHOUSE-12?format=webp&io=transform%3Afill%2Cwidth%3A1600%2Cheight%3A1000&quality=88&resolution=high", "https://library.maybourne.com/transform/39155b9a-bb25-4865-b277-7668d7295eca/SUR-BELGRAVIA-SWIMMING-POOL-21?format=webp&io=transform%3Afill%2Cwidth%3A1600%2Cheight%3A1000&quality=88&resolution=high"], "Jumeirah Carlton Tower": ["assets/jumeirah-carlton-tower-1.jpg", "assets/jumeirah-carlton-tower-2.jpg", "assets/jumeirah-carlton-tower-3.jpg", "assets/jumeirah-carlton-tower-4.jpg", "assets/jumeirah-carlton-tower-5.jpg"], "The Emory": ["https://library.maybourne.com/transform/88ad2d63-6ee5-4697-a23c-6ef23b617b9a/EMO-EXTERIOR-09-jpg?format=webp&io=transform%3Afill%2Cwidth%3A1600%2Cheight%3A1000&quality=88&resolution=high", "https://library.maybourne.com/transform/7fe8ee87-a8ca-433c-a042-086b9db112c4/EMO-THE-EMORY-PENTHOUSE-RR-01?format=webp&io=transform%3Afill%2Cwidth%3A1600%2Cheight%3A1000&quality=88&resolution=high", "https://library.maybourne.com/transform/6f4078cb-69f0-4e7e-bcab-6cb6131c2dd9/EMO-THE-EMORY-PENTHOUSE-RR-10-jpg?format=webp&io=transform%3Afill%2Cwidth%3A1600%2Cheight%3A1000&quality=88&resolution=high", "https://library.maybourne.com/transform/4044b21b-aede-445c-8706-474b5e072a99/SUR-BELGRAVIA-SWIMMING-POOL-21?format=webp&io=transform%3Afill%2Cwidth%3A1600%2Cheight%3A1000&quality=88&resolution=high"], "The Lanesborough": ["https://images.eu.ctfassets.net/og3b0tarlg4b/6dIwA5rUKcbmMSDZJn3BlL/87d4b8ed024ff5af8c76a76893342c42/COVER_IMAGE_LAN.png?w=2048", "https://images.eu.ctfassets.net/og3b0tarlg4b/23jm4qVrGjmOrW8FcG6tcJ/226f4cc4856d2054c40f76228d4efb37/room-EXEC-image-6e5b39-I2z9Wbpi7E2779zqZYIW5Q_Executive__2_.jpg?w=1600", "https://images.eu.ctfassets.net/og3b0tarlg4b/2p111YYKVVFZe8K1ZDZRYe/029119cd5c06fd6457d9cc8498268f18/PJ012306-HD.jpg?w=1600", "https://images.eu.ctfassets.net/og3b0tarlg4b/23fCRq3Q2hDrOFeDQ6M6sU/d239982c9f6bfa385b33b367dd47c648/room-RS-image-The_Lanesborough_-_Royal_Suite_1_S.jpg?w=1600"], "45 Park Lane": ["assets/45-park-lane-1.jpg", "assets/45-park-lane-2.jpg", "assets/45-park-lane-3.jpg", "assets/45-park-lane-4.jpg", "assets/45-park-lane-5.jpg"], "The Goring": ["https://www.thegoring.com/media/jqhjs5br/8-h2-homepage.jpg?width=1600&quality=88", "https://www.thegoring.com/media/kekdf5hu/belgravia-suite-1.jpg?width=1600&quality=88", "https://www.thegoring.com/media/3j0ppxai/1-header-royal-suite.jpg?width=1600&quality=88", "https://www.thegoring.com/media/5tbld0un/4-h2-afternoon-tea-4.png?width=1600&quality=88"], "The Hari": ["https://www.thehari.com/london/wp-content/uploads/sites/4/2020/06/Hotel-Exterior.webp", "https://www.thehari.com/london/wp-content/uploads/sites/4/2020/05/Hari-Lobby.webp", "https://www.thehari.com/london/wp-content/uploads/sites/4/2020/06/King-Deluxe_Hero.webp", "https://www.thehari.com/london/wp-content/uploads/sites/4/2023/06/The-Library-Suite_Bedroom.webp"], "The Peninsula London": ["assets/peninsula-london-1.jpg", "assets/peninsula-london-2.jpg", "assets/peninsula-london-3.jpg", "assets/peninsula-london-4.jpg"], "Mandarin Oriental Mayfair": ["assets/mandarin-oriental-mayfair-1.jpg", "assets/mandarin-oriental-mayfair-2.jpg", "assets/mandarin-oriental-mayfair-3.jpg", "assets/mandarin-oriental-mayfair-4.jpg"], "The Langham, London": ["https://assets.langhamhotels.com/is/image/langhamhotelsstage/tllon_exterior_birds_eye_view_2023?wid=1600&hei=1000&fit=crop", "https://assets.langhamhotels.com/is/image/langhamhotelsstage/TLLON_Sterling_Suite_Drawing_Room?wid=1600&hei=1000&fit=crop", "https://assets.langhamhotels.com/is/image/langhamhotelsstage/TLLON_Infinity_Suite_Living_Room_3?wid=1600&hei=1000&fit=crop", "https://assets.langhamhotels.com/is/image/langhamhotelsstage/TLLON_Chuan_Spa_Reception_01?wid=1600&hei=1000&fit=crop"], "The Landmark London": ["https://www.landmarklondon.co.uk/wp-content/uploads/2023/12/1-Atrium-edited-1-1800x781.jpg", "https://www.landmarklondon.co.uk/wp-content/uploads/2024/06/The-Landmark-Suite-Interior1975-1-1800x1200.jpg", "https://www.landmarklondon.co.uk/wp-content/uploads/2026/07/DSC_9923-Web-Res.jpg", "https://commons.wikimedia.org/wiki/Special:Redirect/file/The%20Landmark%20London%20Hotel%20-%20geograph.org.uk%20-%208278418.jpg"], "The Marylebone Hotel": ["https://www.doylecollection.com/var/doyle/storage/images/media/doyle-redesign/images/hotels/marylebone/gallery/suite/413945-1-eng-US/suite.jpg", "https://www.doylecollection.com/var/doyle/storage/images/media/doyle-redesign/images/hotels/marylebone/gallery/classic-room-1-king-bed/413990-5-eng-US/classic-room-1-king-bed.jpg", "https://www.doylecollection.com/var/doyle/storage/images/media/doyle-redesign/images/hotels/marylebone/gallery/swimming-pool/446122-6-eng-US/swimming-pool.jpg", "https://www.doylecollection.com/var/doyle/storage/images/media/doyle-redesign/images/hotels/marylebone/gallery/terrace-suites/472139-1-eng-US/terrace-suites.jpg"], "Raffles London at The OWO": ["https://m.ahstatic.com/is/image/accorhotels/aja_p_6549-43?dpr=on,2&qlt=90", "https://www.raffles.com/adobe/dynamicmedia/deliver/dm-aid--42e2fe7f-f46f-447b-a665-ea663d67b423/raffles-london-churchill-suite-lounge-dscf9824.jpg?preferwebp=true&quality=90", "https://www.raffles.com/adobe/dynamicmedia/deliver/dm-aid--38b9f49c-4ff4-49db-a799-38669780a34c/raffles-london-spa-treatment-dscf8756-with-talent.jpg?preferwebp=true&quality=90", "https://m.ahstatic.com/is/image/accorhotels/aja_p_7181-07?dpr=on,2&qlt=90"], "Corinthia London": ["https://www.corinthia.com/globalassets/hotel-london/images/exterior/corinthia-london-exterior.jpg?height=1000&quality=92&rmode=crop&rxy=0.5%2C0.5&width=1600", "https://www.corinthia.com/globalassets/hotel-london/images/lobby/corinthia-london-lobby.jpg?height=1000&quality=92&rmode=crop&rxy=0.5%2C0.5&width=1600", "https://www.corinthia.com/globalassets/a_new-folders-organisation-project/properties/london/owned-photography/interior/rooms--suites/penthouses/musicians-penthouse/corinthia-london-musicians-penthouse-bedroom-day.jpg?height=1000&quality=92&rmode=crop&rxy=0.51%2C0.6&width=1600", "https://www.corinthia.com/globalassets/hotel-london/images/wellness/corinthia-london-biome-spa-jacuzzi.jpg?height=1000&quality=92&rmode=crop&width=1600"], "The Savoy": ["assets/savoy-1.jpg", "assets/savoy-2.jpg", "assets/savoy-3.jpg", "assets/savoy-4.jpg"], "Rosewood London": ["https://picasso.rosewoodhotelgroup.com/transform/d89d95ec-9916-4267-b30a-649737e309dc/RWLDN_Global_3-0_Brand-com_Assets_3-0_Brand-com_Assets_PublicSpaces_Courtyard_9", "https://picasso.rosewoodhotelgroup.com/transform/194e240e-5153-45aa-bea2-36132a0dad39/RWLDN_3-0_Brand-com_Assets_Accommodation_Suites_JuniorSuite_2", "https://picasso.rosewoodhotelgroup.com/transform/8b869246-3d46-4719-a8c6-e7bd880d9bec/RWLDN_3-0_Brand-com_Assets_Accommodation_Suites_DeluxeSuite_2", "https://picasso.rosewoodhotelgroup.com/transform/4b327583-c0f2-444c-b371-f97103cf1594/RWLDN_3-0_Brand-com_Assets_ScarfesBar_ElenaVentura_3"], "Shangri-La The Shard": ["assets/shangrila-shard-1.jpg", "assets/shangrila-shard-2.jpg", "assets/shangrila-shard-3.jpg", "assets/shangrila-shard-4.jpg"]};
let lang=localStorage.getItem("brooksLang")||"en",currentArea="knightsbridge",currentFilter="all";
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.body.dir=document.documentElement.dir;document.querySelectorAll("[data-i18n]").forEach(e=>{const k=e.dataset.i18n;if(tr[lang][k])e.textContent=tr[lang][k]});document.querySelectorAll("#langSwitch span").forEach(e=>e.classList.toggle("active",e.dataset.lang===lang));localStorage.setItem("brooksLang",lang);renderArea(currentArea);renderCollection(currentFilter)}
document.getElementById("langSwitch").onclick=()=>{lang=lang==="en"?"ar":"en";applyLang()};

const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});document.querySelectorAll(".reveal").forEach(e=>obs.observe(e));
window.addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;document.getElementById("progress").style.width=((scrollY/h)*100)+"%"});

const ci=document.getElementById("checkin"),co=document.getElementById("checkout");ci.min=new Date().toISOString().slice(0,10);ci.onchange=()=>{let d=new Date(ci.value);if(!isNaN(d)){d.setDate(d.getDate()+1);co.min=d.toISOString().slice(0,10)}};

function enquire(hotel){const msg=lang==="ar"?`مرحباً بروكس كونسيرج، أود الحصول على السعر الخاص.\\nالفندق: ${hotel}\\nالمنطقة: ${areas[currentArea].kicker}\\nالوصول: ${ci.value||"غير محدد"}\\nالمغادرة: ${co.value||"غير محدد"}\\nالضيوف: ${document.getElementById("guests").value}\\nالغرف: ${document.getElementById("rooms").value}`:`Hello Brooks Concierge, I would like your private rate.\\nHotel: ${hotel}\\nArea: ${areas[currentArea].kicker}\\nCheck-in: ${ci.value||"Not selected"}\\nCheck-out: ${co.value||"Not selected"}\\nGuests: ${document.getElementById("guests").value}\\nRooms: ${document.getElementById("rooms").value}`;window.open("https://wa.me/447862292256?text="+encodeURIComponent(msg),"_blank")}

function renderArea(key){currentArea=key;const a=areas[key];document.getElementById("areaSelect").value=key;
function initAreaHotelLuxury(){
  const cards=document.querySelectorAll("#areaHotelGrid .luxury-area-card");
  const reveal=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add("luxury-visible");reveal.unobserve(e.target)}
    })
  },{threshold:.18});
  cards.forEach(card=>{
    reveal.observe(card);
    const preview=card.querySelector(".area-hotel-preview");
    card.addEventListener("mouseenter",()=>preview?.setAttribute("aria-hidden","false"));
    card.addEventListener("mouseleave",()=>preview?.setAttribute("aria-hidden","true"));
    card.addEventListener("focusin",()=>preview?.setAttribute("aria-hidden","false"));
    card.addEventListener("focusout",()=>preview?.setAttribute("aria-hidden","true"));
  });
}

document.querySelectorAll("#areaTabs button").forEach(b=>b.classList.toggle("active",b.dataset.area===key));document.getElementById("areaImage").style.backgroundImage=`url("${a.image}")`;document.getElementById("areaKicker").textContent=a.kicker;document.getElementById("areaName").textContent=a.title[lang];document.getElementById("areaStory").textContent=a.story[lang];document.getElementById("areaHighlights").innerHTML=a.highlights.map(h=>`<div><strong>${h[0]}</strong><small>${h[1]}</small></div>`).join("");document.getElementById("areaHotelsTitle").textContent=(lang==="ar"?"فنادق بروكس المقترحة في ":"Brooks recommendations in ")+a.kicker;document.getElementById("areaHotelGrid").innerHTML=a.hotels.map((h,i)=>{
const match=collection.find(x=>x[0]===h[0]);
const images=(hotelGalleries[h[0]]||[]).filter(Boolean);
const image=images[0]||hotelImages[h[0]]||a.image;
const story=match?match[3]:h[3];
const tags=match?match[2]:[];
const specialty=lang==="ar"?"لماذا يوصي بروكس بهذا الفندق":"WHY BROOKS RECOMMENDS IT";
const stayLabel=lang==="ar"?"إقامة مميزة":"SIGNATURE STAY";
return `<article class="area-hotel-card luxury-area-card" style="--reveal-delay:${i*90}ms">
<span>${h[1]}</span><h4>${h[0]}</h4><p><strong>${h[2]}</strong><br>${h[3]}</p>
<button data-hotel="${h[0]}">${tr[lang].private_rate}</button>
<div class="area-hotel-preview" aria-hidden="true">
  <div class="area-preview-image" style="background-image:url('${image}')">
    <div class="area-preview-shade"></div>
    <div class="area-preview-location">${h[1]}</div>
  </div>
  <div class="area-preview-copy">
    <div class="area-preview-kicker">${stayLabel}</div>
    <h5>${h[0]}</h5>
    <div class="area-preview-rule"><i></i></div>
    <strong class="area-preview-specialty">${h[2]}</strong>
    <p>${story}</p>
    ${tags.length?`<div class="area-preview-tags">${tags.map(t=>`<em>${t.replace("park","park views")}</em>`).join("")}</div>`:""}
    <small>${specialty}</small>
    <button data-hotel="${h[0]}">${tr[lang].private_rate}</button>
  </div>
</div>
</article>`}).join("");
document.querySelectorAll("#areaHotelGrid button").forEach(b=>b.onclick=()=>enquire(b.dataset.hotel));
initAreaHotelLuxury()}
document.querySelectorAll("#areaTabs button").forEach(b=>b.onclick=()=>renderArea(b.dataset.area));
document.getElementById("browseArea").onclick=()=>{renderArea(document.getElementById("areaSelect").value);document.getElementById("areas").scrollIntoView({behavior:"smooth"})};

function renderCollection(filter){
currentFilter=filter;
const rows=collection.filter(x=>filter==="all"||x[2].includes(filter));
document.getElementById("collectionGrid").innerHTML=rows.map((h,i)=>{
  const images=(hotelGalleries[h[0]]||[]).filter(Boolean);
  let visual;
  if(images.length){
    const slides=images.map((src,n)=>`<div class="hotel-gallery-slide${n===0?" active":""}"><img src="${src}" alt="${h[0]} hotel image ${n+1}" loading="lazy"></div>`).join("");
    const dots=images.length>1?`<div class="hotel-gallery-dots">${images.map((_,n)=>`<button type="button" aria-label="Image ${n+1}" data-gallery-dot="${n}" class="${n===0?"active":""}"></button>`).join("")}</div>`:"";
    visual=`<div class="collection-visual hotel-gallery" data-hotel-gallery="${h[0]}" data-gallery-index="0">
      <div class="hotel-gallery-track">${slides}</div>
      <span class="area-label">${h[1]}</span>
      ${images.length>1?`<button type="button" class="gallery-arrow prev" aria-label="Previous image">‹</button><button type="button" class="gallery-arrow next" aria-label="Next image">›</button>`:""}
      ${dots}
    </div>`;
  }else{
    visual=`<div class="collection-visual hotel-photo pending-photo"><div class="pending-inner"><strong>${h[0]}</strong><span>Exact hotel image slot</span></div><span class="area-label">${h[1]}</span></div>`;
  }
  return `<article class="collection-card">${visual}<div class="collection-body"><h3>${h[0]}</h3><p>${h[3]}</p><div class="tag-row">${h[2].map(t=>`<span>${t}</span>`).join("")}</div><button data-collection-hotel="${h[0]}">${tr[lang].private_rate}</button></div></article>`;
}).join("");
document.querySelectorAll("[data-collection-hotel]").forEach(b=>b.onclick=()=>enquire(b.dataset.collectionHotel));
initHotelGalleries();
}

let galleryTimer=null;
function showGallerySlide(gallery,index){
  const slides=[...gallery.querySelectorAll(".hotel-gallery-slide")];
  if(!slides.length)return;
  index=(index+slides.length)%slides.length;
  gallery.dataset.galleryIndex=String(index);
  slides.forEach((s,i)=>s.classList.toggle("active",i===index));
  gallery.querySelectorAll("[data-gallery-dot]").forEach((d,i)=>d.classList.toggle("active",i===index));
}
function initHotelGalleries(){
  document.querySelectorAll(".hotel-gallery").forEach(gallery=>{
    const slides=gallery.querySelectorAll(".hotel-gallery-slide");
    if(slides.length<2)return;
    const next=()=>showGallerySlide(gallery,Number(gallery.dataset.galleryIndex||0)+1);
    gallery.querySelector(".gallery-arrow.next")?.addEventListener("click",e=>{e.stopPropagation();next()});
    gallery.querySelector(".gallery-arrow.prev")?.addEventListener("click",e=>{e.stopPropagation();showGallerySlide(gallery,Number(gallery.dataset.galleryIndex||0)-1)});
    gallery.querySelectorAll("[data-gallery-dot]").forEach(d=>d.addEventListener("click",e=>{e.stopPropagation();showGallerySlide(gallery,Number(d.dataset.galleryDot))}));
    let timer=setInterval(next,3600);
    const pause=()=>{clearInterval(timer)};
    const resume=()=>{clearInterval(timer);timer=setInterval(next,3600)};
    gallery.addEventListener("mouseenter",pause);
    gallery.addEventListener("mouseleave",resume);
    gallery.addEventListener("focusin",pause);
    gallery.addEventListener("focusout",resume);
  });
}
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderCollection(b.dataset.filter)});
applyLang();renderArea("knightsbridge");renderCollection("all");
