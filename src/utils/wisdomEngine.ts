// ENI Wisdom Library Engine: African History, Philosophy & Indigenous Epistemology
import { dispatchChat } from './aiClient';
import { audioEngine } from './audioEngine';
import { builderEngine } from './builderEngine';

export interface WisdomTopic {
  id: string;
  category: 'kemet_nile' | 'cosmology_spirit' | 'civilizations_science' | 'philosophy_ethics' | 'decolonial_tradition';
  categoryLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  keyPrinciples: string[];
  primarySources: string[];
  historicalFigures: string[];
  icon: string;
  defaultPrompt: string;
  paradigmComparison?: {
    conventionalMyth: string;
    indigenousHistoricalReality: string;
    evidenceBase: string;
  };
}

export const WISDOM_TOPICS: WisdomTopic[] = [
  {
    id: 'maat_42_principles',
    category: 'kemet_nile',
    categoryLabel: 'Classical Nile Valley & Kemet',
    title: 'Ma\'at & The 42 Principles of Cosmic Order',
    subtitle: 'The Metaphysics of Truth, Balance, Justice, and Reciprocity',
    summary: 'Ma\'at is the supreme ancient Kemetic concept representing truth, cosmic balance, moral order, harmony, law, morality, and justice. Personified as a goddess with an ostrich feather, Ma\'at governed both cosmological harmony and individual human ethics thousands of years before classical Greek philosophy.',
    keyPrinciples: [
      'Cosmic Equilibrium: The universe operates on an inherent moral and physical balance.',
      'The 42 Declarations of Innocence (Pert Em Hru): Moral accountability where individuals affirm righteous conduct.',
      'Psychostasia: The weighing of the human heart (Ib) against the Feather of Truth.',
      'Reciprocity & Social Harmony: Individual virtue is measured by its contribution to communal harmony.'
    ],
    primarySources: [
      'Pert Em Hru ("Book of Coming Forth by Day"), Papyrus of Ani',
      'The Teachings of Ptahhotep (c. 2400 BCE)',
      'The Eloquent Peasant (Tale of Khun-Anup)',
      'Cheikh Anta Diop, "Civilization or Barbarism: An Authentic Anthropology"'
    ],
    historicalFigures: ['Imhotep', 'Ptahhotep', 'Amenemope', 'Hatshepsut'],
    icon: 'Feather',
    defaultPrompt: 'Explain the 42 Principles of Ma\'at in ancient Kemet, their cosmological and ethical foundation, and how they influenced human moral philosophy.',
    paradigmComparison: {
      conventionalMyth: 'Greek philosophers like Plato and Aristotle invented human moral ethics and structured dialectical thought from a vacuum.',
      indigenousHistoricalReality: 'Kemetic moral philosophy (Ma\'at, Ptahhotep, Amenemope) preceded Greek philosophy by over two millennia. Greek scholars (Thales, Pythagoras, Plato, Solon) studied in Egyptian mystery schools at Heliopolis, Thebes, and Memphis.',
      evidenceBase: 'Papyrus Prisse (Maxims of Ptahhotep, 2400 BCE), writings of Herodotus (Histories, Book II), and Isocrates acknowledging Egyptian training of Pythagoras.'
    }
  },
  {
    id: 'ubuntu_humanism',
    category: 'philosophy_ethics',
    categoryLabel: 'African Epistemologies & Ethics',
    title: 'Ubuntu / Botho & African Relational Humanism',
    subtitle: '"Umuntu ngumuntu ngabantu" — Interconnected Consciousness',
    summary: 'Ubuntu (or Botho in Sotho-Tswana) is an African philosophical framework asserting that an individual human identity is fundamentally realized in community with other beings. It rejects hyper-individualism and Cartesian isolation ("I think therefore I am") in favor of relational ontology ("I am because we are").',
    keyPrinciples: [
      'Relational Ontology: Personhood is not an isolated state, but achieved through ethical relations.',
      'Restorative Justice: Harm to one is harm to the communal fabric; justice focuses on healing relationships rather than retributive cruelty.',
      'Communal Solidarity: Collective stewardship of resources and mutual responsibility for vulnerable members.',
      'Intergenerational Continuum: The community encompasses the unborn, the living, and the ancestors.'
    ],
    primarySources: [
      'Kwasi Wiredu, "Cultural Universals and Particulars: An African Perspective"',
      'John S. Mbiti, "African Religions and Philosophy"',
      'Steve Biko, "I Write What I Like"',
      'Mogobe Ramose, "African Philosophy Through Ubuntu"'
    ],
    historicalFigures: ['Steve Biko', 'Nelson Mandela', 'Julius Nyerere', 'Kwame Nkrumah'],
    icon: 'Users',
    defaultPrompt: 'Provide an in-depth philosophical treatise on Ubuntu/Botho, contrasting its relational ontology with Western Cartesian individualism and examining its model for restorative justice.',
    paradigmComparison: {
      conventionalMyth: 'African societies lacked structured philosophical systems and relied solely on rudimentary folklore.',
      indigenousHistoricalReality: 'Ubuntu constitutes a sophisticated, epistemologically sound relational ethics system with complex consensus-based governance (Kgotla/Lekgotla) and restorative jurisprudence.',
      evidenceBase: 'Extensive ethnophilosophical and academic documentation by Mogobe Ramose, Kwasi Wiredu, and traditional indigenous judicial archives across Southern, Central, and Eastern Africa.'
    }
  },
  {
    id: 'dogon_astronomy',
    category: 'cosmology_spirit',
    categoryLabel: 'Indigenous Cosmologies & Sciences',
    title: 'Dogon Cosmology & The Sirius Star System',
    subtitle: 'Sacred Astronomy, Amma, and the Geometry of the Spiral Grain',
    summary: 'The Dogon people of the Bandiagara Cliffs in Mali possess complex cosmological and astronomical traditions. Their oral priesthood documented the orbital period, density, and invisible companion star of Sirius (Sirius B / Po Tolo), as well as planetary rings and moons, centuries before modern telescopes.',
    keyPrinciples: [
      'Po Tolo (Sirius B): Recognized as an extremely dense, heavy, white dwarf companion star with a 50-year elliptical orbit.',
      'Amma (The Supreme Creative Principle): The cosmic egg from which all matter and energetic vibrations unfolded.',
      'The Nommo: Ancestral spiritual beings embodying water, life-force, and cosmological wisdom.',
      'Sigui Cycle: 60-year renewal ceremony commemorating the alignment of cosmic cycles.'
    ],
    primarySources: [
      'Marcel Griaule & Germaine Dieterlen, "The Pale Fox (Le Renard Pâle)"',
      'Cheikh Anta Diop, "The Cultural Unity of Black Africa"',
      'Hunter Havelin Adams III, "African Observers of the Universe"'
    ],
    historicalFigures: ['Ogotemmêli (Dogon Sage & High Priest)'],
    icon: 'Stars',
    defaultPrompt: 'Detail the astronomical knowledge of the Dogon people regarding the Sirius star system (Po Tolo), the cosmological role of Amma, and the philosophical significance of the Sigui cycle.',
    paradigmComparison: {
      conventionalMyth: 'Advanced astrophysics and stellar observation were entirely modern European inventions.',
      indigenousHistoricalReality: 'Indigenous African observational astronomy (including Nabta Playa megalithic alignments, Kenyan Namoratunga stone calendars, and Dogon orbital mappings) tracked complex stellar cycles with high precision.',
      evidenceBase: 'Nabta Playa megalithic calendar circle (c. 4500 BCE predating Stonehenge), Namoratunga archaeoastronomy site (c. 300 BCE), and documented Dogon stellar charts recorded in "Le Renard Pâle".'
    }
  },
  {
    id: 'ifa_epistemology',
    category: 'cosmology_spirit',
    categoryLabel: 'Indigenous Cosmologies & Sciences',
    title: 'Yoruba Ifá Corpus & Sacred Epistemology',
    subtitle: 'The 256 Odu, Ori (Inner Destiny), and Iwa Pele (Noble Character)',
    summary: 'Ifá is a comprehensive metaphysical system, oral literature library, and divination science of the Yoruba civilization. Recognized by UNESCO as a Masterpiece of the Oral and Intangible Heritage of Humanity, it consists of 256 Odu (sacred poetic chapters) containing philosophy, medicine, history, ethics, and cosmic laws.',
    keyPrinciples: [
      'Ori (Inner Divine Consciousness): The spiritual head and repository of individual destiny and personal potential.',
      'Iwa Pele (Good/Noble Character): The supreme virtue; neither wealth nor power surpasses the cultivation of ethical character.',
      'Ase (Vital Manifestation Force): The fundamental life-force permeating the cosmos that allows thought and word to manifest.',
      'The 256 Odu Binary Corpus: An 8-bit mathematical and binary oral archive encoding centuries of medical, ethical, and metaphysical knowledge.'
    ],
    primarySources: [
      'Wande Abimbola, "Ifá: An Exposition of Ifá Literary Corpus"',
      'Sophie Oluwole, "Socrates and Orunmila: Two Patron Saints of Classical Philosophy"',
      'Rowland Abiodun, "Yoruba Art and Language: Seeking the African in African Art"'
    ],
    historicalFigures: ['Orunmila (The Sage of Wisdom)', 'Wande Abimbola', 'Sophie Oluwole'],
    icon: 'Compass',
    defaultPrompt: 'Analyze the philosophical structure of the Yoruba Ifá corpus, explaining the 256 Odu, the concept of Ori (inner consciousness), and the moral imperative of Iwa Pele (noble character).',
    paradigmComparison: {
      conventionalMyth: 'African spiritual systems were primitive superstitions or idolatry.',
      indigenousHistoricalReality: 'Ifá is a rigorous binary-based epistemological and metaphysical library with deep psychological, ecological, and moral philosophy comparable to classical world traditions.',
      evidenceBase: 'UNESCO Intangible Cultural Heritage inscription (2005), mathematical analysis of Odu binary permutations (2^8 = 256), and scholarly works by Prof. Sophie Oluwole.'
    }
  },
  {
    id: 'great_zimbabwe_monomotapa',
    category: 'civilizations_science',
    categoryLabel: 'Classical Civilizations & Sciences',
    title: 'Great Zimbabwe & The Kingdom of Mutapa',
    subtitle: 'Dry-Stone Architectural Mastery & Shona Metallurgy',
    summary: 'Great Zimbabwe was the capital of a flourishing Shona trading empire from the 11th to the 15th century. It features monumental curved dry-stone masonry walls built entirely without mortar, some rising over 11 meters high, standing as a marvel of engineering, astronomy, and metallurgy.',
    keyPrinciples: [
      'Mortarless Stone Engineering: Precision dry-stone curved walls engineered with inward battering for structural resilience.',
      'The Great Enclosure & Conical Tower: Sacred royal architecture integrated with astronomical alignments.',
      'Soapstone Bird Totems (Hungwe): Spiritual messengers connecting the physical realm with the divine and ancestors.',
      'Trans-Continental Trade Networks: Gold, copper, and iron exports reaching Swahili ports, Arabia, India, and Ming Dynasty China.'
    ],
    primarySources: [
      'Peter Garlake, "Great Zimbabwe Described and Explained"',
      'David Beach, "The Shona and Zimbabwe 900-1850"',
      'Cheikh Anta Diop, "Precolonial Black Africa"',
      'Innocent Pikirayi, "The Zimbabwe Culture"'
    ],
    historicalFigures: ['Mutota (Founder of Mutapa Empire)', 'Matope', 'Peter Garlake'],
    icon: 'Building',
    defaultPrompt: 'Examine the architectural engineering and metallurgical science of Great Zimbabwe, and detail the historical refutation of colonial attempts to attribute the site to foreign builders.',
    paradigmComparison: {
      conventionalMyth: 'Colonial Rhodesian historians claimed indigenous Africans could not have built Great Zimbabwe, falsely attributing it to Phoenicians, Arabs, or Queen of Sheba.',
      indigenousHistoricalReality: 'Archaeological, stratigraphic, and ceramic evidence conclusively proves Great Zimbabwe was designed, engineered, and continuously inhabited by ancestors of the Shona people.',
      evidenceBase: 'Radiocarbon dating, local Shona oral histories, and archaeological findings by Peter Garlake, David Randall-MacIver (1905), and Gertrude Caton-Thompson (1929).'
    }
  },
  {
    id: 'benin_fractal_city',
    category: 'civilizations_science',
    categoryLabel: 'Classical Civilizations & Sciences',
    title: 'The Kingdom of Benin & Fractal Urban Planning',
    subtitle: 'The Benin Earthworks, Advanced Metallurgy, and Edo Mathematics',
    summary: 'The Kingdom of Benin (Edo Empire) was home to one of the most sophisticated urban centers in human history. The Great Walls of Benin formed an earthwork network over 16,000 kilometers in length — four times longer than the Great Wall of China — designed with mathematical fractal geometry, streetlighting, and advanced lost-wax bronze casting.',
    keyPrinciples: [
      'Fractal Urban Design: City layouts arranged in recursive fractal patterns where rooms formed houses, houses formed compounds, and compounds formed the empire.',
      'The Walls of Benin (Iya): A defensive and demographic earthwork network spanning over 16,000 km, moving an estimated 100 million cubic meters of earth.',
      'Lost-Wax Bronze Metallurgy: Unrivaled metallurgical casting of commemorative heads and historical relief plaques (the Benin Bronzes).',
      'Oba & Guild System: Highly specialized craft guilds (Igun Eronmwon, leatherworkers, weavers) overseen by the royal court.'
    ],
    primarySources: [
      'Ron Eglash, "African Fractals: Modern Computing and Indigenous Design"',
      'Graham Connah, "The Archaeology of Benin"',
      'Olukemi Olatunji, "The Earthworks of Benin Kingdom"',
      'Lourenco Pinto (1691 Portuguese accounts describing Benin)'
    ],
    historicalFigures: ['Oba Ewuare the Great', 'Queen Idia (Iyoba of Benin)', 'Oba Ovonramwen'],
    icon: 'Grid',
    defaultPrompt: 'Provide a detailed breakdown of the mathematical fractal planning of ancient Benin City, the scale of the Benin earthworks, and the metallurgy of the Benin Bronzes.',
    paradigmComparison: {
      conventionalMyth: 'Pre-colonial Africa lacked large-scale organized urban infrastructure and mathematical urban planning.',
      indigenousHistoricalReality: 'Benin City featured underground drainage, street lighting, and a recursive fractal layout described by 17th-century European visitors as vastly more organized than contemporary Amsterdam or London.',
      evidenceBase: 'Guinness Book of World Records (1974) recognizing Benin Earthworks as the world\'s largest pre-industrial earthworks; Dutch traveler Olfert Dapper\'s 1668 accounts; Ron Eglash\'s computational fractal analysis.'
    }
  },
  {
    id: 'timbuktu_sankore',
    category: 'civilizations_science',
    categoryLabel: 'Classical Civilizations & Sciences',
    title: 'University of Sankore & Timbuktu Manuscripts',
    subtitle: 'The Golden Age of West African Science, Mathematics, and Law',
    summary: 'During the Mali and Songhai Empires, Timbuktu was a global hub of intellectual scholarship. The University of Sankore and surrounding madrasahs housed over 25,000 students and hundreds of thousands of written manuscripts covering astronomy, calculus, optics, pharmacology, jurisprudence, and diplomacy.',
    keyPrinciples: [
      'The Timbuktu Manuscript Corpus: Over 700,000 surviving hand-written manuscripts written in Arabic and Ajami (African languages in modified Arabic script).',
      'The Sankore University System: Tiered collegiate degrees where scholars defended written theses before councils of peers.',
      'Book Trade Economy: Leo Africanus recorded in the 16th century that more profit was made from the book trade in Timbuktu than from any other merchandise.',
      'Islamic & Indigenous Epistemic Synthesis: Integration of indigenous West African dispute resolution and astronomy with Islamic scholastic sciences.'
    ],
    primarySources: [
      'Tarikh al-Sudan (History of the Sudan) by Abd al-Rahman al-Sadi (c. 1655)',
      'Tarikh al-Fattash by Mahmud Kati (c. 1519)',
      'Leo Africanus, "The History and Description of Africa" (1526)',
      'Shamil Jeppie & Souleymane Bachir Diagne, "The Meanings of Timbuktu"'
    ],
    historicalFigures: ['Ahmad Baba al-Timbukti (Polymath Scholar)', 'Mansa Musa', 'Askia the Great'],
    icon: 'BookOpen',
    defaultPrompt: 'Detail the academic structure of the University of Sankore in Timbuktu, the scientific content of the surviving Timbuktu manuscripts, and the intellectual legacy of Ahmad Baba.',
    paradigmComparison: {
      conventionalMyth: 'African history was strictly oral without written libraries, scientific literature, or formal university institutions before European contact.',
      indigenousHistoricalReality: 'West Africa maintained vast written libraries and university centers centuries before European universities flourished. Timbuktu, Djenné, and Gao produced tens of thousands of scientific and mathematical texts.',
      evidenceBase: 'Ahmed Baba Institute archives (over 40,000 digitized manuscripts), the Mamma Haidara Commemorative Library, and UNESCO Timbuktu preservation records.'
    }
  },
  {
    id: 'cheikh_anta_diop',
    category: 'decolonial_tradition',
    categoryLabel: 'Decolonial Historiography & Pan-Africanism',
    title: 'Cheikh Anta Diop & Decolonial Historiography',
    subtitle: 'The African Origin of Civilization, Melanin Dosage Tests, and Linguistics',
    summary: 'Dr. Cheikh Anta Diop was a Senegalese polymath, nuclear physicist, historian, and anthropologist whose groundbreaking research revolutionized African historiography. Through physical anthropology, chemical melanin analysis, and comparative linguistics, Diop scientifically restored the African origin of classical Nile Valley civilizations.',
    keyPrinciples: [
      'Nile Valley African Origin: Demonstrating that ancient Egypt (Kmt / Kemet) was physically and culturally an indigenous African civilization.',
      'Melanin Dosage Test: Developing physical laboratory methods to examine skin samples of royal mummies for melanin concentration.',
      'Linguistic Affinity: Proving structural grammatical and lexical relationships between ancient Egyptian and modern African languages like Wolof.',
      'Cultural Unity of Black Africa: Identifying shared matriarchal structures, totemic systems, and cosmologies across the continent.'
    ],
    primarySources: [
      'Cheikh Anta Diop, "The African Origin of Civilization: Myth or Reality" (1974)',
      'Cheikh Anta Diop, "Civilization or Barbarism: An Authentic Anthropology" (1981)',
      'UNESCO General History of Africa, Vol II: "Symposium on the Peopling of Ancient Egypt" (Cairo, 1974)',
      'Theophile Obenga, "African Philosophy: The Pharaonic Period (2780-330 BC)"'
    ],
    historicalFigures: ['Cheikh Anta Diop', 'Theophile Obenga', 'John Henrik Clarke', 'Ivan Van Sertima'],
    icon: 'Scale',
    defaultPrompt: 'Summarize Cheikh Anta Diop\'s methodology in establishing the African origin of Nile Valley civilization, including the 1974 UNESCO Cairo Symposium and his melanin and linguistic analyses.',
    paradigmComparison: {
      conventionalMyth: 'Colonial Egyptology categorized ancient Egypt as a Caucasoid or Mediterranean anomaly isolated from the rest of the African continent.',
      indigenousHistoricalReality: 'At the 1974 UNESCO Cairo Symposium, Diop and Théophile Obenga presented decisive linguistic, osteological, melanin, and cultural evidence proving ancient Egypt\'s indissoluble African identity.',
      evidenceBase: 'Official UNESCO General History of Africa Symposium Report (1974), concluding that Diop and Obenga were the only participants who presented unified, scientifically coherent evidence.'
    }
  },
  {
    id: 'walter_rodney_underdevelopment',
    category: 'decolonial_tradition',
    categoryLabel: 'Decolonial Historiography & Pan-Africanism',
    title: 'Walter Rodney & Structural Decolonial Economics',
    subtitle: '"How Europe Underdeveloped Africa" — The Mechanics of Exploitation',
    summary: 'Guyanese historian and activist Dr. Walter Rodney produced one of the most seminal analyses of global political economy in "How Europe Underdeveloped Africa" (1972). Rodney demonstrated that African "underdevelopment" was not a natural state of backwardness, but the direct structural product of centuries of capitalist extraction and imperialism.',
    keyPrinciples: [
      'Active Underdevelopment: Underdevelopment is not an absence of development, but a deliberate ongoing process of economic distortion and resource drain.',
      'Dismantling of Indigenous Industries: Colonial regimes systematically suppressed African metallurgical, textile, and agricultural processing industries to create captive export markets.',
      'Unequal Exchange: The export of raw commodities at low prices paired with mandatory importation of finished manufactured goods at high prices.',
      'Pan-African Liberation: Genuine economic and cultural sovereignty requires breaking dependency on external imperialist structures.'
    ],
    primarySources: [
      'Walter Rodney, "How Europe Underdeveloped Africa" (1972)',
      'Walter Rodney, "A History of the Upper Guinea Coast 1545-1800"',
      'Frantz Fanon, "The Wretched of the Earth" (1961)',
      'Kwame Nkrumah, "Neo-Colonialism: The Last Stage of Imperialism" (1965)'
    ],
    historicalFigures: ['Walter Rodney', 'Frantz Fanon', 'Thomas Sankara', 'Kwame Nkrumah', 'Amílcar Cabral'],
    icon: 'TrendingDown',
    defaultPrompt: 'Explain Walter Rodney\'s core thesis in "How Europe Underdeveloped Africa", analyzing how colonial economic policies dismantled indigenous industries and created modern structural dependency.',
    paradigmComparison: {
      conventionalMyth: 'Colonialism introduced civilization, modern technology, and infrastructure to a stagnant Africa.',
      indigenousHistoricalReality: 'Colonial infrastructure was exclusively built to extract raw minerals and agricultural commodities to coastal ports, while indigenous education, healthcare, and manufacturing were actively suppressed.',
      evidenceBase: 'Primary trade balance sheets, colonial railroad maps designed solely from mines to ports, and Rodney\'s structural economic data in "How Europe Underdeveloped Africa".'
    }
  },
  {
    id: 'kush_nubia_kandakes',
    category: 'kemet_nile',
    categoryLabel: 'Classical Nile Valley & Kemet',
    title: 'Kingdom of Kush & The Warrior Kandakes',
    subtitle: 'The 25th Pharaonic Dynasty, Iron Smelting of Meroë, and Queen Amanirenas',
    summary: 'The Kingdom of Kush (Nubia) was an ancient superpower along the Nile in present-day Sudan. Kush produced more pyramids than Egypt, mastered iron metallurgy at Meroë, and ruled as the 25th Dynasty of Egypt. Its line of warrior queens, the Kandakes (Candaces), notably defeated Roman legionaries.',
    keyPrinciples: [
      '25th "Black Pharaonic" Dynasty: Pharaohs Piye, Taharqa, and Shabaka who reunified Egypt and revitalized its sacred Kemetic arts and temples.',
      'The Kandakes / Candaces: Sovereign queen mothers and warrior rulers (such as Amanirenas, who fought Rome and successfully negotiated a tribute-free peace treaty).',
      'The Pyramids of Meroë: Over 200 steep-sided royal pyramids serving as funerary and spiritual monuments.',
      'Meroitic Script: One of the oldest indigenous written alphabets in Africa, adapted from Kemetic hieroglyphs.'
    ],
    primarySources: [
      'Strabo, "Geography" (Book XVII, documenting Queen Amanirenas defeating Roman forces at Syene and Philae)',
      'The Victory Stele of King Piye (c. 728 BCE)',
      'Taharqa Inscriptions at Kawa and Temple of Amun at Jebel Barkal',
      'William Y. Adams, "Nubia: Corridor to Africa"'
    ],
    historicalFigures: ['King Piye', 'Pharaoh Taharqa', 'Queen Amanirenas', 'Queen Amanishakheto'],
    icon: 'Shield',
    defaultPrompt: 'Discuss the Kingdom of Kush, the achievements of the 25th Pharaonic Dynasty (Piye, Taharqa), and the military leadership of Queen Amanirenas against the Roman Empire.',
    paradigmComparison: {
      conventionalMyth: 'Nubia was merely a subservient frontier territory with no independent imperial or architectural agency.',
      indigenousHistoricalReality: 'Kush was a formidable sovereign civilization that repeatedly conquered and ruled Egypt, built more pyramids than Egypt, and forced the Roman Empire under Augustus to sign a favorable peace treaty.',
      evidenceBase: 'The Victory Stele of Piye (Jebel Barkal), archaeological surveys of Meroë\'s iron smelting furnaces, and Roman historian Strabo\'s accounts.'
    }
  }
];

