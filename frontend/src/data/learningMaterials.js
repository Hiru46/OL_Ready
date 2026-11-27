// ===========================================================================
// OL Ready - Comprehensive Learning Materials for all O/L Subjects
// Sri Lanka Grade 11 (O-Level) December Exam Preparation
// ===========================================================================

export const subjects = [
  {
    code: 'SINHALA',
    name: 'සිංහල',
    nameEn: 'Sinhala Language',
    icon: '📖',
    color: '#E53935',
    gradient: 'from-red-500 to-pink-600',
    description: 'සිංහල භාෂාව, ව්‍යාකරණය, සාහිත්‍යය',
  },
  {
    code: 'ENGLISH',
    name: 'ඉංග්‍රීසි',
    nameEn: 'English Language',
    icon: '🌐',
    color: '#1565C0',
    gradient: 'from-blue-500 to-cyan-600',
    description: 'English Grammar, Comprehension, Writing',
  },
  {
    code: 'MATHS',
    name: 'ගණිතය',
    nameEn: 'Mathematics',
    icon: '🔢',
    color: '#2E7D32',
    gradient: 'from-green-500 to-emerald-600',
    description: 'ගණිතය, ජ්‍යාමිතිය, සංඛ්‍යාන',
  },
  {
    code: 'SCIENCE',
    name: 'විද්‍යාව',
    nameEn: 'Science',
    icon: '🧪',
    color: '#6A1B9A',
    gradient: 'from-purple-500 to-indigo-600',
    description: 'ජීව, රසායන, භෞතික විද්‍යාව',
  },
  {
    code: 'HISTORY',
    name: 'ඉතිහාසය',
    nameEn: 'History',
    icon: '🏛️',
    color: '#E65100',
    gradient: 'from-amber-500 to-red-500',
    description: 'ශ්‍රී ලංකා ඉතිහාසය, ලෝක ඉතිහාසය',
  },
  {
    code: 'BUDDHISM',
    name: 'බුද්ධ ධර්ම',
    nameEn: 'Buddhism',
    icon: '🙏',
    color: '#F57F17',
    gradient: 'from-yellow-500 to-orange-500',
    description: 'බෞද්ධ දර්ශනය, ත්‍රිපිටකය, ඉතිහාසය',
  },
  {
    code: 'GEOGRAPHY',
    name: 'භූගෝලය',
    nameEn: 'Geography',
    icon: '🌍',
    color: '#00695C',
    gradient: 'from-teal-500 to-green-600',
    description: 'ශ්‍රී ලංකාව, ලෝකය, සම්පත්',
  },
  {
    code: 'ICT',
    name: 'තොරතුරු හා සන්නිවේදන තාක්‍ෂණය',
    nameEn: 'ICT',
    icon: '💻',
    color: '#0277BD',
    gradient: 'from-sky-500 to-blue-600',
    description: 'දෘඩාංග, මෘදුකාංග, ජාලකරණය',
  },
  {
    code: 'BUSINESS',
    name: 'ව්‍යාපාර හා ගිණුම්කරණය',
    nameEn: 'Business Studies',
    icon: '📊',
    color: '#AD1457',
    gradient: 'from-pink-500 to-rose-600',
    description: 'ව්‍යාපාර, ගිණුම්, ආර්ථික විද්‍යාව',
  },
  {
    code: 'CIVIC',
    name: 'පුරවැසි අධ්‍යාපනය',
    nameEn: 'Civic Education',
    icon: '🏫',
    color: '#4527A0',
    gradient: 'from-violet-500 to-purple-600',
    description: 'ආණ්ඩුක්‍රම ව්‍යවස්ථාව, පුරවැසිකම',
  },
]

