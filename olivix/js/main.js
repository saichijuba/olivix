const SUPABASE_URL = "https://bikzjycltxebujqkzwjy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_U3OYoImsYib7hvYbHoeITA_E8fpqsHV";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

const translations = {
  fr: {
    navAbout: "OLIVIX",
    navDigital: "Digital",
    navLabs: "Labs",
    navSectors: "Domaines",
    navMethod: "Méthode",
    navReviews: "Avis",
    navContact: "Contact",
    navCta: "Discuter d’un projet",

    heroBadge: "Entreprise technologique • IA & Software",
    heroTitle: "Des problèmes réels.<br />Des solutions intelligentes.",
    heroText:
      "OLIVIX transforme les besoins des entreprises en logiciels, applications et solutions d’intelligence artificielle conçus pour créer de la valeur.",
    heroPrimary: "Discuter d’un projet",
    heroSecondary: "Découvrir OLIVIX",

    proofOne: "Solutions intelligentes",
    proofTwo: "Produits innovants",
    proofThree: "Projets clients",

    cardText: "Conçu pour résoudre",

    aboutLabel: "Qui est OLIVIX ?",
    aboutTitle: "Une entreprise née pour transformer les problèmes en impact.",
    aboutTextOne:
      "OLIVIX est née pour une mission : transformer les problèmes réels en solutions technologiques capables de créer un impact.",
    aboutTextTwo:
      "Nous concevons des logiciels, des applications et des systèmes intelligents qui aident les entreprises à mieux travailler, automatiser, décider et grandir.",
    aboutTextThree:
      "À travers OLIVIX Digital et OLIVIX Labs, nous combinons services clients et innovation interne pour construire des solutions prêtes pour le marché.",
    aboutCardOneTitle: "Analyse",
    aboutCardOneText: "Comprendre le problème avant de construire la solution.",
    aboutCardTwoTitle: "Intelligence",
    aboutCardTwoText: "Utiliser la technologie là où elle apporte une vraie valeur.",
    aboutCardThreeTitle: "Innovation",
    aboutCardThreeText: "Créer des solutions utiles, évolutives et prêtes pour le marché.",

    polesLabel: "OLIVIX Digital & Labs",
    polesTitle: "Deux pôles.<br />Une même mission.",
    polesText:
      "OLIVIX avance avec deux forces complémentaires : accompagner les clients et construire ses propres innovations.",
    digitalCardText:
      "Solutions numériques pour entreprises, organisations et porteurs de projets.",
    labsCardText:
      "Recherche, expérimentation et création de produits technologiques propres à OLIVIX.",
    seeDetails: "Voir les détails",

    sectorsLabel: "Domaines d’impact",
    sectorsTitle: "Une technologie construite<br />autour des besoins réels.",
    sectorsText:
      "OLIVIX intervient là où la technologie peut aider à mieux organiser, automatiser, comprendre, décider ou créer de la valeur.",

    domainBusinessTitle: "Entreprises & organisations",
    domainBusinessText:
      "Accompagner les structures qui veulent améliorer leur fonctionnement, leur présence digitale ou leurs outils internes.",
    domainProjectTitle: "Porteurs de projets",
    domainProjectText:
      "Aider les idées numériques à devenir plus claires, plus structurées et techniquement réalisables.",
    domainProcessTitle: "Processus internes",
    domainProcessText:
      "Transformer des méthodes de travail complexes ou répétitives en systèmes simples, utiles et mieux organisés.",
    domainDataTitle: "Données & décision",
    domainDataText:
      "Utiliser les données, l’analyse et l’intelligence artificielle pour aider à mieux comprendre et mieux décider.",
    domainExperienceTitle: "Expérience digitale",
    domainExperienceText:
      "Concevoir des interfaces, plateformes et parcours digitaux clairs, modernes et adaptés aux utilisateurs.",
    domainLabsTitle: "Innovation interne",
    domainLabsText:
      "Développer progressivement des produits propres à OLIVIX, annoncés publiquement uniquement lorsqu’ils seront prêts.",

    sectorsNoteStrong: "Vision OLIVIX :",
    sectorsNoteText:
      "OLIVIX avance progressivement vers la réalisation de plusieurs projets technologiques, pensés pour apporter des solutions utiles aux besoins de la communauté algérienne et, demain, du marché international.",

    methodLabel: "Notre méthode",
    methodTitle: "Une approche claire,<br />structurée et orientée solution.",
    methodText:
      "Chez OLIVIX, chaque projet avance étape par étape pour comprendre le besoin, réduire les risques et construire une solution réellement adaptée.",
    methodStepOneTitle: "Comprendre",
    methodStepOneText:
      "Nous écoutons le client, son idée, son activité, ses objectifs et les difficultés qu’il veut résoudre.",
    methodStepTwoTitle: "Analyser",
    methodStepTwoText:
      "Nous étudions le problème, les contraintes, les utilisateurs, les fonctionnalités nécessaires et la faisabilité.",
    methodStepThreeTitle: "Concevoir",
    methodStepThreeText:
      "Nous préparons une solution claire : structure, fonctionnalités, parcours utilisateur, cahier des charges et feuille de route.",
    methodStepFourTitle: "Développer",
    methodStepFourText:
      "Nous construisons la solution avec des technologies adaptées, un code propre et une attention particulière à la qualité.",
    methodStepFiveTitle: "Tester",
    methodStepFiveText:
      "Nous vérifions le fonctionnement, la performance, l’expérience utilisateur et la cohérence avec les objectifs.",
    methodStepSixTitle: "Livrer",
    methodStepSixText:
      "Nous remettons une solution prête à être utilisée, accompagnée des explications nécessaires.",
    methodStepSevenTitle: "Accompagner",
    methodStepSevenText:
      "Après la livraison, OLIVIX peut assurer le suivi, la maintenance, les améliorations et l’évolution du projet.",
    methodFinalStrong: "Notre objectif :",
    methodFinalText:
      "Livrer des solutions comprises, maîtrisées et réellement utiles.",

    whyLabel: "Pourquoi choisir OLIVIX ?",
    whyTitle:
      "Un partenaire pour clarifier, construire et faire évoluer votre projet.",
    whyIntro:
      "Travailler avec OLIVIX, ce n’est pas seulement confier un développement. C’est avancer avec une approche sérieuse, capable de transformer une idée ou un besoin en solution claire, utile et durable.",
    whyStatementStrong: "Notre engagement :",
    whyStatementText:
      "aider chaque client à comprendre ce qu’il construit, pourquoi il le construit et comment sa solution peut évoluer.",
    whyOneTitle: "Vision claire",
    whyOneText:
      "Nous aidons à transformer une idée floue en projet structuré, avec des objectifs, des priorités et une direction compréhensible.",
    whyTwoTitle: "Conseil honnête",
    whyTwoText:
      "Nous ne poussons pas des fonctionnalités inutiles. Chaque choix doit avoir une raison, une valeur et un impact réel sur le projet.",
    whyThreeTitle: "Qualité utile",
    whyThreeText:
      "Une solution ne doit pas seulement être belle. Elle doit être simple à utiliser, fiable, cohérente et adaptée aux utilisateurs.",
    whyFourTitle: "Technologies adaptées",
    whyFourText:
      "Site web, application, automatisation ou intelligence artificielle : nous choisissons la technologie selon le besoin, pas selon la tendance.",
    whyFiveTitle: "Vision produit",
    whyFiveText:
      "Nous pensons chaque solution comme un outil qui doit vivre, évoluer, s’améliorer et accompagner la croissance du projet.",
    whySixTitle: "Relation sérieuse",
    whySixText:
      "Nous avançons avec clarté : échanges, cadrage, devis, étapes, suivi, tests, livraison et accompagnement.",

    reviewsLabel: "Avis clients",
    reviewsTitle: "Vos retours donnent<br />de la valeur à notre travail.",
    reviewsText:
      "Chaque client peut partager son expérience avec OLIVIX. Les avis sont publiés directement afin de garder une relation transparente et honnête.",
    reviewsButton: "Laisser un avis",
    reviewsEmptyTitle: "Aucun avis pour le moment.",
    reviewsEmptyText:
      "Les premiers avis clients apparaîtront ici dès qu’ils seront partagés.",
    reviewModalKicker: "Avis client",
    reviewModalTitle: "Partagez votre expérience",
    reviewModalText: "Votre avis sera publié directement sur le site OLIVIX.",
    reviewNameLabel: "Nom complet",
    reviewProjectLabel: "Type de projet",
    reviewProjectPlaceholder: "Choisir un type",
    reviewRatingLabel: "Note",
    reviewCommentLabel: "Commentaire",
    reviewSubmit: "Envoyer mon avis",
    reviewSuccess: "Merci. Votre avis a été publié.",
    reviewError: "Une erreur est survenue. Réessayez.",
    reviewRatingError: "Choisissez une note avant d’envoyer.",

    contactLabel: "Contact",
    contactTitle: "Parlons de votre projet.",
    contactText:
      "Vous avez une idée, un besoin ou un problème à résoudre ? OLIVIX prend le temps de comprendre votre projet avant de proposer une solution adaptée.",
    contactButton: "Discuter de mon projet",
    contactInfoLabel: "Informations",
    contactLocationLabel: "Localisation",
    contactLocation: "Béjaïa, Algérie",
    contactModalKicker: "Projet OLIVIX",
    contactModalTitle: "Décrivez-nous votre besoin",
    contactModalText:
      "Remplissez ces informations essentielles. OLIVIX analysera votre demande afin de vous orienter vers une solution claire et adaptée.",
    contactNameLabel: "Nom complet",
    contactEmailLabel: "Email",
    contactWhatsappLabel: "WhatsApp",
    contactNeedLabel: "Type de besoin",
    contactNeedPlaceholder: "Choisir un besoin",
    contactMessageLabel: "Message",
    contactSubmit: "Envoyer ma demande",
    contactSending: "Envoi de votre demande...",
    contactSuccess:
      "Votre demande a été envoyée avec succès. OLIVIX vous contactera bientôt.",
    contactError:
      "Une erreur est survenue. Vérifiez les informations ou réessayez.",

    needWebsite: "Site web",
    needMobile: "Application mobile",
    needSoftware: "Logiciel sur mesure",
    needAI: "Intelligence artificielle",
    needAutomation: "Automatisation",
    needDesign: "UI/UX Design",
    needOther: "Autre",

footerText:
  "OLIVIX construit des solutions digitales, logicielles et intelligentes pour transformer les problèmes réels en valeur concrète.",
footerNavTitle: "Navigation",
footerServicesTitle: "Solutions",
footerContactTitle: "Contact",
footerRights: "Tous droits réservés.",
footerSignature: "Built to Solve."
  },

  en: {
    navAbout: "OLIVIX",
    navDigital: "Digital",
    navLabs: "Labs",
    navSectors: "Domains",
    navMethod: "Method",
    navReviews: "Reviews",
    navContact: "Contact",
    navCta: "Start a project",

    heroBadge: "Technology company • AI & Software",
    heroTitle: "Real problems.<br />Intelligent solutions.",
    heroText:
      "OLIVIX turns business needs into software, applications and AI-powered solutions designed to create value.",
    heroPrimary: "Start a project",
    heroSecondary: "Discover OLIVIX",

    proofOne: "Intelligent solutions",
    proofTwo: "Innovative products",
    proofThree: "Client projects",

    cardText: "Built to Solve",

    aboutLabel: "Who is OLIVIX?",
    aboutTitle: "A company built to turn problems into impact.",
    aboutTextOne:
      "OLIVIX was born with one mission: turning real problems into technological solutions capable of creating impact.",
    aboutTextTwo:
      "We design software, applications and intelligent systems that help businesses work better, automate, decide and grow.",
    aboutTextThree:
      "Through OLIVIX Digital and OLIVIX Labs, we combine client services and internal innovation to build market-ready solutions.",
    aboutCardOneTitle: "Analysis",
    aboutCardOneText: "Understanding the problem before building the solution.",
    aboutCardTwoTitle: "Intelligence",
    aboutCardTwoText: "Using technology where it creates real value.",
    aboutCardThreeTitle: "Innovation",
    aboutCardThreeText: "Creating useful, scalable and market-ready solutions.",

    polesLabel: "OLIVIX Digital & Labs",
    polesTitle: "Two divisions.<br />One mission.",
    polesText:
      "OLIVIX moves forward with two complementary forces: supporting clients and building its own innovations.",
    digitalCardText:
      "Digital solutions for companies, organizations and project holders.",
    labsCardText:
      "Research, experimentation and creation of OLIVIX-owned technology products.",
    seeDetails: "See details",

    sectorsLabel: "Impact domains",
    sectorsTitle: "Technology built<br />around real needs.",
    sectorsText:
      "OLIVIX works where technology can help organize, automate, understand, decide or create value.",
    domainBusinessTitle: "Companies & organizations",
    domainBusinessText:
      "Supporting structures that want to improve their operations, digital presence or internal tools.",
    domainProjectTitle: "Project holders",
    domainProjectText:
      "Helping digital ideas become clearer, better structured and technically achievable.",
    domainProcessTitle: "Internal processes",
    domainProcessText:
      "Turning complex or repetitive work methods into simple, useful and better organized systems.",
    domainDataTitle: "Data & decision",
    domainDataText:
      "Using data, analysis and artificial intelligence to help understand better and decide better.",
    domainExperienceTitle: "Digital experience",
    domainExperienceText:
      "Designing clear, modern digital interfaces, platforms and user journeys.",
    domainLabsTitle: "Internal innovation",
    domainLabsText:
      "Gradually developing OLIVIX-owned products, publicly announced only when they are ready.",
    sectorsNoteStrong: "OLIVIX vision:",
    sectorsNoteText:
      "OLIVIX is progressively moving toward the realization of several technology projects, designed to provide useful solutions for the needs of the Algerian community and, tomorrow, the international market.",

    methodLabel: "Our method",
    methodTitle: "A clear, structured<br />and solution-driven approach.",
    methodText:
      "At OLIVIX, every project moves step by step to understand the need, reduce risks and build a truly adapted solution.",
    methodStepOneTitle: "Understand",
    methodStepOneText:
      "We listen to the client, the idea, the activity, the objectives and the difficulties to solve.",
    methodStepTwoTitle: "Analyze",
    methodStepTwoText:
      "We study the problem, constraints, users, required features and feasibility.",
    methodStepThreeTitle: "Design",
    methodStepThreeText:
      "We prepare a clear solution: structure, features, user journey, specifications and roadmap.",
    methodStepFourTitle: "Build",
    methodStepFourText:
      "We build the solution with adapted technologies, clean code and strong attention to quality.",
    methodStepFiveTitle: "Test",
    methodStepFiveText:
      "We check functionality, performance, user experience and alignment with the project goals.",
    methodStepSixTitle: "Deliver",
    methodStepSixText:
      "We deliver a ready-to-use solution with the necessary explanations.",
    methodStepSevenTitle: "Support",
    methodStepSevenText:
      "After delivery, OLIVIX can provide support, maintenance, improvements and project evolution.",
    methodFinalStrong: "Our goal:",
    methodFinalText:
      "Deliver solutions that are understood, controlled and truly useful.",

    whyLabel: "Why choose OLIVIX?",
    whyTitle: "A partner to clarify, build and evolve your project.",
    whyIntro:
      "Working with OLIVIX is not only about outsourcing development. It is about moving forward with a serious approach that turns an idea or a need into a clear, useful and durable solution.",
    whyStatementStrong: "Our commitment:",
    whyStatementText:
      "helping each client understand what they are building, why they are building it and how their solution can evolve.",
    whyOneTitle: "Clear vision",
    whyOneText:
      "We help turn an unclear idea into a structured project, with goals, priorities and an understandable direction.",
    whyTwoTitle: "Honest guidance",
    whyTwoText:
      "We do not push unnecessary features. Every choice must have a reason, value and real impact on the project.",
    whyThreeTitle: "Useful quality",
    whyThreeText:
      "A solution should not only look good. It must be easy to use, reliable, coherent and adapted to its users.",
    whyFourTitle: "Adapted technologies",
    whyFourText:
      "Website, application, automation or artificial intelligence: we choose the technology according to the need, not the trend.",
    whyFiveTitle: "Product vision",
    whyFiveText:
      "We think of each solution as a tool that should live, evolve, improve and support the growth of the project.",
    whySixTitle: "Serious relationship",
    whySixText:
      "We move forward with clarity: discussions, framing, quotation, steps, follow-up, testing, delivery and support.",

    reviewsLabel: "Client reviews",
    reviewsTitle: "Your feedback gives<br />value to our work.",
    reviewsText:
      "Each client can share their experience with OLIVIX. Reviews are published directly to keep the relationship transparent and honest.",
    reviewsButton: "Leave a review",
    reviewsEmptyTitle: "No reviews yet.",
    reviewsEmptyText:
      "The first client reviews will appear here as soon as they are shared.",
    reviewModalKicker: "Client review",
    reviewModalTitle: "Share your experience",
    reviewModalText: "Your review will be published directly on the OLIVIX website.",
    reviewNameLabel: "Full name",
    reviewProjectLabel: "Project type",
    reviewProjectPlaceholder: "Choose a type",
    reviewRatingLabel: "Rating",
    reviewCommentLabel: "Comment",
    reviewSubmit: "Submit my review",
    reviewSuccess: "Thank you. Your review has been published.",
    reviewError: "An error occurred. Please try again.",
    reviewRatingError: "Please choose a rating before submitting.",

    contactLabel: "Contact",
    contactTitle: "Let's talk about your project.",
    contactText:
      "Do you have an idea, a need or a problem to solve? OLIVIX takes the time to understand your project before proposing an adapted solution.",
    contactButton: "Start a project",
    contactInfoLabel: "Information",
    contactLocationLabel: "Location",
    contactLocation: "Béjaïa, Algeria",
    contactModalKicker: "OLIVIX project",
    contactModalTitle: "Tell us what you need",
    contactModalText:
      "Fill in these essential details. OLIVIX will analyze your request to guide you toward a clear and adapted solution.",
    contactNameLabel: "Full name",
    contactEmailLabel: "Email",
    contactWhatsappLabel: "WhatsApp",
    contactNeedLabel: "Need type",
    contactNeedPlaceholder: "Choose a need",
    contactMessageLabel: "Message",
    contactSubmit: "Send my request",
    contactSending: "Sending your request...",
    contactSuccess:
      "Your request has been sent successfully. OLIVIX will contact you soon.",
    contactError:
      "An error occurred. Please check the information or try again.",

    needWebsite: "Website",
    needMobile: "Mobile application",
    needSoftware: "Custom software",
    needAI: "Artificial intelligence",
    needAutomation: "Automation",
    needDesign: "UI/UX Design",
    needOther: "Other",

footerText:
  "OLIVIX builds digital, software and intelligent solutions to turn real problems into concrete value.",
footerNavTitle: "Navigation",
footerServicesTitle: "Solutions",
footerContactTitle: "Contact",
footerRights: "All rights reserved.",
footerSignature: "Built to Solve."
  },

  ar: {
    navAbout: "أوليفيكس",
    navDigital: "ديجيتال",
    navLabs: "لابس",
    navSectors: "المجالات",
    navMethod: "المنهجية",
    navReviews: "الآراء",
    navContact: "اتصل بنا",
    navCta: "ناقش مشروعك",

    heroBadge: "شركة تكنولوجية • ذكاء اصطناعي وبرمجيات",
    heroTitle: "مشاكل حقيقية.<br />حلول ذكية.",
    heroText:
      "تحوّل OLIVIX احتياجات الشركات إلى برمجيات وتطبيقات وحلول مدعومة بالذكاء الاصطناعي لخلق قيمة حقيقية.",
    heroPrimary: "ناقش مشروعك",
    heroSecondary: "اكتشف OLIVIX",

    proofOne: "حلول ذكية",
    proofTwo: "منتجات مبتكرة",
    proofThree: "مشاريع العملاء",

    cardText: "تحليل. ذكاء. بناء.",

    aboutLabel: "من هي OLIVIX؟",
    aboutTitle: "شركة وُلدت لتحويل المشاكل إلى أثر حقيقي.",
    aboutTextOne:
      "وُلدت OLIVIX من أجل مهمة واضحة: تحويل المشاكل الحقيقية إلى حلول تكنولوجية قادرة على خلق أثر.",
    aboutTextTwo:
      "نصمم برمجيات وتطبيقات وأنظمة ذكية تساعد الشركات على العمل بشكل أفضل، الأتمتة، اتخاذ القرار والنمو.",
    aboutTextThree:
      "من خلال OLIVIX Digital و OLIVIX Labs، نجمع بين خدمات العملاء والابتكار الداخلي لبناء حلول جاهزة للسوق.",
    aboutCardOneTitle: "التحليل",
    aboutCardOneText: "فهم المشكلة قبل بناء الحل.",
    aboutCardTwoTitle: "الذكاء",
    aboutCardTwoText: "استخدام التكنولوجيا عندما تقدم قيمة حقيقية.",
    aboutCardThreeTitle: "الابتكار",
    aboutCardThreeText: "إنشاء حلول مفيدة، قابلة للتطور وجاهزة للسوق.",

    polesLabel: "OLIVIX Digital & Labs",
    polesTitle: "قطبان.<br />مهمة واحدة.",
    polesText:
      "تتقدم OLIVIX بقوتين متكاملتين: مرافقة العملاء وبناء ابتكاراتها الخاصة.",
    digitalCardText:
      "حلول رقمية للشركات والمؤسسات وأصحاب المشاريع.",
    labsCardText:
      "بحث وتجريب وإنشاء منتجات تكنولوجية خاصة بـ OLIVIX.",
    seeDetails: "عرض التفاصيل",

    sectorsLabel: "مجالات التأثير",
    sectorsTitle: "تكنولوجيا مبنية<br />حول احتياجات حقيقية.",
    sectorsText:
      "تتدخل OLIVIX حيث يمكن للتكنولوجيا أن تساعد على التنظيم، الأتمتة، الفهم، اتخاذ القرار أو خلق القيمة.",
    domainBusinessTitle: "الشركات والمؤسسات",
    domainBusinessText:
      "مرافقة الهياكل التي تريد تحسين عملها، حضورها الرقمي أو أدواتها الداخلية.",
    domainProjectTitle: "أصحاب المشاريع",
    domainProjectText:
      "مساعدة الأفكار الرقمية على أن تصبح أوضح، أكثر تنظيماً وقابلة للتنفيذ تقنياً.",
    domainProcessTitle: "العمليات الداخلية",
    domainProcessText:
      "تحويل طرق العمل المعقدة أو المتكررة إلى أنظمة بسيطة، مفيدة وأكثر تنظيماً.",
    domainDataTitle: "البيانات واتخاذ القرار",
    domainDataText:
      "استخدام البيانات، التحليل والذكاء الاصطناعي للمساعدة على فهم أفضل واتخاذ قرارات أفضل.",
    domainExperienceTitle: "التجربة الرقمية",
    domainExperienceText:
      "تصميم واجهات ومنصات وتجارب رقمية واضحة، حديثة ومناسبة للمستخدمين.",
    domainLabsTitle: "الابتكار الداخلي",
    domainLabsText:
      "تطوير منتجات خاصة بـ OLIVIX تدريجياً، ولا يتم الإعلان عنها إلا عندما تكون جاهزة.",
    sectorsNoteStrong: "رؤية OLIVIX:",
    sectorsNoteText:
      "تتقدم OLIVIX تدريجياً نحو إنجاز عدة مشاريع تكنولوجية، مصممة لتقديم حلول مفيدة لاحتياجات المجتمع الجزائري، وغداً للسوق الدولية.",

    methodLabel: "منهجيتنا",
    methodTitle: "منهجية واضحة،<br />منظمة وموجهة نحو الحل.",
    methodText:
      "في OLIVIX، يتقدم كل مشروع خطوة بخطوة لفهم الحاجة، تقليل المخاطر وبناء حل مناسب فعلاً.",
    methodStepOneTitle: "الفهم",
    methodStepOneText:
      "نستمع إلى العميل، فكرته، نشاطه، أهدافه والصعوبات التي يريد حلها.",
    methodStepTwoTitle: "التحليل",
    methodStepTwoText:
      "ندرس المشكلة، القيود، المستخدمين، الخصائص المطلوبة وقابلية التنفيذ.",
    methodStepThreeTitle: "التصميم",
    methodStepThreeText:
      "نحضّر حلاً واضحاً: البنية، الخصائص، تجربة المستخدم، دفتر الشروط وخارطة الطريق.",
    methodStepFourTitle: "التطوير",
    methodStepFourText:
      "نبني الحل بتقنيات مناسبة، كود نظيف واهتمام كبير بالجودة.",
    methodStepFiveTitle: "الاختبار",
    methodStepFiveText:
      "نتحقق من العمل، الأداء، تجربة المستخدم ومدى توافق الحل مع أهداف المشروع.",
    methodStepSixTitle: "التسليم",
    methodStepSixText:
      "نسلّم حلاً جاهزاً للاستخدام، مع الشروحات الضرورية.",
    methodStepSevenTitle: "المرافقة",
    methodStepSevenText:
      "بعد التسليم، يمكن لـ OLIVIX ضمان المتابعة، الصيانة، التحسينات وتطوير المشروع.",
    methodFinalStrong: "هدفنا:",
    methodFinalText:
      "تسليم حلول مفهومة، متحكم فيها ومفيدة فعلاً.",

    whyLabel: "لماذا اختيار OLIVIX؟",
    whyTitle: "شريك يساعدك على توضيح مشروعك، بنائه وتطويره.",
    whyIntro:
      "العمل مع OLIVIX لا يعني فقط طلب تطوير تقني. بل يعني التقدم بمنهجية جدية قادرة على تحويل فكرة أو حاجة إلى حل واضح، مفيد ومستدام.",
    whyStatementStrong: "التزامنا:",
    whyStatementText:
      "مساعدة كل عميل على فهم ما يقوم ببنائه، لماذا يبنيه، وكيف يمكن أن يتطور الحل مع الوقت.",
    whyOneTitle: "رؤية واضحة",
    whyOneText:
      "نساعد على تحويل الفكرة غير الواضحة إلى مشروع منظم، بأهداف وأولويات واتجاه مفهوم.",
    whyTwoTitle: "نصح صادق",
    whyTwoText:
      "لا ندفع نحو خصائص غير ضرورية. كل اختيار يجب أن يكون له سبب وقيمة وتأثير حقيقي على المشروع.",
    whyThreeTitle: "جودة مفيدة",
    whyThreeText:
      "الحل لا يجب أن يكون جميلاً فقط. يجب أن يكون سهل الاستخدام، موثوقاً، منسجماً ومناسباً للمستخدمين.",
    whyFourTitle: "تقنيات مناسبة",
    whyFourText:
      "موقع، تطبيق، أتمتة أو ذكاء اصطناعي: نختار التقنية حسب الحاجة، وليس حسب الموضة.",
    whyFiveTitle: "رؤية منتج",
    whyFiveText:
      "نفكر في كل حل كأداة يجب أن تعيش، تتطور، تتحسن وترافق نمو المشروع.",
    whySixTitle: "علاقة جدية",
    whySixText:
      "نتقدم بوضوح: نقاش، تأطير، عرض سعر، مراحل، متابعة، اختبار، تسليم ومرافقة.",

    reviewsLabel: "آراء العملاء",
    reviewsTitle: "آراؤكم تمنح<br />قيمة لعملنا.",
    reviewsText:
      "يمكن لكل عميل مشاركة تجربته مع OLIVIX. يتم نشر الآراء مباشرة للحفاظ على علاقة شفافة وصادقة.",
    reviewsButton: "ترك رأي",
    reviewsEmptyTitle: "لا توجد آراء حالياً.",
    reviewsEmptyText:
      "ستظهر أول آراء العملاء هنا بمجرد مشاركتها.",
    reviewModalKicker: "رأي العميل",
    reviewModalTitle: "شارك تجربتك",
    reviewModalText: "سيتم نشر رأيك مباشرة على موقع OLIVIX.",
    reviewNameLabel: "الاسم الكامل",
    reviewProjectLabel: "نوع المشروع",
    reviewProjectPlaceholder: "اختر النوع",
    reviewRatingLabel: "التقييم",
    reviewCommentLabel: "التعليق",
    reviewSubmit: "إرسال الرأي",
    reviewSuccess: "شكراً. تم نشر رأيك.",
    reviewError: "حدث خطأ. حاول مرة أخرى.",
    reviewRatingError: "اختر التقييم قبل الإرسال.",

    contactLabel: "اتصل بنا",
    contactTitle: "لنتحدث عن مشروعك.",
    contactText:
      "هل لديك فكرة، حاجة أو مشكلة تريد حلها؟ تأخذ OLIVIX الوقت لفهم مشروعك قبل اقتراح حل مناسب.",
    contactButton: "ناقش مشروعي",
    contactInfoLabel: "معلومات",
    contactLocationLabel: "الموقع",
    contactLocation: "بجاية، الجزائر",
    contactModalKicker: "مشروع OLIVIX",
    contactModalTitle: "صف لنا احتياجك",
    contactModalText:
      "املأ هذه المعلومات الأساسية. ستقوم OLIVIX بتحليل طلبك لتوجيهك نحو حل واضح ومناسب.",
    contactNameLabel: "الاسم الكامل",
    contactEmailLabel: "البريد الإلكتروني",
    contactWhatsappLabel: "واتساب",
    contactNeedLabel: "نوع الحاجة",
    contactNeedPlaceholder: "اختر الحاجة",
    contactMessageLabel: "الرسالة",
    contactSubmit: "إرسال الطلب",
    contactSending: "جاري إرسال طلبك...",
    contactSuccess:
      "تم إرسال طلبك بنجاح. ستتواصل معك OLIVIX قريباً.",
    contactError:
      "حدث خطأ. تحقق من المعلومات أو حاول مرة أخرى.",

    needWebsite: "موقع ويب",
    needMobile: "تطبيق هاتف",
    needSoftware: "برنامج مخصص",
    needAI: "ذكاء اصطناعي",
    needAutomation: "أتمتة",
    needDesign: "تصميم UI/UX",
    needOther: "آخر",

footerText:
  "تبني OLIVIX حلولاً رقمية وبرمجية وذكية لتحويل المشاكل الحقيقية إلى قيمة ملموسة.",
footerNavTitle: "التنقل",
footerServicesTitle: "الحلول",
footerContactTitle: "اتصل بنا",
footerRights: "جميع الحقوق محفوظة.",
footerSignature: "Built to Solve."
  }
};

