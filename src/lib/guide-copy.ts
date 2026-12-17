export type GuideCopy = {
  metaTitle: string;
  eyebrow: string;
  title: string;
  promise: string;
  disclaimer: string;
  book: string;
  veneersEyebrow: string;
  veneersTitle: string;
  veneersLead: string;
  veneersSuit: string[];
  veneersFirstTitle: string;
  veneersFirst: string[];
  veneersLink: string;
  whiteEyebrow: string;
  whiteTitle: string;
  whiteLead: string;
  whiteWaitTitle: string;
  whiteWait: string[];
  whiteLink: string;
  compareEyebrow: string;
  compareTitle: string;
  compareCaption: string;
  columns: [string, string];
  rows: { label: string; whitening: string; veneers: string }[];
  researchTitle: string;
  research: string[];
  quizEyebrow: string;
  quizTitle: string;
  quizLead: string;
  goalLegend: string;
  goals: { id: "colour" | "shape" | "both" | "unsure"; label: string }[];
  checkLegend: string;
  checks: { id: "decay" | "grind" | "pregnant" | "restorations" | "dark" | "sensitive" | "none"; label: string }[];
  careLegend: string;
  care: { id: "steady" | "unsure"; label: string }[];
  quizSubmit: string;
  quizNeed: string;
  resultTitle: string;
  resultLead: string;
  asks: Record<"colour" | "shape" | "both" | "unsure" | "decay" | "grind" | "pregnant" | "restorations" | "dark" | "sensitive" | "care" | "always", string>;
  adviceEyebrow: string;
  adviceTitle: string;
  advice: string[];
  downloadEyebrow: string;
  downloadTitle: string;
  downloadBody: string;
  download: string;
  ctaTitle: string;
  ctaBody: string;
};

