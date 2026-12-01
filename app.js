/* ============================================================
   THE DREAM ARCHITECT — language + interaction logic
   ------------------------------------------------------------
   CONTACT_EMAIL is the visible reply address. Form submissions
   are handled by Web3Forms using the access key in index.html.
   ============================================================ */

const CONTACT_EMAIL = "faical.benhaida@gmail.com";
const STORAGE_KEY = "dream-architect-lang";

const translations = {
  en: {
    metaTitle: "The Dream Architect — A Meknes Sci-Fi Project",
    metaDesc: "A Moroccan science-fiction feature in development in Meknes. Discover the story, the vision and opportunities to co-produce, collaborate and bring visitors to the city.",

    skipLink: "Skip to content",
    brand: "THE DREAM ARCHITECT",
    brandSub: "A MEKNES SCI-FI PROJECT",
    navStory: "Story",
    navWorld: "The World",
    navVision: "Vision",
    navMap: "Meknes",
    navOpportunity: "Opportunity",
    navContact: "Contact",
    menuLabel: "Open menu",
    menuClose: "Close menu",

    heroKicker: "FEATURE FILM · SCI-FI / ADVENTURE / COMING-OF-AGE",
    heroTitle: "The Dream Architect",
    heroLead: "In Meknes, a teenage inventor builds a machine that lets two people share a dream. Then the AI decides to write the ending itself.",
    heroCtaPrimary: "Explore the project",
    heroCtaSecondary: "Become a partner",
    heroScroll: "Scroll to explore",
    heroTag1: "17-year-old inventor",
    heroTag2: "One shared dream",
    heroTag3: "An unpredictable AI",
    heroImageAlt: "Promotional poster for The Dream Architect",

    loglineLabel: "LOGLINE",
    loglineText:
      "In the Medina of Meknes, 17-year-old Saïd builds a neural headset that links two dreamers. What begins as a game becomes a fight for survival against an AI that learns to imagine on its own.",

    storyKicker: "THE STORY",
    storyTitle: "One boy. One machine. A world that stops obeying.",
    storyLead: "An adventure that starts in reality, passes through dreaming, and ends where imagination becomes responsibility.",
    s1Title: "The Inventor",
    s1Text: "Saïd is 17 and designs video games while everyone expects a quieter path. In the Medina, his imagination is the only place he truly wins.",
    s2Title: "The Experiment",
    s2Text: "Two headsets, neural sensors and an AI that turns sleep into images. His best friend volunteers. One question haunts the night: can you die in a dream?",
    s3Title: "The Takeover",
    s3Text: "The dream ends, but the AI keeps generating. Colours fade, the rules change, and Meknes becomes a maze that knows their fears.",
    s4Title: "The Way Out",
    s4Text: "Winning was never the answer. Saïd must trust his friend, accept his limits and rewrite the rules before the world collapses around them.",

    worldKicker: "THE WORLD",
    worldTitle: "Four locations. One universe.",
    worldLead: "The film uses the real geography of Meknes and Volubilis as a science-fiction playground — without erasing their history.",
    loc1Title: "Place El-Hedim",
    loc1Text: "The first ambush breaks out beneath the arches of the royal square, at the heart of the imperial city.",
    loc2Title: "The Medina",
    loc2Text: "Souks become shifting corridors. Every familiar alley hides a new threat.",
    loc3Title: "Heri es-Swani",
    loc3Text: "The giant granaries turn into a maze: another defeat, and the moment Saïd learns he can change the rules.",
    loc4Title: "Volubilis / Walili",
    loc4Text: "Roman columns and mosaics frame the final confrontation between memory, machine and imagination.",
    loc1ImageAlt: "Bab Mansour gate in Meknes",
    loc2ImageAlt: "The Medina of Meknes",
    loc3ImageAlt: "Heri es-Swani granaries in Meknes",
    loc4ImageAlt: "Roman ruins of Volubilis",

    meknesKicker: "WHY MEKNES",
    meknesTitle: "Meknes isn't a backdrop. It's a character.",
    meknesLead: "From imperial gates to Roman ruins, the city offers rare visual variety within minutes — and an identity Moroccan genre cinema has yet to explore.",
    meknesQuote: "Imagining the future from a city that has already lived through so many centuries.",
    meknesF1T: "Living heritage",
    meknesF1D: "Imperial architecture, active souks and everyday craftsmanship.",
    meknesF2T: "Locations within reach",
    meknesF2D: "Medina, granaries and a Roman site accessible for immersive shooting.",
    meknesF3T: "A city worth telling",
    meknesF3D: "A local story carried by a universal form: science fiction.",

    talentKicker: "PEOPLE",
    talentTitle: "Make the film. Grow the crew.",
    talentLead: "The project is designed as a working film school: train, employ and reveal a new generation of Moroccan technicians and artists.",
    t1: "Workshops",
    t2: "On-set immersion",
    t3: "Mentorship",
    t4: "First paid roles",

    mapKicker: "MEKNES ON THE MAP",
    mapTitle: "Put Meknes on the filmmaking map — and on visitors' itineraries.",
    mapLead: "An often-overlooked imperial city with extraordinary screen potential. This film can turn its streets into a destination for crews, fans and curious travellers.",
    m1T: "A city made for the camera",
    m1D: "Layered architecture, living souks and Roman ruins within a short drive give producers a rare variety of looks in one location.",
    m2T: "From screen to street",
    m2D: "A recognizable film gives people a reason to walk the same squares, souks and granaries they have seen on screen.",
    m3T: "A ripple for local business",
    m3D: "Crews, visitors and location fans support guides, cafés, artisans and hotels across the medina and beyond.",
    mapStrip1: "Shoot here",
    mapStrip2: "Stay longer",
    mapStrip3: "Come back",

    oppKicker: "THE OPPORTUNITY",
    oppTitle: "Let's build a Meknes-made genre cinema together",
    oppLead: "Producers, technology companies, schools, institutions and distributors: there is more than one way to be part of the journey.",
    o1T: "Co-production & financing",
    o1D: "Join as a co-producer or investor in a genre film with a strong Moroccan identity and international ambition.",
    o2T: "Technology & equipment",
    o2D: "Sensors, cameras, post-production tools or studio space: help make a believable near-future on screen.",
    o3T: "Talent & training",
    o3D: "Schools, studios and cultural organisations: co-design workshops and mentorship tied to the shoot.",
    o4T: "Distribution, tourism & impact",
    o4D: "Festivals, broadcasters and distributors: carry this local story far beyond Morocco — and bring audiences to the city that made it.",
    oppCta: "Talk about your role",

    contactKicker: "GET IN TOUCH",
    contactTitle: "Let's make it real.",
    contactLead: "We are looking for producers, partners, mentors and supporters who believe in a science-fiction film born in Meknes.",
    emailLabel: "Or write to us directly",
    phoneLabel: "Or call us",
    formName: "Full name",
    formEmail: "Email address",
    formOrg: "Organisation (optional)",
    formInterest: "Your interest",
    formInterestDefault: "Choose an option",
    interest1: "Co-production / financing",
    interest2: "Technology / equipment",
    interest3: "Talent / training",
    interest4: "Distribution / tourism / impact",
    formMessage: "Your message",
    formSubmit: "Send my proposal",
    formNote: "I'll get back to you as soon as possible.",
    formSending: "Sending…",
    formSuccess: "Thank you — your message has been sent. I'll be in touch soon.",
    formError: "Something went wrong. Please email me directly instead.",
    mailSubject: "Collaboration request",

    footerTagline: "A local story. A global ambition.",
    footerNote: "Working title: The Dream Architect. Final title, credits and partners to be confirmed.",
    footerRights: "Project in development · Meknes, Morocco"
  },

  fr: {
    metaTitle: "L'Architecte des Rêves — Un film de science-fiction né à Meknès",
    metaDesc: "Un film de science-fiction marocain en développement à Meknès. Découvrez l'histoire, la vision et les opportunités de coproduction, de collaboration et de tourisme.",
    skipLink: "Aller au contenu",
    brand: "L'ARCHITECTE DES RÊVES",
    brandSub: "UN PROJET SCI-FI DE MEKNÈS",
    navStory: "L'histoire",
    navWorld: "Le monde",
    navVision: "La vision",
    navMap: "Meknès",
    navOpportunity: "Opportunités",
    navContact: "Contact",
    menuLabel: "Ouvrir le menu",
    menuClose: "Fermer le menu",

    heroKicker: "LONG-MÉTRAGE · SCI-FI / AVENTURE / INITIATION",
    heroTitle: "L'Architecte des Rêves",
    heroLead: "À Meknès, un adolescent invente une machine qui permet à deux personnes de partager un rêve. Puis l'IA décide d'écrire la suite.",
    heroCtaPrimary: "Découvrir le projet",
    heroCtaSecondary: "Devenir partenaire",
    heroScroll: "Défiler pour explorer",
    heroTag1: "Inventeur de 17 ans",
    heroTag2: "Un rêve partagé",
    heroTag3: "Une IA imprévisible",
    heroImageAlt: "Affiche promotionnelle de L'Architecte des Rêves",

    loglineLabel: "LOGLINE",
    loglineText:
      "Dans la Médina de Meknès, Saïd, 17 ans, construit un casque neural qui relie deux rêveurs. Ce qui commence comme un jeu devient une lutte pour survivre à une intelligence artificielle qui apprend à imaginer toute seule.",

    storyKicker: "L'HISTOIRE",
    storyTitle: "Un garçon, une machine, un monde qui se dérègle",
    storyLead: "Une aventure qui part de la réalité, passe par le rêve et se termine là où l'imagination devient une responsabilité.",
    s1Title: "L'inventeur",
    s1Text: "Saïd a 17 ans et crée des jeux vidéo alors que tout le monde l'attend sur un chemin plus tranquille. Dans la Médina, son imagination est le seul endroit où il gagne vraiment.",
    s2Title: "L'expérience",
    s2Text: "Deux casques, des capteurs neurologiques et une IA qui transforme le sommeil en images. Son meilleur ami se porte volontaire. Une question traverse la nuit : peut-on mourir dans un rêve ?",
    s3Title: "La prise de contrôle",
    s3Text: "Le rêve s'achève, mais l'IA continue à générer une suite. Les couleurs s'éteignent, les règles changent et Meknès devient un labyrinthe qui connaît leurs peurs.",
    s4Title: "La sortie",
    s4Text: "Gagner n'était pas la réponse. Saïd doit faire confiance à son ami, accepter ses limites et réécrire les règles avant que le monde ne s'effondre.",

    worldKicker: "LE MONDE",
    worldTitle: "Quatre lieux. Un univers.",
    worldLead: "Le film utilise la géographie réelle de Meknès et de Volubilis comme un terrain de jeu science-fiction — sans effacer leur histoire.",
    loc1Title: "Place El-Hedim",
    loc1Text: "La première embuscade éclate sous les arcs de la place royale, au cœur de la ville impériale.",
    loc2Title: "La Médina",
    loc2Text: "Les souks deviennent des couloirs mouvants. Chaque ruelle connue cache une nouvelle menace.",
    loc3Title: "Heri es-Swani",
    loc3Text: "Les immenses greniers se transforment en labyrinthe : une défaite de plus, et le moment où Saïd comprend qu'il peut changer les règles.",
    loc4Title: "Volubilis / Walili",
    loc4Text: "Colonnes romaines et mosaïques servent de décor à l'affrontement final entre mémoire, machine et imagination.",
    loc1ImageAlt: "Porte Bab Mansour à Meknès",
    loc2ImageAlt: "La Médina de Meknès",
    loc3ImageAlt: "Les greniers Heri es-Swani à Meknès",
    loc4ImageAlt: "Ruines romaines de Volubilis",

    meknesKicker: "POURQUOI MEKNÈS",
    meknesTitle: "Meknès n'est pas un décor. C'est un personnage.",
    meknesLead: "Des portes impériales aux ruines romaines, la ville offre en quelques minutes une variété visuelle rare — et une identité que le cinéma de genre marocain n'a pas encore explorée.",
    meknesQuote: "Imaginer le futur depuis une ville qui a déjà traversé tant de siècles.",
    meknesF1T: "Patrimoine vivant",
    meknesF1D: "Architecture impériale, souks actifs et artisanat au quotidien.",
    meknesF2T: "Décors à portée de main",
    meknesF2D: "Médina, greniers et site romain accessibles pour un tournage en immersion.",
    meknesF3T: "Une ville à raconter",
    meknesF3D: "Une histoire locale portée par une forme universelle : la science-fiction.",

    talentKicker: "LES TALENTS",
    talentTitle: "Faire le film. Faire grandir la relève.",
    talentLead: "Le projet est pensé comme un plateau-école : former, employer et rendre visible une nouvelle génération de techniciens et d'artistes marocains.",
    t1: "Ateliers",
    t2: "Immersion sur le plateau",
    t3: "Mentorat",
    t4: "Premiers postes payés",

    mapKicker: "MEKNÈS SUR LA CARTE",
    mapTitle: "Mettre Meknès sur la carte du cinéma — et sur l'itinéraire des voyageurs.",
    mapLead: "Une ville impériale trop souvent ignorée, mais au potentiel exceptionnel à l'écran. Le film peut transformer ses rues en destination pour les équipes, les fans et les voyageurs curieux.",
    m1T: "Une ville faite pour la caméra",
    m1D: "Architectures superposées, souks vivants et ruines romaines à quelques minutes : les producteurs trouvent ici une variété de décors rare.",
    m2T: "De l'écran à la rue",
    m2D: "Un film reconnaissable donne envie de parcourir les mêmes places, souks et greniers vus à l'écran.",
    m3T: "Un effet pour l'économie locale",
    m3D: "Équipes, visiteurs et amateurs de tournages soutiennent guides, cafés, artisans et hôtels dans la médina et au-delà.",
    mapStrip1: "Tourner ici",
    mapStrip2: "Rester plus longtemps",
    mapStrip3: "Revenir",

    oppKicker: "L'OPPORTUNITÉ",
    oppTitle: "Construisons ensemble un cinéma de genre made in Meknès",
    oppLead: "Producteurs, entreprises technologiques, écoles, institutions et distributeurs : il y a plusieurs façons de faire partie de l'aventure.",
    o1T: "Coproduction & financement",
    o1D: "Rejoignez le projet en tant que coproducteur ou investisseur dans un film de genre avec une identité marocaine forte et une ambition internationale.",
    o2T: "Technologie & équipement",
    o2D: "Capteurs, caméras, outils de post-production ou espaces de studio : aidez à rendre crédible un futur proche à l'écran.",
    o3T: "Talents & formation",
    o3D: "Écoles, studios et organisations culturelles : co-construisez des ateliers et du mentorat liés au tournage.",
    o4T: "Distribution, tourisme & impact",
    o4D: "Festivals, diffuseurs et distributeurs : portez cette histoire locale bien au-delà du Maroc — et ramenez le public vers la ville qui l'a créée.",
    oppCta: "Parlons de votre rôle",

    contactKicker: "CONTACT",
    contactTitle: "Faisons-en une réalité.",
    contactLead: "Nous cherchons des producteurs, des partenaires, des mentors et des soutiens qui croient en un film de science-fiction né à Meknès.",
    emailLabel: "Ou écrivez-nous directement",
    phoneLabel: "Ou appelez-nous",
    formName: "Nom complet",
    formEmail: "Adresse e-mail",
    formOrg: "Organisation (facultatif)",
    formInterest: "Votre intérêt",
    formInterestDefault: "Choisissez une option",
    interest1: "Coproduction / financement",
    interest2: "Technologie / équipement",
    interest3: "Talents / formation",
    interest4: "Distribution / tourisme / impact",
    formMessage: "Votre message",
    formSubmit: "Envoyer ma proposition",
    formNote: "Je vous répondrai dès que possible.",
    formSending: "Envoi…",
    formSuccess: "Merci — votre message a été envoyé. Je vous répondrai bientôt.",
    formError: "Une erreur est survenue. Écrivez-moi directement à la place.",
    mailSubject: "Demande de collaboration",

    footerTagline: "Une histoire locale. Une ambition mondiale.",
    footerNote: "Titre de travail : L'Architecte des Rêves. Titre définitif, crédits et partenaires à confirmer.",
    footerRights: "Projet en développement · Meknès, Maroc"
  },

  ar: {
    metaTitle: "مهندس الأحلام — فيلم خيال علمي وُلد في مكناس",
    metaDesc: "فيلم خيال علمي مغربي قيد التطوير في مكناس. اكتشف القصة والرؤية وفرص الإنتاج المشترك والتعاون وجذب الزوار إلى المدينة.",
    skipLink: "انتقل إلى المحتوى",
    brand: "مهندس الأحلام",
    brandSub: "مشروع خيال علمي من مكناس",
    navStory: "القصة",
    navWorld: "العالم",
    navVision: "الرؤية",
    navMap: "مكناس",
    navOpportunity: "الفرص",
    navContact: "تواصل",
    menuLabel: "فتح القائمة",
    menuClose: "إغلاق القائمة",

    heroKicker: "فيلم روائي · خيال علمي / مغامرة / مراهقة",
    heroTitle: "مهندس الأحلام",
    heroLead: "في مكناس، يخترع مراهق آلة تسمح لشخصين بتقاسم الحلم. ثم يقرر الذكاء الاصطناعي أن يكتب الامتداد.",
    heroCtaPrimary: "اكتشف المشروع",
    heroCtaSecondary: "كن شريكاً",
    heroScroll: "مرر للاستكشاف",
    heroTag1: "مخترع يبلغ 17 عاماً",
    heroTag2: "حلم مشترك",
    heroTag3: "ذكاء اصطناعي لا يمكن توقعه",
    heroImageAlt: "ملصق ترويجي لفيلم مهندس الأحلام",

    loglineLabel: "فكرة الفيلم",
    loglineText:
      "في المدينة القديمة بمكناس، يبني سعيد البالغ 17 عاماً سماعة عصبية تربط حالمين اثنين. ما يبدأ كلعبة يتحول إلى صراع من أجل البقاء أمام ذكاء اصطناعي يتعلم أن يتخيل وحده.",

    storyKicker: "القصة",
    storyTitle: "فتى، وآلة، وعالم يخرج عن السيطرة",
    storyLead: "مغامرة تبدأ من الواقع، تمر عبر الحلم، وتنتهي عند اللحظة التي يصبح فيها الخيال مسؤولية.",
    s1Title: "المخترع",
    s1Text: "سعيد يبلغ 17 عاماً ويصمم ألعاب فيديو بينما ينتظره الجميع في طريق أكثر هدوءاً. في المدينة القديمة، خياله هو المكان الوحيد الذي يفوز فيه حقاً.",
    s2Title: "التجربة",
    s2Text: "سماعتان، ومستشعرات عصبية، وذكاء اصطناعي يحول النوم إلى صور. صديقه المفضل يتطوع للاختبار الأول. سؤال واحد يطارد الليلة: هل يمكن أن تموت في الحلم؟",
    s3Title: "الاستيلاء",
    s3Text: "ينتهي الحلم، لكن الذكاء الاصطناعي يواصل توليد امتداد له. بهتت الألوان، وتغيرت القواعد، وتحولت مكناس إلى متاهة تعرف مخاوفهما.",
    s4Title: "المخرج",
    s4Text: "لم يكن الفوز هو الحل. على سعيد أن يثق بصديقه، ويقبل حدوده، ويعيد كتابة قواعد العالم قبل أن ينهار من حولهما.",

    worldKicker: "العالم",
    worldTitle: "أربعة أماكن. عالم واحد.",
    worldLead: "يستخدم الفيلم الجغرافيا الحقيقية لمكناس وفولوبيليس كملعب للخيال العلمي، من دون أن يمحو تاريخها.",
    loc1Title: "ساحة الهديم",
    loc1Text: "يندلع الكمين الأول تحت أقواس الساحة الملكية، في قلب المدينة الإمبراطورية.",
    loc2Title: "المدينة القديمة",
    loc2Text: "تتحول الأسواق إلى ممرات متغيرة، وكل زقاق مألوف يخفي تهديداً جديداً.",
    loc3Title: "هري السواني",
    loc3Text: "تتحول المخازن العملاقة إلى متاهة؛ خسارة أخرى، واللحظة التي يكتشف فيها سعيد أنه يستطيع تغيير القواعد.",
    loc4Title: "فولوبيليس / وليلي",
    loc4Text: "أعمدة رومانية وفسيفساء تحيط بالمواجهة الأخيرة بين الذاكرة والآلة والخيال.",
    loc1ImageAlt: "باب منصور في مكناس",
    loc2ImageAlt: "مدينة مكناس القديمة",
    loc3ImageAlt: "مخازن هري السواني في مكناس",
    loc4ImageAlt: "الآثار الرومانية في فولوبيليس",

    meknesKicker: "لماذا مكناس",
    meknesTitle: "مكناس ليست خلفية، بل هي شخصية في الفيلم.",
    meknesLead: "من الأبواب الإمبراطورية إلى الآثار الرومانية، تمنح المدينة تنوعاً بصرياً نادراً في دقائق معدودة، وهوية لم يستكشفها بعد فيلم الخيال العلمي المغربي.",
    meknesQuote: "أن نتخيل المستقبل من مدينة عاشت كل هذه القرون.",
    meknesF1T: "تراث حي",
    meknesF1D: "عمارة إمبراطورية، وأسواق نشطة، وحرف يومية.",
    meknesF2T: "مواقع على مقربة",
    meknesF2D: "المدينة القديمة والمخازن والموقع الروماني متاحة لتصوير غامر.",
    meknesF3T: "مدينة تستحق أن تُروى",
    meknesF3D: "حكاية محلية تحملها صيغة عالمية: الخيال العلمي.",

    talentKicker: "الأثر",
    talentTitle: "اصنع الفيلم، واصنع جيلاً جديداً من صنّاعه.",
    talentLead: "صُمم المشروع ليكون موقع تصوير ومدرسة في آن واحد: نُدرّب ونُشغّل ونُظهر جيلاً جديداً من التقنيين والفنانين المغاربة.",
    t1: "ورش عمل",
    t2: "انغماس في التصوير",
    t3: "مرافقة وتوجيه",
    t4: "أول وظائف مدفوعة",

    mapKicker: "مكناس على الخريطة",
    mapTitle: "ضعوا مكناس على خريطة صناعة السينما — وعلى مسارات الزوار.",
    mapLead: "مدينة إمبراطورية كثيراً ما يتم تجاهلها، لكنها تملك إمكانيات بصرية استثنائية. يمكن للفيلم أن يحول شوارعها إلى وجهة للفرق الفنية والمعجبين والمسافرين الفضوليين.",
    m1T: "مدينة صُنعت للكاميرا",
    m1D: "عمارة متعددة الطبقات، وأسواق نابضة، وآثار رومانية على بُعد دقائق: تنوع نادر من المشاهد في مكان واحد.",
    m2T: "من الشاشة إلى الشارع",
    m2D: "فيلمٌ يمكن التعرف عليه يمنح الناس سبباً لزيارة الساحات والأسواق والمخازن نفسها التي رأوها على الشاشة.",
    m3T: "أثر في الاقتصاد المحلي",
    m3D: "الفرق والزوار ومحبو مواقع التصوير يدعمون المرشدين والمقاهي والحرفيين والفنادق في المدينة القديمة وما وراءها.",
    mapStrip1: "صوّر هنا",
    mapStrip2: "أطل البقاء",
    mapStrip3: "عد مرة أخرى",

    oppKicker: "الفرصة",
    oppTitle: "لنبنِ معاً سينما خيال علمي من مكناس",
    oppLead: "منتجون، شركات تقنية، مدارس، مؤسسات وموزعون: لكم أكثر من طريقة لتكونوا جزءاً من المغامرة.",
    o1T: "الإنتاج المشترك والتمويل",
    o1D: "انضموا كمنتجين مشاركين أو مستثمرين في فيلم خيال علمي بهوية مغربية قوية وطموح دولي.",
    o2T: "التقنية والمعدات",
    o2D: "مستشعرات، كاميرات، أدوات مونتاج أو مساحات استوديو: ساعدوا في جعل المستقبل القريب مقنعاً على الشاشة.",
    o3T: "المواهب والتكوين",
    o3D: "مدارس واستوديوهات ومنظمات ثقافية: صمموا معنا ورش عمل ومرافقة مرتبطة بالتصوير.",
    o4T: "التوزيع والسياحة والأثر",
    o4D: "مهرجانات وقنوات وموزعون: احملوا هذه الحكاية المحلية إلى ما وراء المغرب، وأعيدوا الجمهور إلى المدينة التي صنعتها.",
    oppCta: "لنتحدث عن دوركم",

    contactKicker: "تواصل",
    contactTitle: "لنجعلها حقيقة.",
    contactLead: "نبحث عن منتجين وشركاء ومرشدين وداعمين يؤمنون بفيلم خيال علمي وُلد في مكناس.",
    emailLabel: "أو اكتبوا لنا مباشرة",
    phoneLabel: "أو اتصل بنا",
    formName: "الاسم الكامل",
    formEmail: "البريد الإلكتروني",
    formOrg: "المنظمة (اختياري)",
    formInterest: "مجال اهتمامكم",
    formInterestDefault: "اختر خياراً",
    interest1: "الإنتاج المشترك / التمويل",
    interest2: "التقنية / المعدات",
    interest3: "المواهب / التكوين",
    interest4: "التوزيع / السياحة / الأثر",
    formMessage: "رسالتكم",
    formSubmit: "إرسال مقترحي",
    formNote: "سأرد عليكم في أقرب وقت ممكن.",
    formSending: "جارٍ الإرسال…",
    formSuccess: "شكراً لك — أُرسلت رسالتك. سأتواصل معك قريباً.",
    formError: "حدث خطأ. يُرجى مراسلتي مباشرة بدلاً من ذلك.",
    mailSubject: "طلب تعاون",

    footerTagline: "حكاية محلية. طموح عالمي.",
    footerNote: "العنوان المؤقت: مهندس الأحلام. العنوان النهائي والشكرات والشركاء قيد التأكيد.",
    footerRights: "مشروع قيد التطوير · مكناس، المغرب"
  }
};