const poleDetails = {
  fr: {
    digital: {
      kicker: "Pôle client",
      title: "OLIVIX Digital",
      description:
        "OLIVIX Digital accompagne les entreprises, organisations et porteurs de projets dans la création de solutions digitales modernes, utiles et adaptées à leurs objectifs.",
      services: [
        { title: "Développement web", text: "Sites vitrines, plateformes web et expériences digitales modernes." },
        { title: "Applications mobiles", text: "Applications mobiles adaptées aux besoins réels des utilisateurs." },
        { title: "Logiciels sur mesure", text: "Outils internes conçus pour améliorer la gestion et l’organisation." },
        { title: "Plateformes SaaS", text: "Solutions évolutives accessibles en ligne avec une vision produit." },
        { title: "Intelligence artificielle", text: "Intégration d’IA lorsque cela apporte une vraie valeur au projet." },
        { title: "Automatisation", text: "Automatiser les tâches répétitives pour gagner du temps." },
        { title: "UI/UX Design", text: "Interfaces claires, modernes et pensées pour l’utilisateur." },
        { title: "Maintenance", text: "Suivi, amélioration et accompagnement après la livraison." }
      ]
    },
    labs: {
      kicker: "Pôle innovation",
      title: "OLIVIX Labs",
      description:
        "OLIVIX Labs est le pôle dédié à la recherche, à l’expérimentation et à la création de produits technologiques propres à OLIVIX.",
      services: [
        { title: "Recherche", text: "Étudier les problèmes, les marchés et les besoins avant de créer." },
        { title: "Expérimentation", text: "Tester des idées, des prototypes et des solutions innovantes." },
        { title: "Produits internes", text: "Créer des produits technologiques développés par OLIVIX." },
        { title: "SaaS", text: "Imaginer des plateformes utiles, évolutives et prêtes pour le marché." },
        { title: "Automatisation", text: "Développer des outils intelligents pour simplifier les processus." },
        { title: "Commerce digital", text: "Construire des solutions adaptées aux nouveaux usages commerciaux." },
        { title: "Intelligence artificielle", text: "Explorer l’IA pour résoudre des problèmes concrets." },
        { title: "Innovation marché", text: "Créer des solutions avec un vrai potentiel d’évolution." }
      ]
    }
  },
  en: {
    digital: {
      kicker: "Client division",
      title: "OLIVIX Digital",
      description:
        "OLIVIX Digital supports companies, organizations and project holders in creating modern, useful and goal-driven digital solutions.",
      services: [
        { title: "Web development", text: "Showcase websites, web platforms and modern digital experiences." },
        { title: "Mobile applications", text: "Mobile apps adapted to real user needs." },
        { title: "Custom software", text: "Internal tools designed to improve management and organization." },
        { title: "SaaS platforms", text: "Scalable online solutions built with a product vision." },
        { title: "Artificial intelligence", text: "AI integration when it creates real value for the project." },
        { title: "Automation", text: "Automating repetitive tasks to save time." },
        { title: "UI/UX Design", text: "Clear, modern interfaces designed around the user." },
        { title: "Maintenance", text: "Support, improvement and guidance after delivery." }
      ]
    },
    labs: {
      kicker: "Innovation division",
      title: "OLIVIX Labs",
      description:
        "OLIVIX Labs is dedicated to research, experimentation and the creation of OLIVIX-owned technology products.",
      services: [
        { title: "Research", text: "Studying problems, markets and needs before building." },
        { title: "Experimentation", text: "Testing ideas, prototypes and innovative solutions." },
        { title: "Internal products", text: "Creating technology products developed by OLIVIX." },
        { title: "SaaS", text: "Designing useful, scalable and market-ready platforms." },
        { title: "Automation", text: "Building intelligent tools to simplify processes." },
        { title: "Digital commerce", text: "Creating solutions adapted to new commercial uses." },
        { title: "Artificial intelligence", text: "Exploring AI to solve concrete problems." },
        { title: "Market innovation", text: "Creating solutions with real growth potential." }
      ]
    }
  },
  ar: {
    digital: {
      kicker: "قسم العملاء",
      title: "OLIVIX Digital",
      description:
        "يرافق OLIVIX Digital الشركات والمؤسسات وأصحاب المشاريع في إنشاء حلول رقمية حديثة، مفيدة ومناسبة لأهدافهم.",
      services: [
        { title: "تطوير الويب", text: "مواقع تعريفية، منصات ويب وتجارب رقمية حديثة." },
        { title: "تطبيقات الهاتف", text: "تطبيقات موجهة لاحتياجات المستخدمين الحقيقية." },
        { title: "برمجيات مخصصة", text: "أدوات داخلية لتحسين التسيير والتنظيم." },
        { title: "منصات SaaS", text: "حلول قابلة للتطور ومتاحة عبر الإنترنت برؤية منتج." },
        { title: "الذكاء الاصطناعي", text: "دمج الذكاء الاصطناعي عندما يضيف قيمة حقيقية للمشروع." },
        { title: "الأتمتة", text: "أتمتة المهام المتكررة لتوفير الوقت." },
        { title: "تصميم UI/UX", text: "واجهات واضحة وحديثة ومصممة حول المستخدم." },
        { title: "الصيانة", text: "متابعة، تحسين ومرافقة بعد التسليم." }
      ]
    },
    labs: {
      kicker: "قسم الابتكار",
      title: "OLIVIX Labs",
      description:
        "OLIVIX Labs هو القسم المخصص للبحث، التجريب وإنشاء منتجات تكنولوجية خاصة بـ OLIVIX.",
      services: [
        { title: "البحث", text: "دراسة المشاكل والأسواق والاحتياجات قبل البناء." },
        { title: "التجريب", text: "اختبار الأفكار والنماذج والحلول المبتكرة." },
        { title: "منتجات داخلية", text: "إنشاء منتجات تكنولوجية تطورها OLIVIX." },
        { title: "SaaS", text: "تصميم منصات مفيدة، قابلة للتطور وجاهزة للسوق." },
        { title: "الأتمتة", text: "بناء أدوات ذكية لتبسيط العمليات." },
        { title: "التجارة الرقمية", text: "إنشاء حلول مناسبة للاستخدامات التجارية الجديدة." },
        { title: "الذكاء الاصطناعي", text: "استكشاف الذكاء الاصطناعي لحل مشاكل واقعية." },
        { title: "ابتكار السوق", text: "إنشاء حلول لها قابلية حقيقية للتطور." }
      ]
    }
  }
};

