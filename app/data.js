/* ====================== */
/* PROFIL */
/* ====================== */

export const PROFILE_OPTIONS = [
  { value: "Femme", label: "Femme" },
  { value: "Homme", label: "Homme" },
];

/* ====================== */
/* ORDRE + LABELS */
/* ====================== */

export const STYLE_ORDER = ["A", "B", "C", "D", "E", "F"];

export const STYLE_LABELS = {
  A: "Classique",
  B: "Traditionnel",
  C: "Sportswear",
  D: "Romantique",
  E: "Flamboyant",
  F: "Artistique",
};

/* ====================== */
/* STYLES COMPLETS */
/* ====================== */

export const STYLES = [
  {
    letter: "A",
    name: "Classique",
    pitch: `Votre diagnostic révèle un style classique, profondément ancré dans l’élégance et la maîtrise.

Vous projetez une image structurée, fiable et cohérente.

Votre force réside dans votre sens du détail et votre goût pour les belles matières.

C’est une base extrêmement solide pour construire une image professionnelle impactante.`,

    description: "Style élégant, structuré et intemporel.",
    impact: "Recherche d’élégance et de cohérence.",
    strengths: "Crédibilité, raffinement.",
    vigilance: "Peut paraître rigide.",
    advice: "Ajouter des touches modernes.",

    clothing: "Tailleurs, vêtements structurés.",
    colors: "Neutres : beige, noir, bleu.",
    hair: "Coiffures nettes et maîtrisées.",
    accessories: "Classiques (foulards, montres).",
    wardrobe: "Qualité > quantité.",
    warning: "Éviter rigidité excessive.",
    brands: "Max Mara, Caroll.",
  },

  {
    letter: "B",
    name: "Traditionnel",
    pitch: `Votre style reflète des valeurs solides et une image rassurante.

Vous privilégiez la stabilité et l’harmonie.

Votre élégance repose sur la qualité et la simplicité.`,

    description: "Style rassurant et structuré.",
    impact: "Besoin de repères.",
    strengths: "Fiabilité, constance.",
    vigilance: "Manque d’audace.",
    advice: "Moderniser légèrement.",

    clothing: "Classiques intemporels.",
    colors: "Couleurs sobres.",
    hair: "Naturelle.",
    accessories: "Discrets.",
    wardrobe: "Stable et cohérente.",
    warning: "Éviter effet daté.",
    brands: "Burberry, Cyrillus.",
  },

  {
    letter: "C",
    name: "Sportswear",
    pitch: `Votre style est dynamique et naturel.

Vous privilégiez le confort et la liberté.

Votre énergie crée une connexion immédiate avec les autres.`,

    description: "Style confortable et dynamique.",
    impact: "Liberté de mouvement.",
    strengths: "Accessibilité, énergie.",
    vigilance: "Trop casual.",
    advice: "Structurer légèrement.",

    clothing: "Tenues confortables et modulables.",
    colors: "Couleurs dynamiques.",
    hair: "Naturelle.",
    accessories: "Pratiques.",
    wardrobe: "Polyvalente.",
    warning: "Éviter négligé.",
    brands: "IKKS, Lacoste.",
  },

  {
    letter: "D",
    name: "Romantique",
    pitch: `Votre style révèle une grande sensibilité esthétique.

Vous exprimez douceur et raffinement.

Votre image est chaleureuse et humaine.`,

    description: "Style féminin et délicat.",
    impact: "Expression de douceur.",
    strengths: "Chaleur, élégance.",
    vigilance: "Peut manquer d’impact.",
    advice: "Structurer davantage.",

    clothing: "Dentelle, matières fluides.",
    colors: "Pastels.",
    hair: "Ondulations.",
    accessories: "Fins et élégants.",
    wardrobe: "Féminine.",
    warning: "Éviter excès de douceur.",
    brands: "Valentino, Nina Ricci.",
  },

  {
    letter: "E",
    name: "Flamboyant",
    pitch: `Votre style est audacieux et affirmé.

Vous aimez être vu et marquer.

Votre image est puissante et charismatique.`,

    description: "Style impactant et visible.",
    impact: "Volonté d’être remarqué.",
    strengths: "Charisme.",
    vigilance: "Excès visuel.",
    advice: "Canaliser.",

    clothing: "Pièces fortes.",
    colors: "Vives et contrastées.",
    hair: "Soignée.",
    accessories: "Imposants.",
    wardrobe: "Expressive.",
    warning: "Éviter surcharge.",
    brands: "Gucci, Versace.",
  },

  {
    letter: "F",
    name: "Artistique",
    pitch: `Votre style est créatif et unique.

Vous exprimez votre personnalité à travers vos choix.

Votre singularité est votre force.`,

    description: "Style créatif et original.",
    impact: "Expression personnelle.",
    strengths: "Créativité.",
    vigilance: "Moins lisible.",
    advice: "Structurer.",

    clothing: "Originales et déstructurées.",
    colors: "Forts contrastes.",
    hair: "Libre.",
    accessories: "Créatifs.",
    wardrobe: "Unique.",
    warning: "Rester lisible.",
    brands: "Yohji Yamamoto.",
  },
];