// ===========================================================================
// MATHEMATICS - ගණිතය
// ===========================================================================
export const mathsContent = {
  code: 'MATHS',
  units: [
    {
      id: 'maths-1',
      title: '1. සංඛ්‍යා (Numbers)',
      icon: '🔢',
      keyPoints: [
        'ස්වාභාවික සංඛ්‍යා (N): 1, 2, 3, ... — ශුන්‍ය ඇතුළත් නොවේ',
        'ශුන්‍ය ඇතුළු ස්වාභාවික සංඛ්‍යා (W): 0, 1, 2, 3, ...',
        'පූර්ණ සංඛ්‍යා (Z): ...-3, -2, -1, 0, 1, 2, 3, ...',
        'ශ්‍රී ලංකාවේ O/L ගණිතයේ BODMAS නීතිය ඉතා වැදගත්',
        'ප්‍රථමාංශ (Fractions): p/q ආකාරයට ලිවිය හැකි, q≠0',
        'දශමාංශ (Decimals): terminating (නිම වන), non-terminating (නිම නොවන)',
        'ප්‍රතිශතය (Percentage): 100 න් ගිය කොටස, % සංකේතය',
        'අනුපාතය (Ratio): a:b — සරල කිරීමේදී ගොච් (HCF) හරහා',
      ],
      formulas: [
        { label: 'ප්‍රතිශතය', formula: '(ලබා ගත් / මුළු) × 100' },
        { label: 'LCM × HCF = a × b' },
        { label: 'BODMAS', formula: 'Brackets, Orders, Division, Multiplication, Addition, Subtraction' },
      ],
      shortNotes: `සංඛ්‍යා වර්ග: ස්වාභාවික, ශුන්‍ය ඇතුළු, පූර්ණ, ප්‍රථමාංශ, ද්‍රෛසල.
ගොල්ෆ් (LCM) = කොටස් බහු (Lowest Common Multiple).
ගො.පො.සා. (HCF) = ගරිෂ්ඨ පොදු සාධකය (Highest Common Factor).
ගො.පො.ගු. (LCM) = කුඩාම පොදු ගුණාකාරය (Lowest Common Multiple).
ප්‍රාථමික සංඛ්‍යා (Prime Numbers): 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.`,
      examTips: [
        'LCM සහ HCF ගණනය කිරීමට Prime Factorization (ප්‍රාථමික සාධකීකරණ) ක්‍රමය භාවිතා කරන්න',
        'ශුද්ධ ප්‍රාථමික සංඛ්‍යා 1 ලෙස නොගනී — 1 ප්‍රාථමික නොවේ',
        '0 ÷ ඕනෑම සංඛ්‍යාවක් = 0, ඕනෑම සංඛ්‍යාවක් ÷ 0 = නිර්වචිත නොවේ (Undefined)',
      ],
    },
    {
      id: 'maths-2',
      title: '2. වීජ ගණිතය (Algebra)',
      icon: '📐',
      keyPoints: [
        'ප්‍රකාශන සරල කිරීම: සමාන (like) පද සමඟ',
        'සමීකරණ (Equations): = ලකුණෙන් යුතු',
        'ද්විමය ප්‍රකාශන: (a+b)², (a-b)², (a+b)(a-b)',
        'ද්විවර්ග සමීකරණ: ax² + bx + c = 0',
        'ද්විවර්ගීය සූත්‍රය: x = [-b ± √(b²-4ac)] / 2a',
        'ද්විවිකල්ප (Factorization): ගොතා ගැනීමෙන් සරල',
        'එකීකාරී ශ්‍රේණිය (AP): a, a+d, a+2d, ...',
        'ගුණිත ශ්‍රේණිය (GP): a, ar, ar², ...',
      ],
      formulas: [
        { label: '(a+b)²', formula: 'a² + 2ab + b²' },
        { label: '(a-b)²', formula: 'a² - 2ab + b²' },
        { label: '(a+b)(a-b)', formula: 'a² - b²' },
        { label: '(a+b)³', formula: 'a³ + 3a²b + 3ab² + b³' },
        { label: 'ද්විවර්ගීය සූත්‍රය', formula: 'x = [-b ± √(b²−4ac)] / 2a' },
        { label: 'AP nවන පදය', formula: 'aₙ = a + (n−1)d' },
        { label: 'AP එකතුව', formula: 'Sₙ = n/2[2a + (n−1)d]' },
      ],
      shortNotes: `සාධක සෙවීමේ (Factorization) ප්‍රධාන ක්‍රම:
1. පොදු සාධක ගැනීම (Common Factor): 6x² + 9x = 3x(2x + 3)
2. කාණ්ඩ කිරීම (Grouping): ax + ay + bx + by = (a+b)(x+y)
3. වර්ග දෙකක අන්තරය: a² - b² = (a+b)(a-b)
4. වර්ගජ ප්‍රකාශන: x² + (a+b)x + ab = (x+a)(x+b)

විවේචකය (Discriminant) Δ = b² - 4ac:
> 0: තාත්වික, අසමාන මූල දෙකක් (2 real, distinct roots)
= 0: සමාන තාත්වික මූල දෙකක් (2 equal real roots)
< 0: තාත්වික මූල නැත (No real roots)`,
      examTips: [
        'ද්විවර්ගීය සූත්‍රය (Quadratic Formula) ප්‍රශ්නයේ a, b, c ගෙනහිර ලිව්වාම දෝෂ අඩු',
        'AP/GP ශ්‍රේණි ප්‍රශ්නවලදී n, a, d/r නිවැරදිව හඳුනාගෙන සූත්‍ර යොදන්න',
        'AP Sum Sₙ = n/2[2a + (n−1)d] — n ලෙස ලබා දී ඇතිනම් ඕනෑ; nවන පදය දෙනවිට aₙ = a + (n−1)d',
      ],
    },
    {
      id: 'maths-3',
      title: '3. ජ්‍යාමිතිය (Geometry)',
      icon: '📏',
      keyPoints: [
        'ත්‍රිකෝණ: සමපාද (Equilateral), සම-ද්වීපාද (Isosceles), ආවර (Scalene), සෘජුකෝණ (Right-angled)',
        'ත්‍රිකෝණ කෝණ එකතුව = 180°',
        'ජ්‍යා (Chord) ව්‍යාසාර්ධ (Radius): ජ්‍යා ⊥ r නම්, ජ්‍යා ද්විඛණ්ඩ',
        'වෘත්ත: ව්‍යාසාර්ධ (r), ජ්‍යා (chord), ස්පර්ශ රේඛා (tangent), සේකෙදිය (sector)',
        'ස්පර්ශ රේඛාව (Tangent): ස්පර්ශ ලක්‍ෂ්‍යයේ radius ට ⊥',
        'Pythagoras: c² = a² + b² (සෘජුකෝණී ත්‍රිකෝණ)',
        'ත්‍රිකෝණ සමාන (Congruent): SAS, ASA, SSS, AAS',
        'ත්‍රිකෝණ සමරූපතාව (Similar Triangles): AA, SSS, SAS',
      ],
      formulas: [
        { label: 'ත්‍රිකෝණ වර්ගඵලය', formula: '(1/2) × b × h' },
        { label: 'ත්‍රිකෝණ (Heron)', formula: '√[s(s-a)(s-b)(s-c)], s=(a+b+c)/2' },
        { label: 'ව්‍යාසාර්ධ r කළ වෘත්ත විෂ්කම්භය', formula: 'd = 2r' },
        { label: 'වෘත්ත ගේ (Circumference)', formula: 'C = 2πr' },
        { label: 'වෘත්ත වර්ගඵලය', formula: 'A = πr²' },
        { label: 'Pythagoras', formula: 'a² + b² = c²' },
        { label: 'Trigonometry: sin θ', formula: 'Opposite / Hypotenuse' },
        { label: 'cos θ', formula: 'Adjacent / Hypotenuse' },
        { label: 'tan θ', formula: 'Opposite / Adjacent = sin θ / cos θ' },
      ],
      shortNotes: `ත්‍රිකෝණ (SOH-CAH-TOA):
sin = Opposite / Hypotenuse
cos = Adjacent / Hypotenuse
tan = Opposite / Adjacent

ත්‍රිකෝණ කෝණ අගයයන්:
sin 30° = 1/2, cos 30° = √3/2, tan 30° = 1/√3
sin 45° = 1/√2, cos 45° = 1/√2, tan 45° = 1
sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3

Pythagorean Triplets:
3,4,5 | 5,12,13 | 8,15,17 | 7,24,25`,
      examTips: [
        'ත්‍රිකෝණ congruency ලිවිය යුත්තේ vertex order ගළපා (eg: △ABC ≅ △DEF)',
        'Exterior angle of a triangle = sum of the two non-adjacent interior angles',
        'π = 22/7 හෝ 3.14 — ප්‍රශ්නයේ දී ඇති අගය යොදන්න',
      ],
    },
    {
      id: 'maths-4',
      title: '4. ත්‍රිකෝණමිතිය (Trigonometry)',
      icon: '📐',
      keyPoints: [
        'SOH - sin θ = Opp/Hyp | CAH - cos θ = Adj/Hyp | TOA - tan θ = Opp/Adj',
        'sin²θ + cos²θ = 1',
        '1 + tan²θ = sec²θ',
        'sin(90°−θ) = cos θ, cos(90°−θ) = sin θ',
        'sin rule: a/sinA = b/sinB = c/sinC',
        'cos rule: c² = a² + b² − 2ab cos C',
        'Graph of sin x: amplitude 1, period 360°',
      ],
      formulas: [
        { label: 'sin rule', formula: 'a/sinA = b/sinB = c/sinC' },
        { label: 'cos rule', formula: 'c² = a² + b² − 2ab cosC' },
        { label: 'area of triangle', formula: '(1/2)ab sinC' },
        { label: 'sin²θ + cos²θ', formula: '= 1' },
        { label: 'tan θ', formula: 'sin θ / cos θ' },
      ],
      shortNotes: `Key angles to memorize:
θ=0°: sin=0, cos=1, tan=0
θ=30°: sin=½, cos=√3/2, tan=1/√3
θ=45°: sin=cos=1/√2, tan=1
θ=60°: sin=√3/2, cos=½, tan=√3
θ=90°: sin=1, cos=0, tan=undefined`,
      examTips: [
        '"ASTC" (All Students Take Calculus): Quad I all+, Quad II sin+, Quad III tan+, Quad IV cos+',
        'Bearing problems — always measure from North, clockwise',
        'Angle of elevation = angle above horizontal',
      ],
    },
    {
      id: 'maths-5',
      title: '5. සංඛ්‍යාන (Statistics & Probability)',
      icon: '📊',
      keyPoints: [
        'Mean = (ගොතළු / ගොත්ය සංඛ්‍යාව) = Σfx / Σf',
        'Median = මැදට ඇති බිම (Middle value)',
        'Mode = ලේසිම (Most frequent value)',
        'Range = Max − Min',
        'Probability = ඇති ඉලක්කගත ප්‍රතිඵල ගණන / මුළු ප්‍රතිඵල ගණන',
        'P(A) + P(A′) = 1',
        'P(A∪B) = P(A) + P(B) − P(A∩B)',
        'Standard Deviation: spread of data',
      ],
      formulas: [
        { label: 'Mean (Grouped)', formula: 'x̄ = Σfx / Σf' },
        { label: 'Probability', formula: 'P(E) = Favourable outcomes / Total outcomes' },
        { label: 'P(A or B)', formula: 'P(A) + P(B) − P(A∩B)' },
        { label: 'P(A and B) independent', formula: 'P(A) × P(B)' },
        { label: 'Variance', formula: 'σ² = Σf(x−x̄)² / Σf' },
      ],
      shortNotes: `Bar charts, Pie charts, Line graphs, Histograms, Stem-and-leaf.
Cumulative frequency → Ogive curve → Median, Quartiles.
Interquartile Range (IQR) = Q3 − Q1.`,
      examTips: [
        'For grouped data frequency table, use midpoints of class intervals for mean',
        'Pie chart: sector angle = (frequency / total) × 360°',
        'Probability is always between 0 and 1',
      ],
    },
    {
      id: 'maths-6',
      title: '6. ත්‍රිමිතික හැඩ (Mensuration)',
      icon: '📦',
      keyPoints: [
        'Area of Rectangle = l × w',
        'Area of Square = s²',
        'Area of Parallelogram = b × h',
        'Area of Trapezium = (1/2)(a+b)h',
        'Volume of Cuboid = l × w × h',
        'Volume of Cylinder = πr²h',
        'Surface Area of Cylinder = 2πr(r+h)',
        'Volume of Sphere = (4/3)πr³',
      ],
      formulas: [
        { label: 'Rectangle Area', formula: 'l × w' },
        { label: 'Triangle Area', formula: '(1/2) × b × h' },
        { label: 'Circle Area', formula: 'πr²' },
        { label: 'Cuboid Volume', formula: 'l × w × h' },
        { label: 'Cylinder Volume', formula: 'πr²h' },
        { label: 'Cone Volume', formula: '(1/3)πr²h' },
        { label: 'Sphere Volume', formula: '(4/3)πr³' },
        { label: 'Sphere Surface Area', formula: '4πr²' },
        { label: 'Pyramid Volume', formula: '(1/3) × base area × h' },
      ],
      shortNotes: `Units conversions:
1 m = 100 cm, 1 km = 1000 m
1 m² = 10,000 cm²
1 m³ = 1,000,000 cm³
1 litre = 1000 cm³`,
      examTips: [
        'Always convert units before calculating',
        'For composite shapes, break into simpler parts',
        'Cross-section of a prism × length = volume',
      ],
    },
  ],
}