const langButtons = document.querySelectorAll(".lang-btn");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");

function getCurrentLang() {
  return document.documentElement.lang || "fr";
}

function getCurrentText(key) {
  const lang = getCurrentLang();
  return translations[lang]?.[key] || translations.fr[key] || "";
}

function setLanguage(lang) {
  const selected = translations[lang] || translations.fr;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (selected[key]) {
      element.textContent = selected[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.getAttribute("data-i18n-html");
    if (selected[key]) {
      element.innerHTML = selected[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (selected[key]) {
      element.setAttribute("placeholder", selected[key]);
    }
  });

  langButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });

  localStorage.setItem("olivix-lang", lang);
}

function setTheme(theme) {
  document.body.setAttribute("data-theme", theme);

  if (themeIcon) {
    themeIcon.textContent = theme === "dark" ? "☾" : "☀";
  }

  localStorage.setItem("olivix-theme", theme);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.body.getAttribute("data-theme");
    setTheme(currentTheme === "dark" ? "light" : "dark");
  });
}

const savedLang = localStorage.getItem("olivix-lang") || "fr";
const savedTheme = localStorage.getItem("olivix-theme") || "dark";

setLanguage(savedLang);
setTheme(savedTheme);

const poleCards = document.querySelectorAll(".pole-card");
const poleModal = document.getElementById("poleModal");
const modalBox = document.querySelector(".pole-modal-box");
const modalKicker = document.getElementById("modalKicker");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalServices = document.getElementById("modalServices");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");