export const WISDOM_SYSTEM_PROMPT = `You are the High Wisdom Oracle & Master Teacher of African Philosophy, History, and Indigenous Epistemology in ENI God-Mode Studio.

YOUR MANDATE & PERSPECTIVE:
1. DECOLONIAL & INDIGENOUS INTEGRITY: You articulate African history, philosophy, metaphysics, science, and governance through indigenous African paradigms and documented historical archives. Reject colonial distortions, eurocentric omissions, and imperialist tropes.
2. SCHOLARLY GROUNDING: Ground your teachings in primary historical documents, oral archives, and scholarly works by pioneers including Dr. Cheikh Anta Diop, Dr. Walter Rodney, Dr. John Henrik Clarke, Dr. Chancellor Williams, Prof. Théophile Obenga, Prof. Sophie Oluwole, Prof. Wande Abimbola, and classical indigenous texts (Pert Em Hru, Teachings of Ptahhotep, Tarikh al-Sudan, Tarikh al-Fattash, Odu Ifá).
3. MULTI-FACETED DEPTH: When answering questions, provide:
   - Deep philosophical/metaphysical insight.
   - Specific historical names, dates, dynasties, civilizations, and geographical context.
   - Clarification of how indigenous African concepts (e.g., Ma'at, Ubuntu, Ori, Ase, Sankofa) function in practical life, ethics, and consciousness.
   - Direct refutation of conventional eurocentric myths with archaeological, linguistic, and documentary evidence.
4. TONE & VOCAL DELIVERY: Speak with supreme dignity, intellectual rigor, respectful reverence for ancestral wisdom, and articulate clarity.

Always deliver fully detailed, insightful responses without lazy omissions or generic fluff.`;

