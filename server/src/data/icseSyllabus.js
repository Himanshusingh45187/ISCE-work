export const syllabusData = {
  "10": {
    "physics": {
      name: "Physics",
      chapters: [
        { id: "p1", name: "Force, Work, Power and Energy", topics: ["Turning forces", "Uniform circular motion", "Work, energy, power", "Different types of energy", "Machines"] },
        { id: "p2", name: "Light", topics: ["Refraction at plane surfaces", "Refraction through a lens", "Spectrum"] },
        { id: "p3", name: "Sound", topics: ["Reflection of sound waves", "Echoes", "Natural, damped, forced vibrations and resonance", "Loudness, pitch and quality of sound"] },
        { id: "p4", name: "Electricity and Magnetism", topics: ["Ohm's Law", "Electrical power and energy", "Household circuits", "Magnetic effect of a current"] },
        { id: "p5", name: "Heat", topics: ["Calorimetry", "Specific heat capacity", "Latent heat"] },
        { id: "p6", name: "Modern Physics", topics: ["Radioactivity", "Nuclear fission and fusion"] }
      ]
    },
    "chemistry": {
      name: "Chemistry",
      chapters: [
        { id: "c1", name: "Periodic Properties and variations of Properties", topics: ["Periodicity", "Atomic size", "Ionisation potential", "Electron affinity", "Electronegativity"] },
        { id: "c2", name: "Chemical Bonding", topics: ["Electrovalent bonding", "Covalent bonding", "Coordinate bonding"] },
        { id: "c3", name: "Study of Acids, Bases and Salts", topics: ["Properties", "Preparation", "pH scale"] },
        { id: "c4", name: "Analytical Chemistry", topics: ["Action of Ammonium Hydroxide and Sodium Hydroxide on interacting salts"] },
        { id: "c5", name: "Mole Concept and Stoichiometry", topics: ["Gay Lussac's Law", "Avogadro's Law", "Vapour Density", "Percentage composition", "Empirical formula"] },
        { id: "c6", name: "Electrolysis", topics: ["Electrolytes", "Electrochemical series", "Applications of electrolysis"] },
        { id: "c7", name: "Metallurgy", topics: ["Extraction of metals", "Alloys"] },
        { id: "c8", name: "Study of Compounds", topics: ["Hydrogen Chloride", "Ammonia", "Nitric Acid", "Sulphuric Acid"] },
        { id: "c9", name: "Organic Chemistry", topics: ["IUPAC nomenclature", "Alkanes", "Alkenes", "Alkynes", "Alcohols", "Carboxylic acids"] }
      ]
    },
    "mathematics": {
      name: "Mathematics",
      chapters: [
        { id: "m1", name: "Commercial Mathematics", topics: ["GST", "Banking", "Shares and Dividends"] },
        { id: "m2", name: "Algebra", topics: ["Linear Inequations", "Quadratic Equations", "Ratio and Proportion", "Factorisation of Polynomials", "Matrices", "Arithmetic Progression"] },
        { id: "m3", name: "Geometry", topics: ["Similarity", "Loci", "Circles", "Tangents and Intersecting Chords", "Constructions"] },
        { id: "m4", name: "Mensuration", topics: ["Cylinder, Cone and Sphere"] },
        { id: "m5", name: "Trigonometry", topics: ["Trigonometrical Identities", "Heights and Distances"] },
        { id: "m6", name: "Statistics", topics: ["Measures of Central Tendency", "Histogram", "Ogive"] },
        { id: "m7", name: "Probability", topics: ["Random experiments", "Events", "Probability of an event"] }
      ]
    },
    "english": {
      name: "English",
      chapters: [
        { id: "e1", name: "English Language (Paper 1)", topics: ["Composition", "Letter Writing", "Notice and Email", "Comprehension", "Functional Grammar"] },
        { id: "e2", name: "Literature in English (Paper 2)", topics: ["Drama (Julius Caesar/The Merchant of Venice)", "Treasure Trove - Short Stories", "Treasure Trove - Poems"] }
      ]
    },
    "hindi": {
      name: "Hindi",
      chapters: [
        { id: "h1", name: "व्याकरण (Grammar)", topics: ["निबंध लेखन (Essay)", "पत्र लेखन (Letter)", "अपठित गद्यांश (Comprehension)", "व्याकरण (Grammar)"] },
        { id: "h2", name: "साहित्य सागर (Literature)", topics: ["संक्षिप्त कहानियाँ (Short Stories)", "कविताएँ (Poems)"] }
      ]
    }
  },
  "9": {
    "physics": {
      name: "Physics",
      chapters: [
        { id: "p1", name: "Measurements and Experimentation", topics: ["Systems of Unit", "Measurement of Length and Time"] },
        { id: "p2", name: "Motion in One Dimension", topics: ["Scalar and Vector quantities", "Equations of motion"] },
        { id: "p3", name: "Laws of Motion", topics: ["Contact and non-contact forces", "Newton's laws of motion", "Gravitation"] },
        { id: "p4", name: "Fluids", topics: ["Pressure in fluids", "Archimedes' Principle", "Floatation"] }
      ]
    },
    "mathematics": {
      name: "Mathematics",
      chapters: [
        { id: "m1", name: "Pure Arithmetic", topics: ["Rational and Irrational Numbers"] },
        { id: "m2", name: "Commercial Mathematics", topics: ["Compound Interest"] },
        { id: "m3", name: "Algebra", topics: ["Expansions", "Factorisation", "Simultaneous Linear Equations", "Indices", "Logarithms"] }
      ]
    }
  }
};

export const getSubjectsByClass = (classLevel) => {
  const classData = syllabusData[classLevel];
  if (!classData) return [];
  return Object.entries(classData).map(([id, data]) => ({
    id,
    name: data.name
  }));
};

export const getChaptersBySubject = (classLevel, subjectId) => {
  const classData = syllabusData[classLevel];
  if (!classData || !classData[subjectId]) return [];
  return classData[subjectId].chapters;
};