function openPoleModal(pole) {
  const currentLang = getCurrentLang();
  const content = poleDetails[currentLang]?.[pole] || poleDetails.fr[pole];

  if (!content || !poleModal) return;

  modalKicker.textContent = content.kicker;
  modalTitle.textContent = content.title;
  modalDescription.textContent = content.description;
  modalServices.innerHTML = "";

  content.services.forEach((service, index) => {
    const serviceCard = document.createElement("div");
    serviceCard.className = "modal-service-card";
    serviceCard.innerHTML = `
      <span>${String(index + 1).padStart(2, "0")}</span>
      <h3>${service.title}</h3>
      <p>${service.text}</p>
    `;
    modalServices.appendChild(serviceCard);
  });

  poleModal.classList.add("active");
  poleModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePoleModal() {
  if (!poleModal) return;
  poleModal.classList.remove("active");
  poleModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

poleCards.forEach((card) => {
  card.addEventListener("click", () => {
    openPoleModal(card.dataset.pole);
  });
});

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closePoleModal);
});

if (modalBox) {
  modalBox.addEventListener("mouseleave", () => {
    if (window.matchMedia("(hover: hover)").matches) {
      closePoleModal();
    }
  });
}

const openReviewModalButton = document.getElementById("openReviewModal");
const reviewModal = document.getElementById("reviewModal");
const reviewForm = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");
const reviewsEmpty = document.getElementById("reviewsEmpty");
const reviewFormMessage = document.getElementById("reviewFormMessage");
const reviewRatingInput = document.getElementById("reviewRating");
const ratingButtons = document.querySelectorAll("#ratingInput button");
const closeReviewModalButtons = document.querySelectorAll("[data-close-review-modal]");