/* ====================== */
/* VISUAL SERIES */
/* ====================== */

export const VISUAL_SERIES = {
  Femme: Array.from({ length: 29 }, (_, i) => ({
    id: i + 1,
    title: `Série ${i + 1}`,
    choices: ["A", "B", "C", "D", "E", "F"],
  })),

  Homme: Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    title: `Série ${i + 1}`,
    choices: ["A", "B", "C", "D", "E", "F"],
  })),
};

/* ====================== */
/* PERSONALITY QUESTIONS */
/* ====================== */

export const PERSONALITY_QUESTIONS = {
  Femme: [
    {
      id: 1,
      question: "Que préférez-vous ?",
      options: [
        { number: 1, label: "Passer inaperçue" },
        { number: 2, label: "Que l’on vous regarde" },
      ],
    },
    {
      id: 2,
      question: "Vos vêtements pour le travail ?",
      options: [
        { number: 3, label: "Les coordonnées confortables" },
        { number: 4, label: "Les tailleurs classiques" },
        { number: 5, label: "Les lignes souples" },
        { number: 6, label: "À la mode" },
        { number: 7, label: "Les couleurs neutres de très bonne qualité" },
        { number: 8, label: "Hyper féminin" },
      ],
    },
    {
      id: 3,
      question: "Vos vêtements pour le week-end ?",
      options: [
        { number: 9, label: "Tenues de sport et de détente" },
        { number: 10, label: "Jupe ou pantalon avec haut de bonne qualité" },
        { number: 11, label: "Robe fluide, pantalon ou jupe très fraiche" },
        { number: 12, label: "À la dernière mode" },
        { number: 13, label: "Style artiste, ethnique" },
        { number: 14, label: "Simple, mais élégant" },
      ],
    },
    {
      id: 4,
      question: "Quel style aimez-vous le plus porter ?",
      options: [
        { number: 15, label: "Sport, Tonique" },
        { number: 16, label: "Ethnique, Créateur" },
        { number: 17, label: "Très féminin, Sensuel" },
        { number: 18, label: "Classique, BCBG" },
        { number: 19, label: "Chic, Couture" },
        { number: 20, label: "Naturel, Simple" },
      ],
    },
    {
      id: 5,
      question: "Quel maquillage préférez-vous ?",
      options: [
        { number: 21, label: "Aucun maquillage" },
        { number: 22, label: "Naturel et léger" },
        { number: 23, label: "Discret et classique" },
        { number: 24, label: "Féminin et imaginatif" },
        { number: 25, label: "Remarquable et sculpté" },
        { number: 26, label: "Soigné et élégant" },
      ],
    },
    {
      id: 6,
      question: "Pour les lunettes de vue, vos montures sont plutôt :",
      options: [
        { number: 27, label: "Montures transparentes" },
        { number: 28, label: "Montures en écaille" },
        { number: 29, label: "Pas de montures mais des lentilles de vue" },
        { number: 30, label: "Montures classiques" },
        { number: 31, label: "Montures fantaisies" },
        { number: 32, label: "Montures rigolotes" },
      ],
    },
    {
      id: 7,
      question: "Pour les lunettes de soleil, votre préférence est plutôt ?",
      options: [
        { number: 33, label: "Lunettes de grands couturiers" },
        { number: 34, label: "Lunettes en écaille" },
        { number: 35, label: "Lunettes à fine monture" },
        { number: 36, label: "Lunettes à montures fantaisies" },
        { number: 37, label: "Lunettes de sport" },
        { number: 38, label: "Lunettes originales de créateurs" },
      ],
    },
    {
      id: 8,
      question: "Pour vos hauts, vous êtes plutôt :",
      options: [
        { number: 39, label: "Col fourrure" },
        { number: 40, label: "Col rond" },
        { number: 41, label: "Col en dentelle" },
        { number: 42, label: "Col pointu" },
        { number: 43, label: "Col officier" },
        { number: 44, label: "Sans col" },
      ],
    },
    {
      id: 9,
      question: "Pour les sacs à main, vous optez plus facilement pour :",
      options: [
        { number: 45, label: "Le sac Hermès, Vuitton, Chanel…" },
        { number: 46, label: "Le fourre-tout" },
        { number: 47, label: "La pochette" },
        { number: 48, label: "Le sac original, la pièce unique" },
        { number: 49, label: "Le dernier sac à la mode" },
        { number: 50, label: "Le sac à dos" },
      ],
    },
    {
      id: 10,
      question: "De quelle femme préférez-vous le style ?",
      options: [
        {
          number: 51,
          label: "Brigitte Fossey / Hélène Ségara / Elle Fanning / Emma Stone",
        },
        {
          number: 52,
          label: "Claire Chazal / Catherine Deneuve / Kate Middleton",
        },
        {
          number: 53,
          label: "Inès de La Fressange / Carole Bouquet / Victoria Beckham / Jennifer Aniston",
        },
        {
          number: 54,
          label: "Sharon Stone / Ariel Dombasle / Eva Longoria / Beyoncé",
        },
        {
          number: 55,
          label: "Victoria April / Clémentine Célarié / Katy Perry / Pink",
        },
        {
          number: 56,
          label: "Nathalie Simon / Steffy Graf / Laure Manaudou",
        },
      ],
    },
    {
      id: 11,
      question: "Les tissus qui vous attirent ?",
      options: [
        { number: 57, label: "Le jean, le jersey…" },
        { number: 58, label: "Les fibres naturelles, la laine, le coton…" },
        { number: 59, label: "Les tissus luxueux, la soie…" },
        { number: 60, label: "Les fibres métalliques, les fibres modernes…" },
        { number: 61, label: "Les tissus traditionnels, le cachemire, le crêpe…" },
        { number: 62, label: "Le lycra, la mousseline, la dentelle" },
      ],
    },
    {
      id: 12,
      question: "Les chaussures que vous aimez porter le plus souvent ?",
      options: [
        { number: 63, label: "Les baskets" },
        { number: 64, label: "Les talons, les mules" },
        { number: 65, label: "Les modèles originaux" },
        { number: 66, label: "Les escarpins à bouts carrés" },
        { number: 67, label: "Les escarpins sophistiqués affinant la cheville" },
        { number: 68, label: "Les espadrilles" },
      ],
    },
    {
      id: 13,
      question: "Pour les bijoux, votre tendance est plutôt ?",
      options: [
        { number: 69, label: "Un minimum et de préférence des pierres naturelles" },
        { number: 70, label: "Uniquement de l’or, parfois des perles de culture" },
        { number: 71, label: "Des formes larges, des bijoux de créateurs" },
        { number: 72, label: "Des bijoux pas forcément volumineux, mais de grands joailliers" },
        { number: 73, label: "Racés de marques, parfois volumineux" },
        { number: 74, label: "Peu, discrets et fins" },
      ],
    },
  ],

  Homme: [
    {
      id: 1,
      question: "Que préférez-vous ?",
      options: [
        { number: 1, label: "Passer inaperçu" },
        { number: 2, label: "Que l’on vous regarde" },
      ],
    },
    {
      id: 2,
      question: "Vos vêtements pour le travail ?",
      options: [
        { number: 3, label: "Les coordonnées confortables" },
        { number: 4, label: "Les costumes classiques" },
        { number: 5, label: "Les lignes souples" },
        { number: 6, label: "À la mode" },
        { number: 7, label: "Les couleurs neutres de très bonne qualité" },
        { number: 8, label: "Provocateur chic" },
      ],
    },
    {
      id: 3,
      question: "Vos vêtements pour le week-end ?",
      options: [
        { number: 9, label: "Tenues de sport et de détente" },
        { number: 10, label: "Pantalon avec haut de bonne qualité" },
        { number: 11, label: "Tenue fluide, pantalon très frais" },
        { number: 12, label: "À la dernière mode" },
        { number: 13, label: "Style artiste, ethnique" },
        { number: 14, label: "Simple, mais élégant" },
      ],
    },
    {
      id: 4,
      question: "Quel style aimez-vous le plus porter ?",
      options: [
        { number: 15, label: "Sport, Tonique" },
        { number: 16, label: "Ethnique, Créateur" },
        { number: 17, label: "Séducteur" },
        { number: 18, label: "Classique, BCBG" },
        { number: 19, label: "Chic, Couture" },
        { number: 20, label: "Naturel, Simple" },
      ],
    },
    {
      id: 5,
      question: "Quelle apparence préférez-vous donner ?",
      options: [
        { number: 21, label: "Tonique, sportif" },
        { number: 22, label: "Naturel et léger" },
        { number: 23, label: "Discret et classique" },
        { number: 24, label: "Créatif et imaginatif" },
        { number: 25, label: "Remarquable et séducteur" },
        { number: 26, label: "Soigné et simple" },
      ],
    },
    {
      id: 6,
      question: "Pour les lunettes de vue, vos montures sont plutôt :",
      options: [
        { number: 27, label: "Montures transparentes" },
        { number: 28, label: "Montures en écaille" },
        { number: 29, label: "Pas de montures mais des lentilles de vue" },
        { number: 30, label: "Montures classiques" },
        { number: 31, label: "Montures fantaisies" },
        { number: 32, label: "Montures rigolotes" },
      ],
    },
    {
      id: 7,
      question: "Pour les lunettes de soleil, votre préférence est plutôt ?",
      options: [
        { number: 33, label: "Lunettes de grands couturiers" },
        { number: 34, label: "Lunettes en écaille" },
        { number: 35, label: "Lunettes à fine monture" },
        { number: 36, label: "Lunettes à montures fantaisies" },
        { number: 37, label: "Lunettes de sport" },
        { number: 38, label: "Lunettes originales de créateurs" },
      ],
    },
    {
      id: 8,
      question: "Quel sport aimeriez-vous pratiquer ?",
      options: [
        { number: 39, label: "Tennis" },
        { number: 40, label: "Golf" },
        { number: 41, label: "Randonnée" },
        { number: 42, label: "Voile" },
        { number: 43, label: "Saut à l’élastique" },
        { number: 44, label: "Course automobile" },
      ],
    },
    {
      id: 9,
      question: "Pour vos sacs, vous opteriez pour :",
      options: [
        { number: 45, label: "Impérativement de marque" },
        { number: 46, label: "Le fourre-tout" },
        { number: 47, label: "La pochette" },
        { number: 48, label: "L’original, la pièce unique" },
        { number: 49, label: "La dernière tendance" },
        { number: 50, label: "Le sac à dos" },
      ],
    },
    {
      id: 10,
      question: "De quel homme préférez-vous le style ?",
      options: [
        {
          number: 51,
          label: "Francis Lalanne / Vincent Lindon / Ryan Gosling / Guillaume Canet",
        },
        {
          number: 52,
          label: "Patrick Poivre d’Arvor / Barack Obama / David Pujadas / le Prince William",
        },
        {
          number: 53,
          label: "Paul Newman / Pierce Brosnan / Jean Dujardin / George Clooney",
        },
        {
          number: 54,
          label: "David Beckham / Richard Gere / Danny Brillant",
        },
        {
          number: 55,
          label: "Ariel Wizman / Timothée Chalamet / Jared Leto / Stromae / Mika",
        },
        {
          number: 56,
          label: "Bixente Lizarazu / Boris Becker / Matt Pokora / Dwayne Johnson (The Rock)",
        },
      ],
    },
    {
      id: 11,
      question: "Les tissus qui vous attirent ?",
      options: [
        { number: 57, label: "Le jean, le jersey…" },
        { number: 58, label: "Les fibres naturelles, la laine, le coton…" },
        { number: 59, label: "Les tissus luxueux, la soie…" },
        { number: 60, label: "Les fibres métalliques, les fibres modernes…" },
        { number: 61, label: "Les tissus traditionnels, le cachemire…" },
        { number: 62, label: "Les tissus près du corps" },
      ],
    },
    {
      id: 12,
      question: "Les chaussures que vous aimez porter le plus souvent ?",
      options: [
        { number: 63, label: "Les baskets" },
        { number: 64, label: "Les modèles élégants et intemporels" },
        { number: 65, label: "Les modèles originaux" },
        { number: 66, label: "Les modèles à bouts carrés, sobres" },
        { number: 67, label: "Les modèles sophistiqués" },
        { number: 68, label: "Les espadrilles" },
      ],
    },
    {
      id: 13,
      question: "Pour les bijoux et montres, votre tendance est plutôt ?",
      options: [
        { number: 69, label: "Un minimum remarquable" },
        { number: 70, label: "Uniquement de l’or" },
        { number: 71, label: "Des formes larges, des montres de créateurs" },
        { number: 72, label: "Des montres pas forcément volumineuses, mais de grands joailliers" },
        { number: 73, label: "Racés de marques, parfois volumineux" },
        { number: 74, label: "Peu, discrets et fins" },
      ],
    },
    {
      id: 14,
      question: "Pour vos sous-vêtements, la parure idéale est :",
      options: [
        { number: 75, label: "Le caleçon ou short" },
        { number: 76, label: "Le DIM sexy ou rien" },
        { number: 77, label: "Le slip ou caleçon traditionnel" },
        { number: 78, label: "Le slip ou caleçon confortable" },
        { number: 79, label: "Le slip fantaisie, original, ou rigolo" },
        { number: 80, label: "Indifférent, Selon humeur" },
      ],
    },
  ],
};


/* ====================== */
/* HELPERS */
/* ====================== */

export function getStyleByLetter(letter) {
  return STYLES.find((s) => s.letter === letter);
}

export const ANSWER_TO_LETTER = {
  1: "A",
  2: "B",
  3: "C",
  4: "D",
  5: "E",
  6: "F",
};