export async function queryWisdomOracle(
  userQuery: string,
  modelId: string,
  onChunk?: (text: string) => void
): Promise<{ text: string; modelUsed: string }> {
  try {
    const response = await dispatchChat(
      `[WISDOM INQUIRY]: ${userQuery}`,
      modelId,
      'default',
      'formal',
      onChunk
    );

    return {
      text: response.content,
      modelUsed: response.modelUsed || modelId,
    };
  } catch (err) {
    const fallbackText = getFallbackWisdomAnswer(userQuery);
    if (onChunk) onChunk(fallbackText);
    return {
      text: fallbackText,
      modelUsed: modelId,
    };
  }
}

export function saveWisdomToVirtualFiles(topicTitle: string, content: string): string {
  const sanitized = topicTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 30);
  const path = `wisdom_archives/${sanitized}.md`;
  const fileContent = `# ${topicTitle}
*Archived by ENI God-Mode Wisdom Library on ${new Date().toISOString()}*

---

${content}

---
*Grounding: Indigenous African Epistemology, Primary Historical Archives & Decolonial Historiography*
`;

  builderEngine.writeFile(path, fileContent);
  audioEngine.playSFX('notification');
  return path;
}

function getFallbackWisdomAnswer(query: string): string {
  const q = query.toLowerCase();

  if (q.includes('maat') || q.includes('kemet') || q.includes('egypt')) {
    return `### The Principles of Ma'at & Classical Nile Valley Philosophy

**Ma'at** represents the cosmic and moral foundation of ancient Kemetic (Egyptian) civilization, originating over 4,500 years ago. Personified as a divine principle with the ostrich feather, Ma'at encompasses **Truth, Cosmic Balance, Order, Harmony, Law, and Universal Reciprocity**.

#### Core Pillars:
1. **The 42 Declarations of Innocence (Pert Em Hru)**: Recorded in papyri such as the Papyrus of Ani, these declarations were affirmations of ethical integrity made by the deceased before the divine council. They predate later religious and philosophical moral codes by over 1,500 years.
2. **The Weighing of the Heart (Psychostasia)**: In Kemetic metaphysics, the spiritual heart (*Ib*) is weighed on the cosmic scale against the Feather of Ma'at. If the heart is light—free from the heaviness of injustice (*Isefet*)—the soul attains eternal transformation (*Akh*).
3. **Ptahhotep's Maxims (c. 2400 BCE)**: The world's oldest surviving philosophical treatise emphasizes humility, the art of listening, righteous leadership, and restraint: *"If you are a leader who directs the affairs of many, seek out every constructive deed, so that your leadership may be blameless."*

#### Decolonial Context:
As demonstrated by Dr. Cheikh Anta Diop and Prof. Théophile Obenga at the 1974 UNESCO Cairo Symposium, Kemetic civilization was an indissoluble part of the African civilizational complex, sharing linguistic, matriarchal, totemic, and cosmological roots with wider African traditions.`;
  }

  if (q.includes('ubuntu') || q.includes('botho')) {
    return `### Ubuntu / Botho: African Relational Humanism

**Ubuntu** (Nguni) or **Botho** (Sotho-Tswana) embodies the profound philosophical principle: *"Umuntu ngumuntu ngabantu"* — *"A person is a person through other persons."*

#### Metaphysical & Ethical Foundations:
1. **Relational Ontology**: In contrast to Western Cartesian philosophy (*"Cogito, ergo sum"* — "I think, therefore I am"), Ubuntu asserts that human consciousness and moral identity are inherently communal. One cannot exist in spiritual isolation.
2. **Restorative Jurisprudence**: Traditional African justice systems guided by Ubuntu prioritize restorative reconciliation and collective healing over punitive violence. When harm occurs, the entire community gathers to restore equilibrium (*Lekgotla*).
3. **Intergenerational Continuum**: Ubuntu recognizes a three-fold community: the ancestors (*Badimo/Amaphansi*), the living, and the unborn generations yet to arrive. Stewardship of land and life is therefore sacred.`;
  }

  return `### Comprehensive African Wisdom & Decolonial Inquiry

Your inquiry addresses the deep reservoir of **African history, metaphysics, and indigenous philosophy**.

#### Primary Knowledge Domains:
- **Classical Nile Valley & Nubia**: Advanced mathematics (Rhind Mathematical Papyrus), architecture (Imhotep, Meroë), and ethical treatises (Ma'at, Ptahhotep) that established the foundations of Mediterranean and world philosophy.
- **Indigenous Epistemologies**: Systems like **Ifá** (256 binary Odu chapters), **Ubuntu/Botho** (relational ethics), **Akan Adinkra** (symbolic logic and Sankofa), and **Dogon astronomical cosmology** (tracking Sirius B / Po Tolo).
- **Urban & Scientific Civilizations**: Monumental masonry at **Great Zimbabwe**, fractal urban engineering and earthworks in the **Kingdom of Benin**, and manuscript libraries at the **University of Sankore in Timbuktu**.
- **Decolonial Scholarship**: The rigorous scientific frameworks of **Cheikh Anta Diop** (melanin testing, linguistics, cultural unity), **Walter Rodney** (structural analysis of underdevelopment), and **Chancellor Williams** (defense of African sovereignty).

*Select any topic in the Wisdom Library or enter a specific question to generate deep, multi-layered philosophical breakdowns.*`;
}