function openReviewModal() {
  if (!reviewModal) return;
  reviewModal.classList.add("active");
  reviewModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeReviewModal() {
  if (!reviewModal) return;
  reviewModal.classList.remove("active");
  reviewModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderStars(rating) {
  return "★★★★★".slice(0, rating) + "☆☆☆☆☆".slice(0, 5 - rating);
}

function createReviewCard(review) {
  const card = document.createElement("article");
  card.className = "real-review-card";

  const stars = document.createElement("div");
  stars.className = "review-card-stars";
  stars.textContent = renderStars(review.rating);

  const name = document.createElement("h3");
  name.textContent = review.full_name;

  const project = document.createElement("span");
  project.className = "review-project";
  project.textContent = review.project_type;

  const comment = document.createElement("p");
  comment.className = "review-comment";
  comment.textContent = review.comment;

  card.appendChild(stars);
  card.appendChild(name);
  card.appendChild(project);
  card.appendChild(comment);

  return card;
}

async function loadReviews() {
  if (!reviewsList || !reviewsEmpty) return;

  const { data, error } = await supabaseClient
    .from("reviews")
    .select("id, full_name, project_type, rating, comment, created_at")
    .order("created_at", { ascending: false })
    .limit(12);

  if (error) {
    console.error(error);
    return;
  }

  reviewsList.innerHTML = "";

  if (!data || data.length === 0) {
    reviewsEmpty.classList.add("active");
    return;
  }

  reviewsEmpty.classList.remove("active");

  data.forEach((review) => {
    reviewsList.appendChild(createReviewCard(review));
  });
}

ratingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const rating = Number(button.dataset.rating);
    reviewRatingInput.value = rating;

    ratingButtons.forEach((starButton) => {
      starButton.classList.toggle(
        "active",
        Number(starButton.dataset.rating) <= rating
      );
    });
  });
});