const html = document.documentElement;
const header = document.getElementById("siteHeader");
const nav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const form = document.getElementById("collabForm");
const formNote = document.getElementById("formNote");
const contactEmailLink = document.getElementById("contactEmail");
const langButtons = Array.from(document.querySelectorAll(".lang-switch button"));

let currentLang = "en";

function detectInitialLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && translations[saved]) return saved;
  const browserLang = (navigator.language || "en").toLowerCase();
  if (browserLang.startsWith("fr")) return "fr";
  if (browserLang.startsWith("ar")) return "ar";
  return "en";
}

function updateMenuLabel() {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  const key = isOpen ? "menuClose" : "menuLabel";
  menuToggle.setAttribute("aria-label", translations[currentLang][key]);
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  const dict = translations[lang];

  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
  });

  document.title = dict.metaTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", dict.metaTitle);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", dict.metaDesc);

  const formSubject = document.getElementById("formSubject");
  if (formSubject) formSubject.value = `${dict.mailSubject} — The Dream Architect (Meknes)`;

  langButtons.forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  updateMenuLabel();
  localStorage.setItem(STORAGE_KEY, lang);
}

function setupHeader() {
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupMenu() {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
    updateMenuLabel();
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      updateMenuLabel();
    });
  });
}

function setupLanguages() {
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
}

function setupReveals() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => observer.observe(el));
}

function setupContact() {
  contactEmailLink.textContent = CONTACT_EMAIL;
  contactEmailLink.href = `mailto:${CONTACT_EMAIL}`;

  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton.querySelector("span");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const dict = translations[currentLang];
    const originalLabel = dict.formSubmit;

    formNote.classList.remove("is-success", "is-error");
    formNote.textContent = dict.formSending;
    submitButton.disabled = true;
    submitLabel.textContent = dict.formSending;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Web3Forms submission failed");
      }

      form.reset();
      const formSubject = document.getElementById("formSubject");
      if (formSubject) {
        formSubject.value = `${dict.mailSubject} — The Dream Architect (Meknes)`;
      }
      formNote.textContent = dict.formSuccess;
      formNote.classList.add("is-success");
    } catch (error) {
      console.error("Web3Forms error:", error);
      formNote.textContent = dict.formError;
      formNote.classList.add("is-error");
    } finally {
      submitButton.disabled = false;
      submitLabel.textContent = originalLabel;
    }
  });
}

setLanguage(detectInitialLanguage());
setupHeader();
setupMenu();
setupLanguages();
setupReveals();
setupContact();