// ===========================================================================
// SCIENCE - විද්‍යාව
// ===========================================================================
export const scienceContent = {
  code: 'SCIENCE',
  units: [
    {
      id: 'sci-1',
      title: '1. ජීව විද්‍යාව: සෛල හා පටක (Cell Biology)',
      icon: '🔬',
      keyPoints: [
        'සෛලය = ජීවීන්ගේ මූලික ව්‍යූහාත්මක හා ක්‍රියාකාරී ඒකකය (Cell = Basic unit of life)',
        'ප්‍රධාන සෛල වර්ග: ශාක සෛල (Plant cells) සහ සත්ත්ව සෛල (Animal cells)',
        'Plant cells have: Cell wall, Chloroplasts, Large central vacuole',
        'Animal cells have: Centrioles, No cell wall',
        'Nucleus = control centre (DNA contained here)',
        'Mitochondria = energy production (ATP)',
        'Chloroplasts = photosynthesis (in plants)',
        'Cell membrane = selective permeable',
        'Osmosis: water moves from low to high solute concentration',
        'Diffusion: molecules move from high to low concentration',
      ],
      formulas: [
        { label: 'Photosynthesis', formula: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (sunlight + chlorophyll)' },
        { label: 'Respiration', formula: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP' },
      ],
      shortNotes: `Levels of organization:
Cell → Tissue → Organ → Organ System → Organism

Types of Tissues:
- Epithelial (අභිච්ඡද පටක): ශරීර පෘෂ්ඨ ආවරණය කරයි
- Muscle: contraction
- Connective: support/connect
- Nervous: impulse transmission`,
      examTips: [
        'අනූනන විභාජනය (Mitosis) = දේහ සෛල වර්ධනයට, ඌනන විභාජනය (Meiosis) = ජන්මාණු සෑදීමට',
        'ප්‍රාග්න්‍යෂ්ටික (Prokaryotes) සෛලවල සත්‍ය න්‍යෂ්ටියක් නැත; සූන්‍යෂ්ටික (Eukaryotes) සෛලවල සංවිධානාත්මක න්‍යෂ්ටියක් ඇත',
        'Stain used for cells: Iodine (starch), Methylene blue (nuclei)',
      ],
    },
    {
      id: 'sci-2',
      title: '2. මිනිස් ශරීරය (Human Body Systems)',
      icon: '🫀',
      keyPoints: [
        'ආහාරය (Digestion): Mouth → Oesophagus → Stomach → Small Intestine → Large Intestine',
        'Blood types: A, B, AB (universal recipient), O (universal donor)',
        'Heart: 4 chambers — 2 atria, 2 ventricles',
        'Pulmonary circulation: heart ↔ lungs',
        'Systemic circulation: heart ↔ body',
        'Nervous system: CNS (brain + spinal cord) + PNS',
        'Neuron types: Sensory, Motor, Relay',
        'Kidney: filters blood, produces urine',
        'Hormones: chemical messengers, travel via blood',
      ],
      formulas: [],
      shortNotes: `Digestive enzymes:
- Salivary amylase: starch → maltose (mouth)
- Pepsin: protein → peptides (stomach, pH 2)
- Lipase: fats → fatty acids + glycerol (small intestine)
- Trypsin: protein (small intestine)

Blood components:
- Red blood cells (RBC): carry O₂ via haemoglobin
- White blood cells (WBC): immune defense
- Platelets: clotting
- Plasma: liquid (90% water)`,
      examTips: [
        'Deoxygenated blood: right side of heart; oxygenated: left side',
        'Reflex arc: stimulus → receptor → sensory neuron → relay neuron → motor neuron → effector → response',
        'Insulin lowers blood sugar; Glucagon raises it',
      ],
    },
    {
      id: 'sci-3',
      title: '3. රසායන විද්‍යාව: පරමාණු (Atomic Structure)',
      icon: '⚛️',
      keyPoints: [
        'Atom = Proton + Neutron (nucleus) + Electron (shells)',
        'Atomic number = number of protons',
        'Mass number = protons + neutrons',
        'Isotopes: same protons, different neutrons',
        'Electron shells: 2, 8, 8, ... filling rule',
        'Valence electrons = outermost shell electrons',
        'Ions: atoms that gain/lose electrons',
        'Ionic bond: electron transfer (metal + non-metal)',
        'Covalent bond: electron sharing (non-metal + non-metal)',
      ],
      formulas: [
        { label: 'Atomic number (Z)', formula: 'Number of protons' },
        { label: 'Mass number (A)', formula: 'Protons + Neutrons' },
        { label: 'Neutrons', formula: 'A − Z' },
        { label: 'Mole', formula: 'n = m / M (n=moles, m=mass(g), M=molar mass)' },
      ],
      shortNotes: `Periodic Table Groups:
Group 1 (Alkali metals): Li, Na, K — 1 valence e⁻, very reactive
Group 7 (Halogens): F, Cl, Br, I — 7 valence e⁻, reactive non-metals
Group 0 (Noble gases): He, Ne, Ar — full outer shell, inert

Reactivity Series (high to low):
K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au`,
      examTips: [
        'Ionic compounds: solid, high melting point, conduct when dissolved',
        'Covalent compounds: low melting point, usually poor conductors',
        'Metal oxides are basic; Non-metal oxides are acidic',
      ],
    },
    {
      id: 'sci-4',
      title: '4. රසායන ප්‍රතික්‍රියා (Chemical Reactions)',
      icon: '🧫',
      keyPoints: [
        'Acids: pH < 7, turns litmus red, donates H⁺',
        'Bases: pH > 7, turns litmus blue, donates OH⁻',
        'Neutralization: Acid + Base → Salt + Water',
        'Oxidation: loses electrons (OIL) / gain O',
        'Reduction: gains electrons (RIG) / loses O',
        'Catalyst: speeds reaction without being consumed',
        'Rusting: Fe + O₂ + H₂O → Fe₂O₃.H₂O',
        'Electrolysis: decomposition by electricity',
      ],
      formulas: [
        { label: 'Neutralization', formula: 'HCl + NaOH → NaCl + H₂O' },
        { label: 'Rusting', formula: 'Fe + O₂ + H₂O → Fe₂O₃' },
        { label: 'Hydrogen + Oxygen', formula: '2H₂ + O₂ → 2H₂O' },
        { label: 'Burning of carbon', formula: 'C + O₂ → CO₂' },
      ],
      shortNotes: `pH Scale:
0–6: Acid (0=strongest acid)
7: Neutral (pure water)
8–14: Alkali (14=strongest alkali)

Tests for gases:
- CO₂: turns limewater milky
- O₂: relights glowing splint
- H₂: burns with squeaky pop
- Cl₂: bleaches damp litmus`,
      examTips: [
        'OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain',
        'Always balance equations — same atoms on both sides',
        'Electrolysis: cathode = negative = reduction; anode = positive = oxidation',
      ],
    },
    {
      id: 'sci-5',
      title: '5. භෞතික විද්‍යාව: බලය හා චලිතය (Forces & Motion)',
      icon: '⚡',
      keyPoints: [
        'Newton\'s 1st Law: Object stays at rest/motion unless force acts',
        'Newton\'s 2nd Law: F = ma',
        'Newton\'s 3rd Law: Every action has equal & opposite reaction',
        'Weight W = mg (g = 10 m/s² or 9.8 m/s²)',
        'Speed = Distance / Time',
        'Velocity: speed with direction',
        'Acceleration: change in velocity / time',
        'Momentum p = mv',
        'Kinetic Energy KE = (1/2)mv²',
        'Gravitational PE = mgh',
        'Work = Force × distance (W = Fd)',
      ],
      formulas: [
        { label: 'Force', formula: 'F = ma (N = kg·m/s²)' },
        { label: 'Weight', formula: 'W = mg' },
        { label: 'Speed', formula: 'v = d/t' },
        { label: 'Acceleration', formula: 'a = (v−u)/t' },
        { label: 'Momentum', formula: 'p = mv' },
        { label: 'KE', formula: '½mv²' },
        { label: 'GPE', formula: 'mgh' },
        { label: 'Work', formula: 'W = Fd cosθ' },
        { label: 'Power', formula: 'P = W/t (Watts)' },
        { label: 'Pressure', formula: 'P = F/A (Pa)' },
      ],
      shortNotes: `Equations of motion (uniform acceleration):
v = u + at
s = ut + ½at²
v² = u² + 2as
s = (u+v)/2 × t

(u=initial velocity, v=final velocity, a=acceleration, t=time, s=displacement)`,
      examTips: [
        'Energy is conserved: KE + PE = constant (no friction)',
        'On velocity-time graph: gradient = acceleration, area = displacement',
        'Pressure increases with depth: P = ρgh',
      ],
    },
    {
      id: 'sci-6',
      title: '6. විද්‍යුත් (Electricity)',
      icon: '🔋',
      keyPoints: [
        'Current I = Q/t (Amperes)',
        'Voltage V = energy per charge (Volts)',
        'Resistance R = V/I (Ohms)',
        'Ohm\'s Law: V = IR',
        'Series circuit: same current, voltages add',
        'Parallel circuit: same voltage, currents add',
        'Power P = IV = I²R = V²/R (Watts)',
        'Energy = Power × time (Joules or kWh)',
      ],
      formulas: [
        { label: 'Ohm\'s Law', formula: 'V = IR' },
        { label: 'Power', formula: 'P = IV = I²R = V²/R' },
        { label: 'Energy', formula: 'E = Pt (J or kWh)' },
        { label: 'Series Resistance', formula: 'R_total = R₁ + R₂ + R₃' },
        { label: 'Parallel Resistance', formula: '1/R_total = 1/R₁ + 1/R₂' },
        { label: 'Charge', formula: 'Q = It' },
      ],
      shortNotes: `Electrical safety:
- Earth wire (green/yellow): safety
- Neutral wire (blue): completes circuit
- Live wire (brown): dangerous, 230V

Transformers:
- Step-up: more secondary turns → higher V
- Step-down: fewer secondary turns → lower V
Vp/Vs = Np/Ns`,
      examTips: [
        'In series, the component with highest resistance gets highest voltage',
        'kWh = kilowatt × hours → electricity billing unit',
        'Magnets: unlike poles attract, like poles repel',
      ],
    },
  ],
}

// ===========================================================================
// ENGLISH - ඉංග්‍රීසි
// ===========================================================================
export const englishContent = {
  code: 'ENGLISH',
  units: [
    {
      id: 'eng-1',
      title: '1. Grammar: Tenses',
      icon: '⏰',
      keyPoints: [
        'Simple Present: He goes / She plays (habitual actions)',
        'Present Continuous: He is going (action happening now)',
        'Present Perfect: He has gone (completed, relevant to now)',
        'Past Simple: He went (specific time in past)',
        'Past Continuous: He was going (action in progress in past)',
        'Past Perfect: He had gone (before another past event)',
        'Future Simple: He will go / He is going to go',
        'Passive voice: Object becomes subject — "The book was written by him"',
      ],
      formulas: [
        { label: 'Active to Passive', formula: 'Subject + Verb + Object → Object + "to be" + Past Participle' },
        { label: 'Question tag +', formula: 'statement is negative → positive tag. "It isn\'t cold, is it?"' },
        { label: 'Conditional 1', formula: 'If + Present Simple, will + base verb' },
        { label: 'Conditional 2', formula: 'If + Past Simple, would + base verb' },
      ],
      shortNotes: `Verb forms:
- Base: go | Past Simple: went | Past Participle: gone
- Base: write | Past: wrote | Past Participle: written
- Base: take | Past: took | Past Participle: taken
- Base: buy | Past: bought | Past Participle: bought
- Base: teach | Past: taught | Past Participle: taught

Common irregular verbs to know:
be/was,were/been | do/did/done | have/had/had | make/made/made | see/saw/seen | come/came/come | give/gave/given | know/knew/known`,
      examTips: [
        'Time words signal tense: "yesterday" → past, "now" → present continuous, "tomorrow" → future',
        'Passive is used when the doer is unknown or unimportant',
        'Reported speech: "I am happy" → She said she was happy (tense shifts back)',
      ],
    },
    {
      id: 'eng-2',
      title: '2. Grammar: Parts of Speech',
      icon: '📝',
      keyPoints: [
        'Noun: person, place, thing, idea (table, John, honesty)',
        'Pronoun: replaces noun (he, she, it, they)',
        'Verb: action/state (run, is, have)',
        'Adjective: describes noun (beautiful, tall)',
        'Adverb: modifies verb/adjective (quickly, very)',
        'Preposition: shows relationship (in, on, at, under)',
        'Conjunction: joins clauses (and, but, because, although)',
        'Article: a/an (indefinite), the (definite)',
      ],
      formulas: [
        { label: 'Article rule', formula: 'a + consonant sound | an + vowel sound' },
        { label: 'Comparative', formula: 'adjective + -er / more + adjective' },
        { label: 'Superlative', formula: 'the + adjective + -est / most + adjective' },
      ],
      shortNotes: `Subject-Verb Agreement:
- Singular subject → singular verb: "The dog runs"
- Plural subject → plural verb: "The dogs run"
- Neither/Either → singular: "Neither is correct"
- Both → plural: "Both are ready"

Prepositions of time:
- at: at 5 o'clock, at Christmas
- on: on Monday, on 5th January
- in: in January, in 2024, in the morning`,
      examTips: [
        'Relative clauses: who (people), which (things), that (both)',
        'Modals: can/could, may/might, shall/will/should/would/must',
        '"Much" = uncountable, "Many" = countable',
      ],
    },
    {
      id: 'eng-3',
      title: '3. Reading Comprehension',
      icon: '📖',
      keyPoints: [
        'Skim: read quickly for main idea',
        'Scan: read to find specific information',
        'Inference: deduce meaning from context',
        'Vocabulary in context: guess meaning from surrounding words',
        'Main idea: usually in first/last paragraph',
        'Topic sentence: first sentence of each paragraph',
        'Supporting details: evidence, examples, statistics',
      ],
      formulas: [],
      shortNotes: `Question types:
1. Factual: "According to the passage..." → find directly in text
2. Vocabulary: "The word _____ means..." → use context clues
3. Inference: "It can be inferred that..." → logical conclusions
4. Main idea: "The main purpose of this passage is..."
5. Attitude/Tone: "The author's attitude is..." → positive/negative/neutral`,
      examTips: [
        'Read questions BEFORE the passage to know what to look for',
        'Underline key words in both questions and passage',
        'For synonym questions, replace word in sentence to check meaning',
        'Never answer from outside knowledge — only use the passage',
      ],
    },
    {
      id: 'eng-4',
      title: '4. Writing Skills',
      icon: '✍️',
      keyPoints: [
        'Letter format: Address | Date | Salutation | Body | Closing | Signature',
        'Formal letter: Dear Sir/Madam, Yours faithfully',
        'Informal letter: Dear [Name], Yours sincerely/Love',
        'Essay structure: Introduction, Body (3 paragraphs), Conclusion',
        'Linking words: Furthermore, However, Therefore, In addition, Nevertheless',
        'Descriptive writing: Use all 5 senses',
        'Narrative writing: Clear sequence, dialogue, characters',
      ],
      formulas: [],
      shortNotes: `Useful phrases:
Introduction: "The purpose of this letter is to..." / "I am writing to..."
Agreement: "In addition, Furthermore, Moreover, Also"
Contrast: "However, On the other hand, Nevertheless, Although"
Cause/Effect: "Therefore, As a result, Consequently, Thus"
Conclusion: "In conclusion, To sum up, Finally"

Formal letter ending:
- If you know name: "Yours sincerely"
- If you don't know name: "Yours faithfully"`,
      examTips: [
        'Always plan before writing — 5 mins of planning saves time',
        'Each paragraph = one main idea + supporting sentences',
        'Check spelling, punctuation, capital letters after writing',
        'Word count matters — aim for required length',
      ],
    },
    {
      id: 'eng-5',
      title: '5. Vocabulary & Idioms',
      icon: '💬',
      keyPoints: [
        'Synonyms: words with similar meaning (big/large/huge)',
        'Antonyms: words with opposite meaning (hot/cold)',
        'Collocations: words that go together (make a decision, do homework)',
        'Phrasal verbs: verb + preposition (give up, look after, carry on)',
        'Idioms: fixed expressions (break a leg = good luck)',
        'Word formation: prefix/suffix (unhappy, happiness)',
      ],
      formulas: [],
      shortNotes: `Common Phrasal Verbs:
give up = stop / give in = surrender
look after = take care of / look up = search for
carry on = continue / carry out = perform
put off = postpone / put up with = tolerate
break down = stop working / break out = escape
take off = remove / take over = assume control

Common Idioms:
- Break a leg = Good luck
- Hit the nail on the head = Exactly right
- Bite the bullet = Endure pain bravely
- Once in a blue moon = Very rarely
- Under the weather = Feeling ill`,
      examTips: [
        'Learn collocations in pairs — not single words',
        'Context is key to guessing idiom meaning',
        'Word families: succeed/success/successful/successfully',
      ],
    },
  ],
}

// ===========================================================================
// SINHALA - සිංහල
// ===========================================================================
export const sinhalaContent = {
  code: 'SINHALA',
  units: [
    {
      id: 'si-1',
      title: '1. සිංහල ව්‍යාකරණය (Sinhala Grammar)',
      icon: '📚',
      keyPoints: [
        'අක්ෂර මාලාව: ශුද්ධ සිංහල හෝඩියේ අක්ෂර 32 කි; මිශ්‍ර සිංහල හෝඩියේ අක්ෂර 60 කි (ස්වර 18, ව්‍යඤ්ජන 42)',
        'නාම පද (Nouns): ප්‍රකෘති, ලිංගය (පුරුෂ, ස්ත්‍රී, නපුංසක), වචනය (ඒක වචන, බහු වචන)',
        'ක්‍රියා පද (Verbs): සකර්මක, අකර්මක, ප්‍රයෝජ්‍ය සහ විධි ක්‍රියා',
        'කාල ත්‍රිත්වය: අතීත කාලය, වර්තමාන කාලය, අනාගත කාලය',
        'කාරක (Voice): කර්තෘ කාරකය (Active) සහ කර්ම කාරකය (Passive)',
        'උක්ත ආඛ්‍යාත පද සම්බන්ධය: උක්තය ඒක වචන නම් ආඛ්‍යාතයද ඒක වචන විය යුතුය',
        'ණ, න සහ ළ, ල භේදය: නිවැරදි අක්ෂර වින්‍යාසය සහ පද බෙදීමේ නීති',
        'සන්ධි හා සමාස: පද එක්වීමෙන් නව පද සෑදෙන ආකාරය',
      ],
      formulas: [],
      shortNotes: `සිංහල විභක්ති 8:
1. ප්‍රථමා (කර්තෘ): ළමයා, ගස
2. කර්ම (ද්විතීයා): ළමයා, ගස
3. කරණ (තෘතීයා): ළමයා කරණකොටගෙන, ගසින්
4. සම්ප්‍රදාන (චතුර්ථී): ළමයාට, ගසට
5. අපාදාන (පඤ්චමී): ළමයාගෙන්, ගසින්
6. සම්බන්ධ (ෂෂ්ඨී): ළමයාගේ, ගසේ
7. ආධාර (සප්තමී): ළමයා කෙරෙහි, ගසෙහි
8. ආලපන: ළමය!, ගස!

උක්ත ආඛ්‍යාත සම්බන්ධය:
- මම ගෙදර යමි (උත්තම පුරුෂ ඒක වචන)
- අපි ගෙදර යමු (උත්තම පුරුෂ බහු වචන)
- ඔබ ගෙදර යෙහි / යන්නෙහි (මධ්‍යම පුරුෂ ඒක වචන)
- තෙපි / ඔබලා ගෙදර යවු (මධ්‍යම පුරුෂ බහු වචන)
- හේ / ඔහු ගෙදර යයි (ප්‍රථම පුරුෂ ඒක වචන)
- ඔවුහු ගෙදර යති (ප්‍රථම පුරුෂ බහු වචන)`,
      examTips: [
        'උක්ත ආඛ්‍යාත සම්බන්ධය පරීක්ෂා කිරීමේදී කර්තෘගේ පුරුෂය හා වචනය අනුව ක්‍රියාව ලියන්න',
        'අක්ෂර වින්‍යාසයේ "ණ/න", "ළ/ල", "ශ/ෂ/ස" යෙදුම්වල නීති කටපාඩම් කරගන්න',
        'කර්ම කාරක වාක්‍යයක උක්ත වන්නේ කර්මය බවත්, කර්තෘ තෘතීයා විභක්තිය ගන්නා බවත් මතක තබාගන්න',
      ],
    },
    {
      id: 'si-2',
      title: '2. සාහිත්‍යය හා රසවින්දනය (Literature & Appreciation)',
      icon: '📜',
      keyPoints: [
        'සම්භාව්‍ය ගද්‍ය සාහිත්‍යය: අමාවතුර (ගුරුළුගෝමී), බුත්සරණ (විද්‍යාචක්‍රවර්තී), සද්ධර්මරත්නාවලිය (ධර්මසේන හිමි), පූජාවලිය (මයුරපාද හිමි)',
        'සම්භාව්‍ය පද්‍ය සාහිත්‍යය: කව්සිළුමිණ, ගුත්තිල කාව්‍යය (වෑත්තෑවේ හිමි), සැළලිහිණි සන්දේශය (තොටගමුවේ ශ්‍රී රාහුල හිමි), ලෝවැඩ සඟරාව',
        'ජාතක කථා: පන්සිය පනස් ජාතක පොත (කුරුණෑගල යුගය) — උම්මග්ග, වෙස්සන්තර ජාතක',
        'කාව්‍ය අලංකාර: උපමා (Simile), රූපක (Metaphor), උත්ප්‍රේක්ෂා, අතිශයෝක්ති',
        'නූතන සාහිත්‍යය: නවකථා, කෙටිකථා, නාට්‍ය (මනමේ, සිංහබාහු - මහාචාර්ය එදිරිවීර සරච්චන්ද්‍ර)',
        'පද්‍ය විචාරය: වෘත්තය, රිද්මය, එළිසමය, ශබ්ද මාධූර්යය සහ භාව ප්‍රකාශනය',
      ],
      formulas: [],
      shortNotes: `ප්‍රධාන සාහිත්‍ය යුග සහ කෘති:
- පොළොන්නරු යුගය: අමාවතුර, සසදාවත, මුවදෙව්දාවත
- දඹදෙණි යුගය: කව්සිළුමිණ, පූජාවලිය, සද්ධර්මරත්නාවලිය, සිදත් සඟරාව
- කුරුණෑගල යුගය: පන්සිය පනස් ජාතක පොත් වහන්සේ, සිංහල බෝධිවංශය
- කෝට්ටේ යුගය (ස්වර්ණමය යුගය): ගුත්තිලය, සැළලිහිණි, පරවි, කෝකිල, ගිරා, හංස සන්දේශ, ලෝවැඩ සඟරාව

කාව්‍ය රසාස්වාදය:
- ශෘංගාර රසය (ආදරය, සෙනෙහස)
- කරුණා රසය (ශෝකය, අනුකම්පාව)
- වීර රසය (ධෛර්යය, වික්‍රමය)
- ශාන්ත රසය (සන්සුන් බව, දහම් සිතිවිලි)`,
      examTips: [
        'පද්‍ය විචාරයේදී කවියා භාවිතා කර ඇති උපමා, රූපක උපුටා දක්වමින් ඒවායින් රසය මතුවන අයුරු පෙන්වන්න',
        'ජාතක කථා ආශ්‍රිත ප්‍රශ්නවල චරිත නිරූපණය සහ සමාජ ආදර්ශය විස්තර කරන්න',
        'කතුවරුන් සහ ඔවුන් අයත් සාහිත්‍ය යුග නිවැරදිව මතක තබාගන්න',
      ],
    },
  ],
}

// ===========================================================================
// HISTORY - ඉතිහාසය
// ===========================================================================
export const historyContent = {
  code: 'HISTORY',
  units: [
    {
      id: 'hist-1',
      title: '1. ශ්‍රී ලංකාවේ ප්‍රාග් ඓතිහාසික යුගය (Pre-History)',
      icon: '🗿',
      keyPoints: [
        'ශ්‍රී ලංකාවේ ප්‍රාග් ඓතිහාසික මානවයා: බලංගොඩ මානවයා (Homo sapiens balangodensis)',
        'මානව සාධක හමුවූ ස්ථාන: පාහියංගල ලෙන, බටදොඹලෙන, කිතුල්ගල බෙලිලෙන, බෙල්ලන්බැඳිපැලැස්ස',
        'ක්ෂුද්‍ර ශිලා මෙවලම් (Microlithic tools): ජැස්පර් සහ කහඳ පාෂාණවලින් නිර්මාණය කරන ලද ආයුධ',
        'යකඩ යුගය සහ මූල ඓතිහාසික යුගය: ඉබ්බන්කටුව සුසාන භූමිය (මහශිලා සුසාන සම්ප්‍රදාය)',
      ],
      formulas: [],
      shortNotes: `ප්‍රාග් ඓතිහාසික මානවයාගේ ලක්ෂණ:
- පාහියංගල ලෙන: වසර 37,000 කට පෙර මානව හිස්කබල් අවශේෂ
- ජීවන රටාව: දඩයම් යුගය, කැලෑ අල වර්ග, වන ඵල සහ මස් පරිභෝජනය
- මූල ඓතිහාසික යුගය: මැටි බඳුන් භාවිතය, යකඩ උණු කිරීම, කෘෂිකර්මාන්තයට යොමුවීම
- ඉබ්බන්කටුව: මැටි බඳුන් තුළ අළු සහ අස්ථි තැන්පත් කර සාදන ලද සොහොන් ගැබ්`,
      examTips: [
        'ලංකා සිතියමේ පාහියංගල, බටදොඹලෙන සහ ඉබ්බන්කටුව ලකුණු කිරීමට පුරුදු වන්න',
        'බලංගොඩ මානවයාගේ ආහාර රටාව හා මෙවලම් තාක්ෂණය කෙටි ප්‍රශ්නවලට නිතර පැමිණේ',
      ],
    },
    {
      id: 'hist-2',
      title: '2. ශ්‍රී ලංකාවේ පුරාණ රාජධානි හා වාරි ශිෂ්ටාචාරය (Ancient Kingdoms)',
      icon: '👑',
      keyPoints: [
        'අනුරාධපුර යුගය: පණ්ඩුකාභය, දේවානම්පියතිස්ස, දුටුගැමුණු, වළගම්බා, ධාතුසේන රජවරු',
        'දුටුගැමුණු රජු: රට එක්සේසත් කිරීම, රුවන්වැලිසෑය, මිරිසවැටිය, ලෝවාමහාපාය ඉදිකිරීම',
        'වළගම්බා රජු: ආක්‍රමණිකයන් පලවාහැරීම, අභයගිරිය ඉදිකිරීම, ත්‍රිපිටකය ග්‍රන්ථාරූඪ කිරීම',
        'ධාතුසේන රජු: කලාවැව ඉදිකිරීම සහ යෝධ ඇළ (ජය ගඟ) නිර්මාණය',
        'පොළොන්නරු යුගය: I වන විජයබාහු (සොළීන් පලවාහැරීම), මහා පරාක්‍රමබාහු, නිශ්ශංකමල්ල රජවරු',
        'වාරි තාක්ෂණික විශිෂ්ටත්වය: බිසෝකොටුව (දිය පීඩනය පාලනය කිරීම), රළපනාව, සොරොව්ව',
        'මහා පරාක්‍රමබාහු රජු: පරාක්‍රම සමුද්‍රය නිර්මාණය කිරීම සහ රට සහලින් ස්වයංපෝෂිත කිරීම',
      ],
      formulas: [],
      shortNotes: `පුරාණ වාරි නිර්මාණ සහ රජවරු:
- මින්නේරිය වැව, කවුඩුල්ල වැව: මහාසේන රජු (මින්නේරි දෙවියෝ)
- තිසාවැව, බාසවක්කුලම (අභය වැව): පණ්ඩුකාභය / දේවානම්පියතිස්ස රජවරු
- කලාවැව, යෝධ ඇළ: ධාතුසේන රජු
- පරාක්‍රම සමුද්‍රය: මහා පරාක්‍රමබාහු රජු

බිසෝකොටුව (Cistern Sluice):
වැව් බැම්මට හානි නොවී ජල පීඩනය පාලනය කරමින් පිටතට ජලය මුදාහරින අතිවිශිෂ්ට සිංහල වාරි ඉංජිනේරු නිපැයුමකි.`,
      examTips: [
        'ප්‍රධාන වැව්, ඇළ මාර්ග සහ ඒවා ඉදිකළ රජවරුන්ගේ නම් නිවැරදිව මතක තබාගන්න',
        'බිසෝකොටුවේ වැදගත්කම සහ වාරි ශිෂ්ටාචාරය පිළිබඳ ප්‍රශ්න අනිවාර්ය රචනා ප්‍රශ්න ලෙස පැමිණේ',
      ],
    },
    {
      id: 'hist-3',
      title: '3. යුරෝපීය ආක්‍රමණය (European Colonization)',
      icon: '⚓',
      keyPoints: [
        'Portuguese: 1505 — Lorenzo de Almeida ශ්‍රී ලංකාවට',
        'Portuguese period: 1505–1658 (153 years)',
        'Dutch (VOC): 1658–1796 — ගාලු කොටුව සහ කොළඹ බලකොටුව පාලනය',
        'British: 1796 — coastal | 1815 — entire island',
        '1815 Kandyan Convention — final kingdom falls',
        '1818 නිදහස් අරගලය: ඌව වෙල්ලස්ස කැරැල්ල (කැප්පෙටිපොළ දිසාව)',
        '1848 නිදහස් අරගලය: මාතලේ කැරැල්ල (වීර පුරන් අප්පු, ගොන්ගාලේගොඩ බණ්ඩා)',
        '1931: Donoughmore Constitution (Universal Franchise)',
        '1948, February 4: Independence from British',
      ],
      formulas: [],
      shortNotes: `Colonial Impact:
Portuguese: Catholicism, churches, cinnamon trade
Dutch: Roman-Dutch law, canals, land reforms
British: Tea/rubber plantations, railways, English education, civil service

National Leaders:
- S.W.R.D. Bandaranaike — 1st prime minister after Senanayake
- D.S. Senanayake — 1st Prime Minister of Independent Ceylon
- Solomon Bandaranaike (1956) — Official Language Act (Sinhala Only)`,
      examTips: [
        'Remember dates: 1505 (Portuguese), 1658 (Dutch), 1796 (British coastal), 1815 (British full), 1948 (Independence)',
        'Know the causes and results of each rebellion',
        '1931 Donoughmore = Women and poor got vote for first time',
      ],
    },
    {
      id: 'hist-4',
      title: '4. ලෝක ඉතිහාසය (World History)',
      icon: '🌍',
      keyPoints: [
        'French Revolution: 1789 — Causes: inequality, bread prices, Enlightenment',
        'Industrial Revolution: 1760s England — Steam engine (Watt)',
        'World War I: 1914–1918 — Austria-Hungary vs Serbia → global war',
        'World War II: 1939–1945 — Germany (Hitler), Italy, Japan vs Allies',
        'United Nations founded: 1945',
        'Cold War: 1947–1991 — USA vs USSR (not direct war)',
        'Non-Aligned Movement (NAM) — Nehru, Nasser, Tito, Nkrumah',
        'Decolonization: Asia and Africa gained independence post-WWII',
      ],
      formulas: [],
      shortNotes: `French Revolution causes (STEP):
Social inequality, Tax burden, Enlightenment ideas, Political mismanagement

WWI causes (MAIN):
Militarism, Alliance system, Imperialism, Nationalism

WWII key events:
1939: Germany invades Poland → war declared
1941: Japan attacks Pearl Harbour → USA joins
1944: D-Day (Normandy invasion)
1945: Atomic bombs (Hiroshima & Nagasaki) → Japan surrenders`,
      examTips: [
        'Know causes AND consequences — not just events',
        'NAM principles: peaceful coexistence, anti-colonialism',
        'League of Nations (1920) failed → UN (1945) formed',
        'Know key leaders: Hitler, Stalin, Churchill, Roosevelt, Gandhi',
      ],
    },
  ],
}

// ===========================================================================
// BUDDHISM - බුද්ධ ධර්ම
// ===========================================================================
export const buddhismContent = {
  code: 'BUDDHISM',
  units: [
    {
      id: 'bud-1',
      title: '1. ශ්‍රී ගෞතම බුදු රජාණෝ (Life of the Buddha)',
      icon: '☸️',
      keyPoints: [
        'ජන්මය: කිඹුල්වත්පුර සුද්ධෝදන රජුට සහ මායා දේවියට දාව ලුම්බිණි සල් උයනේදී සිදු විය (සිද්ධාර්ථ කුමාරෝත්පත්තිය)',
        'සතර පෙරනිමිති: මහල්ලා, ලෙඩා, මළමිනිය සහ පැවිදි රුව දැකීමෙන් ගිහිගෙය පිළිබඳ කළකිරීමට පත් වීම',
        'මහාභිනිෂ්ක්‍රමණය: වයස අවුරුදු 29 දී කන්ථක අශ්වයා පිට නැගී අනෝමා ගං තෙරට ගොස් පැවිදි වීම',
        'දුෂ්කර ක්‍රියාව: සය වසරක් උරුවේලාවේ සේනානි නිගමයේදී දැඩි තපස් රැකීම',
        'සම්බුද්ධත්වය: වයස අවුරුදු 35 දී බුද්ධගයාවේ ජය ශ්‍රී මහා බෝධි මූලයේදී චතුරාර්ය සත්‍ය අවබෝධ කරගෙන බුද්ධත්වයට පත්වීම',
        'ප්‍රථම ධර්ම දේශනාව: බරණැස ඉසිපතන මිගදායේදී පස්වග තවුසන්ට "ධම්මචක්කප්පවත්තන සූත්‍රය" දේශනා කිරීම',
        'මහා පරිනිර්වාණය: වයස අවුරුදු 80 දී කුසිනාරා නුවර මල්ල රජදරුවන්ගේ උපවත්තන සල් උයනේදී පිරිනිවීම',
      ],
      formulas: [],
      shortNotes: `බුදු සිරිතේ වැදගත් සන්ධිස්ථාන:
- ගුරුභවතුන්: ආලාරකාලාම සහ උද්දකරාමපුත්ත තවුසන්
- පස්වග තවුසන්: කොණ්ඩඤ්ඤ, භද්දිය, වප්ප, මහානාම, අස්සජි
- අග්‍රශ්‍රාවක දෙනම: සැරියුත් සහ මුගලන් මහ රහතන් වහන්සේලා
- අග්‍ර උපස්ථායක: ආනන්ද මහරහතන් වහන්සේ
- ප්‍රධාන දායක/දායිකාවන්: අනේපිඬු සිටුතුමා (ජේතවනාරාමය) සහ විශාඛා මහා උපාසිකාව (පූර්වාරාමය)`,
      examTips: [
        'බුද්ධ චරිතයේ වැදගත් ස්ථාන (ලුම්බිණිය, බුද්ධගයාව, බරණැස, කුසිනාරාව) ඉන්දීය සිතියමේ ලකුණු කිරීමට නිතර අසයි',
        'පස්වග මහණුන්ගේ නම් සහ දම්සක් පැවතුම් සූත්‍රයේ අන්තර්ගතය හොඳින් මතක තබාගන්න',
        'බුද්ධත්වයට පත්වීමෙන් පසු ගතකළ සත් සතිය (අනිමිසලෝචන, රත්නචංක්‍රමණ, රත්නඝර...) පිළිවෙළින් පාඩම් කරන්න',
      ],
    },
    {
      id: 'bud-2',
      title: '2. ධර්මය (Dhamma - Core Teachings)',
      icon: '☸️',
      keyPoints: [
        'ත්‍රිවිධ රත්නය (Triple Gem): බුද්ධ, ධම්ම, සංඝ',
        'චතුරාර්ය සත්‍ය (Four Noble Truths): දුක්ඛ සත්‍යය, සමුදය සත්‍යය, නිරෝධ සත්‍යය, මාර්ග සත්‍යය',
        'ආර්ය අෂ්ටාංගික මාර්ගය: මධ්‍යම ප්‍රතිපදාව හෙවත් නිවන් ලබාගැනීමේ එකම මග',
        'ත්‍රිලක්‍ෂණය: අනිත්‍ය (Impermanence), දුක්ඛ (Suffering), අනාත්ම (Non-self)',
        'පටිච්චසමුප්පාදය: හේතුඵල ධර්මය — අවිද්‍යා පච්චයා සංඛාරා ආදී වශයෙන් හේතු මත සියල්ල හටගැනීම',
        'පංචශීලය: ගිහි බෞද්ධයාගේ මූලික නිත්‍ය ශීලය (ප්‍රාණඝාත, අදත්තාදාන, කාමමිථ්‍යාචාර, මුසාවාද, සුරාමේරය)',
        'දස කුසල් සහ දස අකුසල්: කය (3), වචනය (4), සිත (3) මගින් සිදුවන ක්‍රියා',
      ],
      formulas: [],
      shortNotes: `ආර්ය අෂ්ටාංගික මාර්ගය (ත්‍රිශික්ෂාවට බෙදීම):
1. ප්‍රඥා ශික්ෂාව:
   - සම්මා දිට්ඨි (නිවැරදි දැකීම)
   - සම්මා සංකප්ප (නිවැරදි කල්පනාව)

2. සීල ශික්ෂාව:
   - සම්මා වාචා (නිවැරදි වචනය)
   - සම්මා කම්මන්ත (නිවැරදි ක්‍රියාව)
   - සම්මා ආජීව (නිවැරදි දිවිපැවැත්ම)

3. සමාධි ශික්ෂාව:
   - සම්මා වායාම (නිවැරදි උත්සාහය)
   - සම්මා සති (නිවැරදි සිහිය)
   - සම්මා සමාධි (නිවැරදි එකඟතාව)`,
      examTips: [
        'ආර්ය අෂ්ටාංගික මාර්ගයේ අංග 8 සහ ඒවා ත්‍රිශික්ෂාවට අයත් වන ආකාරය වගුවක් ලෙස නිතර විභාගයට එයි',
        'චතුරාර්ය සත්‍යයේ පිළිවෙළ: දුක්ඛ (ලෙඩ රෝගය), සමුදය (හේතුව - තෘෂ්ණාව), නිරෝධ (සුවය - නිවන), මාර්ග (බෙහෙත - අෂ්ටාංගික මග)',
        'ත්‍රිලක්ෂණයෙන් අනිත්‍ය, දුක්ඛ, අනාත්ම සංකල්ප පැහැදිලි කිරීමට කෙටි සටහන් සූදානම් කරගන්න',
      ],
    },
    {
      id: 'bud-3',
      title: '3. ශ්‍රී ලංකාවේ බෞද්ධ ඉතිහාසය (Buddhism in Sri Lanka)',
      icon: '🏛️',
      keyPoints: [
        'මහින්දාගමනය: දේවානම්පියතිස්ස රජු දවස පොසොන් පුන් පොහෝ දින මිහිඳු මහරහතන් වහන්සේ මිහින්තලයට වැඩම කරවීම',
        'සංඝමිත්තා තෙරණියගේ පැමිණීම: ජය ශ්‍රී මහා බෝධි දක්ෂිණ ශාඛාව වැඩමවීම සහ මෙහෙණි සසුන පිහිටුවීම',
        'ප්‍රථම ථූපය: අනුරාධපුර ථූපාරාමය ඉදිකිරීම (දකුණු අකු ධාතූන් වහන්සේ නිදන් කර)',
        'ත්‍රිපිටකය ග්‍රන්ථාරූඪ කිරීම: වළගම්බා (වට්ටගාමිණී අභය) රජු දවස මාතලේ අලුවිහාරයේදී සිදු වීම',
        'මහා විහාරය සහ අභයගිරිය: ලංකාවේ බෞද්ධ අධ්‍යාපනයේ සහ සම්ප්‍රදායන්ගේ ප්‍රධාන මධ්‍යස්ථාන',
        'දන්ත ධාතූන් වහන්සේගේ ආගමනය: කිත්සිරිමෙවන් රජු දවස හේමමාලා සහ දන්ත කුමරුන් විසින් කාලිංග දේශයේ සිට වැඩමවීම',
      ],
      formulas: [],
      shortNotes: `ශ්‍රී ලංකාවේ බෞද්ධ සංස්කෘතික සන්ධිස්ථාන:
- මිහිඳු හිමියන් දේශනා කළ ප්‍රථම සූත්‍රය: චූලහත්ථිපදෝපම සූත්‍රය
- ලක්දිව ප්‍රථම භික්ෂුව: අරිට්ඨ කුමරු (මහා අරිට්ඨ තෙරණුවෝ)
- ලක්දිව ප්‍රථම භික්ෂුණිය: අනුලා දේවිය
- මහා සෑයන්: රුවන්වැලි මහා සෑය (දුටුගැමුණු රජ), ජේතවනාරාමය (මහසෙන් රජ), අභයගිරිය (වළගම්බා රජ)
- වාරි ශිෂ්ටාචාරය සහ දාගැබ්: වැවයි දාගැබයි ගමයි පන්සලයි සංකල්පය`,
      examTips: [
        'මහින්දාගමනය නිසා මෙරට ආර්ථික, දේශපාලනික හා සංස්කෘතික ක්ෂේත්‍රවල ඇතිවූ පුනරුදය ගැන රචනා ප්‍රශ්න නිතර අසනු ලැබේ',
        'ත්‍රිපිටකය ග්‍රන්ථාරූඪ කිරීමට හේතු වූ කරුණු (බැමිණිතියා සාය, ධර්මධර භික්ෂූන් වහන්සේලා අඩුවීම) ලියන්නට සූදානම් වන්න',
      ],
    },
  ],
}

// ===========================================================================
// GEOGRAPHY - භූගෝලය
// ===========================================================================
export const geographyContent = {
  code: 'GEOGRAPHY',
  units: [
    {
      id: 'geo-1',
      title: '1. ශ්‍රී ලංකාවේ භෞතික ලක්‍ෂණ (Physical Geography of Sri Lanka)',
      icon: '🗺️',
      keyPoints: [
        'ශ්‍රී ලංකාව: ඉන්දියන් සාගරයේ පිහිටි දූපතක් වන අතර, පෝක් සමුද්‍ර සන්ධියෙන් ඉන්දියාවෙන් වෙන්වේ',
        'මුළු භූමි ප්‍රමාණය: 65,610 km²',
        'පිහිටීම: උතුරු අක්ෂාංශ 5°55′ - 9°51′ සහ නැගෙනහිර දේශාංශ 79°41′ - 81°53′ අතර',
        'උසම ස්ථානය: පිදුරුතලාගල කන්ද (මීටර් 2,524), දෙවන උසම කිරගල්පොත්ත (2,395m), ශ්‍රී පාදය (2,243m)',
        'දිගම ගංගාව: මහවැලි ගඟ (335 km) — මධ්‍යම කඳුකරයෙන් ඇරඹී ත්‍රිකුණාමලයෙන් මුහුදට වැටේ',
        'මධ්‍යම කඳුකරය: නුවරඑළිය, මහනුවර, බදුල්ල ආශ්‍රිත භූමි ප්‍රදේශය',
        'ප්‍රධාන දේශගුණික කලාප 3: තෙත් කලාපය, වියළි කලාපය, අතරමැදි කලාපය',
        'මෝසම් සුළං: නිරිතදිග මෝසම (මැයි-සැප්තැම්බර්), ඊසානදිග මෝසම (ඔක්තෝබර්-පෙබරවාරි)',
      ],
      formulas: [],
      shortNotes: `Sri Lanka Major Rivers:
Mahaweli (335km) | Kelani | Kalu | Walawe | Deduru | Maha Oya

Major Cities:
Colombo (commercial capital) | Sri Jayawardenepura Kotte (official capital)
Kandy (cultural capital) | Galle | Jaffna | Trincomalee | Anuradhapura

Soil Types:
Red-Yellow latosol (Wet Zone) | Reddish Brown Earth (Dry Zone) | Alluvial (river valleys)`,
      examTips: [
        'Wet Zone (SW) receives SW Monsoon; Dry Zone (NE, N) receives NE Monsoon',
        'Highland area in central Sri Lanka creates rain shadow on eastern side',
        'Know key provinces, districts, and their characteristics',
      ],
    },
    {
      id: 'geo-2',
      title: '2. ශ්‍රී ලංකාවේ ගොවිතැන (Agriculture in Sri Lanka)',
      icon: '🌾',
      keyPoints: [
        'Tea: Central Highlands (Nuwara Eliya, Hatton) — main export crop',
        'Rubber: Wet Zone (Kegalle, Kalutara, Ratnapura)',
        'Coconut: Western & Northwestern coastal areas',
        'Rice (Paddy): Dry Zone irrigation (Polonnaruwa, Anuradhapura)',
        'Spices: Cinnamon (Western), Pepper (Wet Zone)',
        'Gem Mining: Ratnapura (Gem capital)',
        'Fisheries: coastal areas — Negombo, Jaffna, Trincomalee',
      ],
      formulas: [],
      shortNotes: `Plantation Crops (Wet Zone):
- Tea: 1,500-2,500m elevation, cool climate, British introduced 1850s
- Rubber: Below 600m, warm and wet climate (Brazilian origin)
- Coconut: Coastal, sandy soils

Irrigation Systems:
- Ancient: Parakrama Samudra, Minneriya Tank, Kala Wewa
- Modern: Mahaweli Development Program (1977-)
  Victoria, Kotmale, Randenigala dams`,
      examTips: [
        'Tea = highlands | Rubber = mid-country wet zone | Coconut = coastal lowlands',
        'Mahaweli scheme diverted water from Wet Zone to Dry Zone for irrigation',
        'Sri Lanka is world-famous for Ceylon Tea quality',
      ],
    },
    {
      id: 'geo-3',
      title: '3. ලෝක භූගෝල විද්‍යාව (World Geography)',
      icon: '🌏',
      keyPoints: [
        'Continents (7): Asia, Africa, North America, South America, Europe, Australia, Antarctica',
        'Oceans (5): Pacific, Atlantic, Indian, Arctic, Southern',
        'Latitude: horizontal lines, 0° = Equator, 90°N/S = Poles',
        'Longitude: vertical lines, 0° = Prime Meridian (Greenwich)',
        'Tropic of Cancer: 23.5°N | Tropic of Capricorn: 23.5°S',
        'Climate zones: Tropical, Sub-tropical, Temperate, Polar',
        'Tectonic plates: cause earthquakes, volcanoes, mountains',
        'Ring of Fire: Pacific Ocean — volcanic/earthquake zone',
      ],
      formulas: [
        { label: 'Time difference', formula: '1° longitude = 4 minutes' },
        { label: 'Contour interval', formula: 'Vertical distance between contour lines' },
        { label: 'Scale', formula: 'Map distance / Actual distance' },
      ],
      shortNotes: `World's Largest/Longest:
- Largest continent: Asia
- Largest ocean: Pacific
- Longest river: Nile (Africa) / Amazon (South America — by volume)
- Highest mountain: Everest 8,849m (Nepal/Tibet)
- Largest country (area): Russia
- Most populous country: India

Wind systems:
- Trade winds: blow towards equator (NE trades in N hemisphere)
- Westerlies: blow from west in temperate regions
- Monsoons: seasonal reversal (South/Southeast Asia)`,
      examTips: [
        'Latitude tells you climate zone; Longitude tells you time zone',
        'Contour lines close together = steep slope; far apart = gentle slope',
        'Know map symbols: rivers, roads, settlements, elevation',
      ],
    },
  ],
}

// ===========================================================================
// ICT
// ===========================================================================
export const ictContent = {
  code: 'ICT',
  units: [
    {
      id: 'ict-1',
      title: '1. දෘඩාංග (Hardware)',
      icon: '🖥️',
      keyPoints: [
        'CPU (Central Processing Unit): brain of computer — ALU + CU',
        'Input devices: Keyboard, Mouse, Scanner, Microphone, Camera',
        'Output devices: Monitor, Printer, Speaker, Projector',
        'Storage: HDD (magnetic), SSD (flash), RAM (volatile), ROM (non-volatile)',
        'RAM = Random Access Memory (temporary, loses data on power off)',
        'ROM = Read Only Memory (permanent, BIOS stored here)',
        'Ports: USB, HDMI, VGA, Ethernet (RJ-45), Audio jack',
        'Motherboard connects all components',
      ],
      formulas: [
        { label: 'Memory hierarchy (fast to slow)', formula: 'Registers → Cache → RAM → HDD/SSD' },
        { label: 'Storage units', formula: '8 bits = 1 Byte | 1024 B = 1 KB | 1024 KB = 1 MB | 1024 MB = 1 GB' },
      ],
      shortNotes: `Types of Computers:
- Supercomputer: scientific research (fastest)
- Mainframe: banks, census
- Minicomputer: mid-range
- Microcomputer (PC): personal use
- Embedded: smart devices, cars

Computer generations:
1st: Vacuum tubes (1940s) | 2nd: Transistors (1950s)
3rd: Integrated Circuits (1960s) | 4th: Microprocessors (1971-)
5th: AI & Parallel processing (current)`,
      examTips: [
        'ALU: performs arithmetic & logical operations; CU: controls sequence',
        'Primary storage = RAM+ROM (directly accessed by CPU)',
        'Secondary storage = HDD, SSD, CD (not directly accessed)',
      ],
    },
    {
      id: 'ict-2',
      title: '2. මෘදුකාංග (Software)',
      icon: '💾',
      keyPoints: [
        'System software: OS (Windows, Linux, macOS) — manages hardware',
        'Application software: Word, Excel, Chrome — user tasks',
        'Utility software: Antivirus, Disk cleanup, Backup',
        'Programming languages: machine code, assembly, high-level',
        'Operating System functions: file management, memory management, process management',
        'File types: .docx (Word), .xlsx (Excel), .pdf, .jpg, .mp4, .exe',
        'Open source: free, source code available (Linux, LibreOffice)',
        'Proprietary: paid, source code hidden (Microsoft Office)',
      ],
      formulas: [],
      shortNotes: `MS Word key features:
Formatting | Tables | Mail Merge | Headers/Footers | Track Changes

MS Excel key functions:
=SUM(A1:A10) | =AVERAGE() | =MAX() | =MIN() | =COUNT() | =IF(condition, true, false) | =VLOOKUP()

PowerPoint: Slide transitions, animations, Slide master

Database (MS Access):
- Table: stores data in rows and columns
- Query: retrieves data based on criteria
- Form: user-friendly data entry
- Report: formatted output`,
      examTips: [
        'Know keyboard shortcuts: Ctrl+C (copy), Ctrl+V (paste), Ctrl+Z (undo)',
        'File extensions identify file type — learn common ones',
        'In spreadsheet, cell address = Column letter + Row number (A1, B5)',
      ],
    },
    {
      id: 'ict-3',
      title: '3. ජාලකරණය (Networking & Internet)',
      icon: '🌐',
      keyPoints: [
        'LAN: Local Area Network (building/campus)',
        'WAN: Wide Area Network (cities/countries) — Internet is WAN',
        'MAN: Metropolitan Area Network (city)',
        'Topology: Bus, Star, Ring, Mesh',
        'IP Address: unique address for each device (IPv4: 192.168.1.1)',
        'HTTP/HTTPS: web browsing protocol (S=secure)',
        'Email protocol: SMTP (send), POP3/IMAP (receive)',
        'Firewall: blocks unauthorized access',
        'Encryption: scrambles data for security',
      ],
      formulas: [],
      shortNotes: `Internet services:
WWW (World Wide Web) | Email | FTP | VoIP | Streaming
Social media | Cloud computing | E-commerce

Network devices:
Router: connects different networks
Switch: connects devices in LAN
Hub: basic device, broadcasts to all
Modem: converts digital↔analog signal

Cybersecurity threats:
Virus | Worm | Trojan | Phishing | Ransomware | Malware | Spam
Prevention: antivirus, strong passwords, updates, backup`,
      examTips: [
        'Star topology: all devices connect to central switch/hub (most common)',
        'HTTP vs HTTPS: S means SSL/TLS encryption — secure for banking, shopping',
        'Know difference: Internet (global network) vs WWW (web pages accessed via internet)',
      ],
    },
    {
      id: 'ict-4',
      title: '4. ද්විමය ගණිතය (Binary & Number Systems)',
      icon: '🔢',
      keyPoints: [
        'Binary (Base 2): digits 0 and 1 only',
        'Decimal (Base 10): digits 0-9 (normal numbers)',
        'Hexadecimal (Base 16): 0-9 and A-F',
        'Octal (Base 8): digits 0-7',
        'Binary to Decimal: multiply by powers of 2',
        'Decimal to Binary: repeatedly divide by 2',
        'ASCII: code for characters (A=65, a=97, 0=48)',
        'Bit vs Byte: 8 bits = 1 byte',
      ],
      formulas: [
        { label: 'Binary to Decimal', formula: '1010₂ = 1×8 + 0×4 + 1×2 + 0×1 = 10₁₀' },
        { label: 'Decimal to Binary', formula: '10 ÷ 2 = 5 R0 | 5÷2=2 R1 | 2÷2=1 R0 | 1÷2=0 R1 → read remainders bottom-up: 1010' },
        { label: 'Adding binary', formula: '0+0=0 | 0+1=1 | 1+0=1 | 1+1=10 (carry 1)' },
      ],
      shortNotes: `Logic Gates:
AND: output 1 only when BOTH inputs are 1
OR: output 1 when AT LEAST ONE input is 1
NOT: inverts input (0→1, 1→0)
NAND: opposite of AND
NOR: opposite of OR
XOR: output 1 when inputs are DIFFERENT

Number system conversion table:
Dec | Bin  | Hex
0   | 0000 | 0
5   | 0101 | 5
10  | 1010 | A
15  | 1111 | F
16  | 10000| 10`,
      examTips: [
        'Remember ASCII: A=65, a=97 — lowercase is 32 more than uppercase',
        'Hexadecimal used in HTML colors: #FF0000 = red',
        'Logic gates — draw truth table for all input combinations',
      ],
    },
  ],
}

// ===========================================================================
// BUSINESS STUDIES - ව්‍යාපාර හා ගිණුම්කරණය
// ===========================================================================
export const businessContent = {
  code: 'BUSINESS',
  units: [
    {
      id: 'bus-1',
      title: '1. ව්‍යාපාර සංකල්ප (Business Concepts)',
      icon: '🏢',
      keyPoints: [
        'Business: producing/distributing goods and services for profit',
        'Needs vs Wants: Needs = essential (food, water), Wants = desirable',
        'Factors of Production: Land, Labour, Capital, Enterprise',
        'Economic systems: Market, Command, Mixed',
        'Private sector: owned by individuals (profit motive)',
        'Public sector: owned by government (social motive)',
        'Sole trader: single owner, unlimited liability',
        'Partnership: 2-20 partners, Unlimited/limited liability',
        'Limited company: shareholders, limited liability (Pvt Ltd, PLC)',
      ],
      formulas: [
        { label: 'Profit', formula: 'Revenue − Total Cost' },
        { label: 'Revenue', formula: 'Price × Quantity sold' },
        { label: 'Break-even point', formula: 'Fixed Costs / (Price − Variable Cost per unit)' },
        { label: 'Gross Profit', formula: 'Sales Revenue − Cost of Goods Sold' },
        { label: 'Net Profit', formula: 'Gross Profit − Expenses' },
      ],
      shortNotes: `Business objectives:
- Profit maximization
- Market share
- Growth / Survival
- Customer satisfaction
- Social responsibility (CSR)

Stakeholders:
Internal: owners, employees, managers
External: customers, suppliers, government, community

Types of business organizations in Sri Lanka:
Sole trader | Partnership | Private Ltd (Pvt Ltd) | Public Ltd (PLC) | Cooperative | State enterprise`,
      examTips: [
        'Ltd = Limited liability — shareholders only lose investment, not personal assets',
        'Pvt Ltd: shares not sold to public | PLC: shares on stock exchange',
        'Know difference: Sole trader (easy to set up, unlimited liability) vs Ltd (complex, limited liability)',
      ],
    },
    {
      id: 'bus-2',
      title: '2. ගිණුම්කරණය (Accounting Basics)',
      icon: '📊',
      keyPoints: [
        'Assets: what business OWNS (cash, equipment, inventory)',
        'Liabilities: what business OWES (loans, creditors)',
        'Capital/Equity: owner\'s investment = Assets − Liabilities',
        'Accounting equation: Assets = Liabilities + Capital',
        'Debit: left side of T-account; Credit: right side',
        'Double-entry: every transaction has equal debit and credit',
        'Trial Balance: all debits must equal all credits',
        'Income Statement: Revenue − Expenses = Profit/Loss',
        'Balance Sheet: Assets, Liabilities, Capital at a point in time',
      ],
      formulas: [
        { label: 'Accounting equation', formula: 'Assets = Liabilities + Capital' },
        { label: 'Capital', formula: 'Assets − Liabilities' },
        { label: 'Gross Profit', formula: 'Net Sales − Cost of Sales' },
        { label: 'Net Profit', formula: 'Gross Profit − Operating Expenses' },
        { label: 'Current Ratio', formula: 'Current Assets / Current Liabilities' },
      ],
      shortNotes: `Debit/Credit rules:
- Assets: Debit increases, Credit decreases
- Liabilities: Credit increases, Debit decreases
- Capital: Credit increases, Debit decreases
- Revenue: Credit increases
- Expenses: Debit increases

Source documents:
Invoice | Receipt | Cash book | Cheque | Delivery note | Purchase order`,
      examTips: [
        'Balance Sheet must ALWAYS balance: Assets = Liabilities + Capital',
        'Revenue is recorded when earned (not when cash received — accrual basis)',
        'Depreciation: spread cost of asset over its useful life',
      ],
    },
    {
      id: 'bus-3',
      title: '3. ආර්ථික විද්‍යාව (Economics)',
      icon: '💰',
      keyPoints: [
        'Demand: quantity consumers want at each price (inverse relationship)',
        'Supply: quantity producers offer at each price (direct relationship)',
        'Equilibrium: where demand = supply (market price)',
        'Inflation: general rise in price levels',
        'GDP: Gross Domestic Product (total value of output)',
        'Unemployment: people seeking work but not finding it',
        'Money functions: medium of exchange, store of value, unit of account',
        'Banks: collect deposits, give loans, create credit',
        'Sri Lanka Central Bank (CBSL): regulates monetary policy',
      ],
      formulas: [
        { label: 'GDP', formula: 'C + I + G + (X − M)' },
        { label: 'Inflation rate', formula: '[(CPI this year − CPI last year) / CPI last year] × 100' },
        { label: 'Profit margin', formula: '(Net Profit / Revenue) × 100' },
      ],
      shortNotes: `Sri Lanka's main industries:
1. Services (tourism, banking) — largest sector
2. Industry (garments, rubber, tea processing)
3. Agriculture (tea, rubber, coconut, paddy)

Export earnings:
Tea | Garments (apparel) | Tourism | Rubber | Gems
Remittances (workers abroad)

Import items:
Petroleum | Textiles | Machinery | Food (wheat, sugar)`,
      examTips: [
        'When price rises → demand falls (Law of Demand — inverse)',
        'When price rises → supply rises (Law of Supply — direct)',
        'Know Sri Lanka\'s main exports and imports',
      ],
    },
  ],
}

// ===========================================================================
// CIVIC EDUCATION - පුරවැසි
// ===========================================================================
export const civicContent = {
  code: 'CIVIC',
  units: [
    {
      id: 'civ-1',
      title: '1. ශ්‍රී ලංකා ආණ්ඩුක්‍රම ව්‍යවස්ථාව (Constitution)',
      icon: '⚖️',
      keyPoints: [
        'Sri Lanka Constitution: 1978 (current, 19th & 20th amendments)',
        'Democratic Socialist Republic: official name',
        'Unitary state with devolved power to provinces',
        'Parliament: 225 members (196 constituencies + 29 national list)',
        'President: executive head, 5-year term, 2 terms maximum',
        'Prime Minister: leader of parliament majority',
        'Supreme Court: highest court',
        'Human rights guaranteed under Chapter III',
        'Franchise: voting right from age 18',
      ],
      formulas: [],
      shortNotes: `Three branches of government:
1. Legislature (Parliament): makes laws
2. Executive (President): implements laws
3. Judiciary (Courts): interprets laws

Provincial Councils (9 provinces):
Western, Central, Southern, Northern, Eastern, 
Northwestern, North Central, Uva, Sabaragamuwa

Fundamental Rights (Chapter III):
- Equality before law
- Freedom of thought/conscience/religion
- Freedom of speech/expression
- Freedom of movement
- Right to vote`,
      examTips: [
        '19th Amendment (2015): reduced presidential powers, strengthened parliament',
        '20th Amendment (2020): restored some presidential powers',
        'Parliament quorum: 20 members (or speaker + 19)',
      ],
    },
    {
      id: 'civ-2',
      title: '2. ශ්‍රී ලංකා ජාතික සංකේත (National Symbols)',
      icon: '🦁',
      keyPoints: [
        'National Flag: Lion flag — Maroon, Green, Orange, Yellow',
        'Lion with sword = strength; Leaves at corners: Bo, Coconut, Lotus, Jak',
        'Green stripe: Muslim community | Orange stripe: Tamil community | Maroon: Sinhalese',
        'National anthem: "Sri Lanka Matha" (1951)',
        'National day: February 4 (Independence Day)',
        'National flower: Blue Lotus (නිල් මැණිකේ)',
        'National bird: Sri Lanka Junglefowl (ශ්‍රී ලංකා වලි කුකුළා)',
        'National tree: Iron Wood (Na — Mesua ferrea)',
        'National animal: Sri Lanka Elephant',
      ],
      formulas: [],
      shortNotes: `Sri Lanka at a glance:
Capital: Sri Jayawardenepura Kotte (official), Colombo (commercial)
Population: ~22 million
Currency: Sri Lanka Rupee (LKR)
Languages: Sinhala (official), Tamil (official), English (link)
Religion: Buddhism (official, 70%), Hinduism, Islam, Christianity

International organizations:
UN member | Commonwealth | SAARC (South Asian regional) | NAM | WTO`,
      examTips: [
        'Flag colors and their meaning frequently tested',
        'Know all 9 provinces and their capitals',
        'Feb 4, 1948 = Independence from British rule',
      ],
    },
  ],
}

// ===========================================================================
// MASTER CONTENT MAPPING
// ===========================================================================
export const contentByCode = {
  MATHS: mathsContent,
  SCIENCE: scienceContent,
  ENGLISH: englishContent,
  SINHALA: sinhalaContent,
  HISTORY: historyContent,
  BUDDHISM: buddhismContent,
  GEOGRAPHY: geographyContent,
  ICT: ictContent,
  BUSINESS: businessContent,
  CIVIC: civicContent,
}

export const getSubjectContent = (code) => contentByCode[code] || null
export const getSubjectMeta = (code) => subjects.find((s) => s.code === code) || null