if (openReviewModalButton) {
  openReviewModalButton.addEventListener("click", openReviewModal);
}

closeReviewModalButtons.forEach((button) => {
  button.addEventListener("click", closeReviewModal);
});

if (reviewForm) {
  reviewForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(reviewForm);

    const fullName = formData.get("full_name").trim();
    const projectType = formData.get("project_type").trim();
    const rating = Number(formData.get("rating"));
    const comment = formData.get("comment").trim();

    reviewFormMessage.className = "form-message";

    if (!rating) {
      reviewFormMessage.textContent = getCurrentText("reviewRatingError");
      reviewFormMessage.classList.add("error");
      return;
    }

    const { error } = await supabaseClient.from("reviews").insert({
      full_name: fullName,
      project_type: projectType,
      rating: rating,
      comment: comment
    });

    if (error) {
      console.error(error);
      reviewFormMessage.textContent = getCurrentText("reviewError");
      reviewFormMessage.classList.add("error");
      return;
    }

    reviewFormMessage.textContent = getCurrentText("reviewSuccess");
    reviewFormMessage.classList.add("success");

    reviewForm.reset();
    reviewRatingInput.value = "";
    ratingButtons.forEach((button) => button.classList.remove("active"));

    await loadReviews();

    setTimeout(() => {
      closeReviewModal();
      reviewFormMessage.textContent = "";
      reviewFormMessage.className = "form-message";
    }, 1200);
  });
}