export const guideCopy: Record<"en" | "fr", GuideCopy> = {
  en: {
    metaTitle: "Veneers or Whitening: What's Right for You? | The Smile Lab",
    eyebrow: "A patient guide",
    title: "Veneers or Whitening: What's Right for You?",
    promise: "A plain look at the difference, before anyone chooses a treatment.",
    disclaimer: "This is general information. Only a dentist who has examined your teeth can say what suits you. A dental examination is needed.",
    book: "Book a consultation",
    veneersEyebrow: "Composite veneers",
    veneersTitle: "Who they may suit",
    veneersLead: "Composite veneers are tooth-coloured resin bonded to the front of the teeth. They may suit you if you have:",
    veneersSuit: [
      "Small chips, small gaps, uneven shapes or slightly irregular front teeth.",
      "Discolouration that whitening cannot fix.",
      "Healthy gums and teeth with enough enamel to bond to.",
      "A wish for a conservative, repairable option, and readiness to maintain it.",
    ],
    veneersFirstTitle: "Treat or check these first",
    veneersFirst: [
      "Untreated cavities or gum disease.",
      "Teeth grinding or clenching. You may need a night guard or a different plan.",
      "Poor oral hygiene, little enamel, very large fillings or an edge-to-edge bite.",
      "Significant misalignment or bite problems, which may need orthodontics first.",
    ],
    veneersLink: "See composite veneers",
    whiteEyebrow: "Teeth whitening",
    whiteTitle: "The ideal candidate",
    whiteLead: "Someone with healthy natural teeth and gums whose teeth are stained or have yellowed, for example from coffee, tea, red wine, smoking or age.",
    whiteWaitTitle: "Wait or ask first",
    whiteWait: [
      "Pregnant or breastfeeding: postpone, as evidence on safety is lacking.",
      "Cavities, gum disease, exposed roots or marked sensitivity.",
      "Crowns, veneers or fillings on visible teeth. These do not whiten and may then look darker.",
      "A single dark tooth or grey or banded discolouration needs diagnosis first.",
      "Children and teenagers should see a dentist before any whitening.",
    ],
    whiteLink: "See teeth whitening",
    compareEyebrow: "Which one",
    compareTitle: "Side by side",
    compareCaption: "Whitening and composite veneers compared",
    columns: ["Whitening", "Composite veneers"],
    rows: [
      { label: "Changes", whitening: "Colour of natural teeth", veneers: "Colour and shape" },
      { label: "Common downside", whitening: "Temporary sensitivity, gum irritation", veneers: "Staining, roughness, chipping" },
      { label: "Over time", whitening: "Fades; may need top-ups", veneers: "Needs polishing, repair or replacement" },
    ],
    researchTitle: "What the research says",
    research: [
      "A 2023 meta-analysis found 88% pooled survival for composite veneers in randomised trials (95% CI 81–94%), with average follow-up of 24 to 97 months. Survival is not the same as free of any repair. (J Evid Based Dent Pract)",
      "A small trial on closing front-tooth gaps found no significant survival difference between composite (93.4%) and ceramic (95%) veneers; composite more often showed staining and roughness. (PMC11278355)",
      "Worn teeth are harder: one study cited in a review reported composite survival of 90% at 2 years and 50% at 5 years. (PMC7650139)",
      "Whitening works on surface and internal stains but only on natural teeth. Temporary sensitivity and gum inflammation are the commonest side effects. (American Dental Association)",
    ],
    quizEyebrow: "A short self-check",
    quizTitle: "What to ask the dentist",
    quizLead: "Your answers only gather questions for a consultation. They are not a diagnosis, and they do not say which treatment you need.",
    goalLegend: "What would you like to change?",
    goals: [
      { id: "colour", label: "The colour of my natural teeth" },
      { id: "shape", label: "Small chips, gaps, uneven shapes or slightly irregular front teeth" },
      { id: "both", label: "Both the colour and the shape" },
      { id: "unsure", label: "I am not sure yet" },
    ],
    checkLegend: "Do any of these apply to you? Choose all that do.",
    checks: [
      { id: "decay", label: "Untreated cavities or gum disease" },
      { id: "grind", label: "I grind or clench my teeth" },
      { id: "pregnant", label: "I am pregnant or breastfeeding" },
      { id: "restorations", label: "Crowns, veneers or fillings on teeth people can see" },
      { id: "dark", label: "One dark tooth, or grey or banded discolouration" },
      { id: "sensitive", label: "Exposed roots or marked sensitivity" },
      { id: "none", label: "None of these" },
    ],
    careLegend: "How sure are you about your gums and daily cleaning?",
    care: [
      { id: "steady", label: "My gums feel healthy and I keep up a regular clean" },
      { id: "unsure", label: "I am not sure, or cleaning is difficult" },
    ],
    quizSubmit: "Show questions to ask",
    quizNeed: "Choose what you would like to change, and how sure you are about your gums, then try again.",
    resultTitle: "Questions to take with you",
    resultLead: "This is not a diagnosis. Only a dentist who has examined your teeth can say what suits you.",
    asks: {
      colour: "If my teeth and gums are healthy, could whitening be discussed for stains or yellowing?",
      shape: "After you check my gums and enamel, could composite veneers be discussed for small chips, gaps or uneven front teeth?",
      both: "If I want both, should whitening come first, and the veneers be matched to the new shade?",
      unsure: "After the examination, what is worth discussing, and what should wait?",
      decay: "Should cavities or gum disease be treated before either option?",
      grind: "I grind or clench. Might I need a night guard, or a different plan?",
      pregnant: "I am pregnant or breastfeeding. Should whitening be postponed?",
      restorations: "I have crowns, veneers or fillings on visible teeth. Those do not whiten. How might they look next to whitened teeth?",
      dark: "I have a single dark tooth, or grey or banded colour. What needs a diagnosis first?",
      sensitive: "I have exposed roots or marked sensitivity. Should whitening wait?",
      care: "Should a cleaning, and a check of my gums and enamel, come before any treatment?",
      always: "What is the total cost, the expected lifespan, the repairs and the aftercare? What result is realistic?",
    },
    adviceEyebrow: "Before you book",
    adviceTitle: "Our recommendations",
    advice: [
      "Have a dental examination and cleaning first.",
      "Say if you grind your teeth, have sensitivity, are pregnant or have dental work.",
      "If you want both treatments, whiten first, then match the veneers to the new shade.",
      "Ask about total cost, expected lifespan, repairs and aftercare.",
      "Agree on a realistic result before treatment starts.",
      "Avoid lemon juice, charcoal and other home hacks.",
    ],
    downloadEyebrow: "Keep a copy",
    downloadTitle: "The same guide, to read later",
    downloadBody: "The PDF is the patient guide this page is drawn from. It is general information, not a personal plan.",
    download: "Download the guide",
    ctaTitle: "When you are ready, book a consultation",
    ctaBody: "A dental examination is needed before composite veneers or whitening. Bring the questions from this page, and tell us anything we should know.",
  },
  fr: {
    metaTitle: "Facettes ou blanchiment : qu'est-ce qui vous convient ? | The Smile Lab",
    eyebrow: "Un guide pour les patients",
    title: "Facettes ou blanchiment : qu'est-ce qui vous convient ?",
    promise: "Voir clairement la différence, avant que personne ne choisisse un soin.",
    disclaimer: "Ceci est une information générale. Seul un dentiste qui a examiné vos dents peut dire ce qui vous convient. Un examen dentaire est nécessaire.",
    book: "Prendre une consultation",
    veneersEyebrow: "Facettes en composite",
    veneersTitle: "À qui elles peuvent convenir",
    veneersLead: "Les facettes en composite sont une résine de la couleur de la dent, collée sur le devant des dents. Elles peuvent vous convenir si vous avez :",
    veneersSuit: [
      "De petits éclats, de petits espaces, des formes inégales ou des dents de devant légèrement irrégulières.",
      "Une coloration que le blanchiment ne peut pas corriger.",
      "Des gencives et des dents saines, avec assez d'émail pour le collage.",
      "L'envie d'une option conservatrice et réparable, et la disposition à l'entretenir.",
    ],
    veneersFirstTitle: "À soigner ou à vérifier d'abord",
    veneersFirst: [
      "Des caries ou une maladie des gencives non traitées.",
      "Un grincement ou un serrement des dents. Une gouttière de nuit, ou un autre plan, peut être nécessaire.",
      "Une hygiène insuffisante, peu d'émail, de très gros plombages ou une occlusion bord à bord.",
      "Un décalage important ou un problème de morsure, qui peut demander d'abord un traitement orthodontique.",
    ],
    veneersLink: "Voir les facettes en composite",
    whiteEyebrow: "Blanchiment dentaire",
    whiteTitle: "La personne pour qui c'est le plus adapté",
    whiteLead: "Une personne aux dents naturelles et aux gencives saines, dont les dents sont tachées ou ont jauni, par exemple à cause du café, du thé, du vin rouge, du tabac ou de l'âge.",
    whiteWaitTitle: "Attendre, ou demander d'abord",
    whiteWait: [
      "Grossesse ou allaitement : reporter, car les preuves sur la sécurité manquent.",
      "Caries, maladie des gencives, racines exposées ou sensibilité marquée.",
      "Couronnes, facettes ou plombages sur les dents visibles. Ils ne blanchissent pas et peuvent alors paraître plus foncés.",
      "Une seule dent foncée, ou une coloration grise ou en bandes, demande d'abord un diagnostic.",
      "Les enfants et les adolescents doivent voir un dentiste avant tout blanchiment.",
    ],
    whiteLink: "Voir le blanchiment dentaire",
    compareEyebrow: "Lequel",
    compareTitle: "Côte à côte",
    compareCaption: "Le blanchiment et les facettes en composite comparés",
    columns: ["Blanchiment", "Facettes en composite"],
    rows: [
      { label: "Ce qui change", whitening: "La couleur des dents naturelles", veneers: "La couleur et la forme" },
      { label: "Inconvénient courant", whitening: "Sensibilité passagère, irritation des gencives", veneers: "Taches, rugosité, éclats" },
      { label: "Avec le temps", whitening: "S'estompe ; des retouches peuvent être nécessaires", veneers: "Demande un polissage, une réparation ou un remplacement" },
    ],
    researchTitle: "Ce que disent les recherches",
    research: [
      "Une méta-analyse de 2023 a trouvé une survie regroupée de 88 % pour les facettes en composite dans des essais randomisés (IC 95 % 81–94 %), avec un suivi moyen de 24 à 97 mois. La survie n'est pas la même chose que l'absence de toute réparation. (J Evid Based Dent Pract)",
      "Un petit essai sur la fermeture d'espaces entre les dents de devant n'a pas trouvé de différence significative de survie entre les facettes en composite (93,4 %) et en céramique (95 %) ; le composite montrait plus souvent des taches et de la rugosité. (PMC11278355)",
      "Les dents usées sont plus difficiles : une étude citée dans une revue rapportait une survie du composite de 90 % à 2 ans et de 50 % à 5 ans. (PMC7650139)",
      "Le blanchiment agit sur les taches de surface et internes, mais seulement sur les dents naturelles. La sensibilité passagère et l'inflammation des gencives sont les effets indésirables les plus courants. (American Dental Association)",
    ],
    quizEyebrow: "Un court repère",
    quizTitle: "Quoi demander au dentiste",
    quizLead: "Vos réponses servent seulement à préparer des questions pour la consultation. Ce n'est pas un diagnostic, et cela ne dit pas quel soin il vous faut.",
    goalLegend: "Qu'aimeriez-vous changer ?",
    goals: [
      { id: "colour", label: "La couleur de mes dents naturelles" },
      { id: "shape", label: "De petits éclats, des espaces, des formes inégales ou des dents de devant un peu irrégulières" },
      { id: "both", label: "À la fois la couleur et la forme" },
      { id: "unsure", label: "Je ne sais pas encore" },
    ],
    checkLegend: "Est-ce que l'un de ces points vous concerne ? Cochez tout ce qui s'applique.",
    checks: [
      { id: "decay", label: "Caries ou maladie des gencives non traitées" },
      { id: "grind", label: "Je grince ou je serre les dents" },
      { id: "pregnant", label: "Je suis enceinte ou j'allaite" },
      { id: "restorations", label: "Couronnes, facettes ou plombages sur des dents visibles" },
      { id: "dark", label: "Une dent foncée, ou une couleur grise ou en bandes" },
      { id: "sensitive", label: "Racines exposées ou sensibilité marquée" },
      { id: "none", label: "Aucun de ces points" },
    ],
    careLegend: "À quel point êtes-vous sûr de vos gencives et de votre nettoyage quotidien ?",
    care: [
      { id: "steady", label: "Mes gencives semblent saines et je me brosse régulièrement" },
      { id: "unsure", label: "Je ne suis pas sûr, ou le nettoyage est difficile" },
    ],
    quizSubmit: "Voir les questions à poser",
    quizNeed: "Indiquez ce que vous aimeriez changer, et ce que vous savez de vos gencives, puis recommencez.",
    resultTitle: "Des questions à emporter",
    resultLead: "Ce n'est pas un diagnostic. Seul un dentiste qui a examiné vos dents peut dire ce qui vous convient.",
    asks: {
      colour: "Si mes dents et mes gencives sont saines, peut-on parler d'un blanchiment pour des taches ou un jaunissement ?",
      shape: "Après avoir vérifié mes gencives et mon émail, peut-on parler de facettes en composite pour de petits éclats, des espaces ou des dents de devant inégales ?",
      both: "Si je souhaite les deux, le blanchiment doit-il venir d'abord, et les facettes être assorties à la nouvelle teinte ?",
      unsure: "Après l'examen, qu'est-ce qui mérite d'être discuté, et qu'est-ce qui doit attendre ?",
      decay: "Faut-il soigner les caries ou la maladie des gencives avant l'une ou l'autre option ?",
      grind: "Je grince ou je serre les dents. Une gouttière de nuit, ou un autre plan, serait-il nécessaire ?",
      pregnant: "Je suis enceinte ou j'allaite. Le blanchiment doit-il être reporté ?",
      restorations: "J'ai des couronnes, des facettes ou des plombages sur des dents visibles. Ils ne blanchissent pas. Comment pourraient-ils paraître à côté de dents blanchies ?",
      dark: "J'ai une seule dent foncée, ou une couleur grise ou en bandes. Que faut-il diagnostiquer d'abord ?",
      sensitive: "J'ai des racines exposées ou une sensibilité marquée. Le blanchiment doit-il attendre ?",
      care: "Un détartrage, et un contrôle des gencives et de l'émail, doivent-ils venir avant tout soin ?",
      always: "Quel est le coût total, la durée attendue, les réparations et l'entretien ? Quel résultat est réaliste ?",
    },
    adviceEyebrow: "Avant de réserver",
    adviceTitle: "Nos recommandations",
    advice: [
      "Faites d'abord un examen dentaire et un détartrage.",
      "Dites si vous grincez des dents, si vous avez une sensibilité, si vous êtes enceinte ou si vous avez des soins dentaires.",
      "Si vous voulez les deux soins, blanchissez d'abord, puis accordez les facettes à la nouvelle teinte.",
      "Demandez le coût total, la durée attendue, les réparations et l'entretien.",
      "Mettez-vous d'accord sur un résultat réaliste avant de commencer.",
      "Évitez le jus de citron, le charbon et les autres astuces maison.",
    ],
    downloadEyebrow: "Gardez une copie",
    downloadTitle: "Le même guide, à relire plus tard",
    downloadBody: "Le PDF est le guide patient dont cette page est tirée. C'est une information générale, pas un plan personnel.",
    download: "Télécharger le guide",
    ctaTitle: "Quand vous êtes prêt, prenez une consultation",
    ctaBody: "Un examen dentaire est nécessaire avant des facettes en composite ou un blanchiment. Apportez les questions de cette page, et dites-nous ce que nous devons savoir.",
  },
};