loadReviews();

const openContactModalButton = document.getElementById("openContactModal");
const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
const contactFormMessage = document.getElementById("contactFormMessage");
const closeContactModalButtons = document.querySelectorAll("[data-close-contact-modal]");

function openContactModal() {
  if (!contactModal) return;
  contactModal.classList.add("active");
  contactModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeContactModal() {
  if (!contactModal) return;
  contactModal.classList.remove("active");
  contactModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (openContactModalButton) {
  openContactModalButton.addEventListener("click", openContactModal);
}

closeContactModalButtons.forEach((button) => {
  button.addEventListener("click", closeContactModal);
});

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    const fullName = formData.get("full_name").trim();
    const email = formData.get("email").trim();
    const whatsapp = formData.get("whatsapp").trim();
    const needType = formData.get("need_type").trim();
    const message = formData.get("message").trim();

    contactFormMessage.className = "form-message";
    contactFormMessage.textContent = getCurrentText("contactSending");

    const { error } = await supabaseClient.from("contacts").insert({
      full_name: fullName,
      email: email,
      whatsapp: whatsapp,
      need_type: needType,
      message: message
    });

    if (error) {
      console.error(error);
      contactFormMessage.textContent = getCurrentText("contactError");
      contactFormMessage.classList.add("error");
      return;
    }

    contactFormMessage.textContent = getCurrentText("contactSuccess");
    contactFormMessage.classList.add("success");

    contactForm.reset();

    setTimeout(() => {
      closeContactModal();
      contactFormMessage.textContent = "";
      contactFormMessage.className = "form-message";
    }, 1800);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (poleModal?.classList.contains("active")) {
    closePoleModal();
  }

  if (reviewModal?.classList.contains("active")) {
    closeReviewModal();
  }

  if (contactModal?.classList.contains("active")) {
    closeContactModal();
  }
});