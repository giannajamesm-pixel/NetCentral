import { Concentration, RiasecScores } from "@/lib/types";

// Concentrations come from the NCCU 2026–2027 Undergraduate Catalog, keyed by
// the major ids in majors.ts. Some app majors bundle two NCCU degrees
// (Language and Literature = English + Spanish; Kinesiology and Recreation
// Administration), so their concentrations carry a `program`.
//
// `riasec`, `valueTags` and `interestTags` use the same scale as majors.ts and
// let the quiz pick the best-fit concentration. `careerIds` point into
// careers.ts (best fit first); leave it out to show all of the major's careers.

const r = (R: number, I: number, A: number, S: number, E: number, C: number): RiasecScores => ({ R, I, A, S, E, C });

const CYBER_CAREERS = [
  "cybersecurity-analyst", "defensive-cybersecurity-specialist", "cyber-defense-incident-responder", "vulnerability-assessment-analyst",
  "threat-analyst", "security-architect", "systems-security-engineer", "systems-security-analyst", "digital-forensics-analyst",
  "cyber-crime-investigator", "security-control-assessor", "insider-threat-analyst", "cyber-operator", "cyber-ops-planner",
  "cyber-all-source-analyst", "cyber-infrastructure-specialist", "ot-cybersecurity-engineer", "privacy-officer",
  "secure-software-assessor", "information-systems-security-manager", "cybersecurity-program-manager", "cyber-executive",
  "cybersecurity-policy-planner", "cybersecurity-instructor", "cyber-training-developer", "digital-evidence-analyst",
  "penetration-tester",
];

export const concentrationsByMajor: Record<string, Concentration[]> = {
  // ── College of Arts, Social Sciences & Humanities ──
  "art-and-design": [
    {
      id: "animation-interactive-media", name: "Animation and Interactive Media",
      description: "2D/3D animation, motion graphics, and interactive and game media.",
      riasec: r(1, 1, 3, 0, 0, 1), valueTags: ["creativity", "income"], interestTags: ["design", "technology"],
      careerIds: ["animator", "ux-designer", "web-developer", "visual-communications-specialist", "digital-content-strategist", "motion-graphics-designer", "concept-artist"],
    },
    {
      id: "art-studies", name: "Art Studies",
      description: "Art history, criticism, and the study of art in museums and communities.",
      riasec: r(0, 2, 3, 1, 0, 1), valueTags: ["creativity", "helping"], interestTags: ["design", "research", "writing"],
      careerIds: ["museum-curator", "museum-technician", "art-teacher", "art-therapist", "archivist", "writer-editor", "art-conservator"],
    },
    {
      id: "graphic-design-innovation", name: "Graphic Design and Innovation",
      description: "Branding, typography, and visual design for print and digital media.",
      riasec: r(1, 0, 3, 0, 1, 1), valueTags: ["creativity", "income"], interestTags: ["design", "technology", "communication"],
      careerIds: ["graphic-designer", "art-director", "visual-communications-specialist", "ux-designer", "social-media-specialist", "packaging-designer"],
    },
    {
      id: "pre-architecture", name: "Pre-Architecture",
      description: "Drawing, design, and building fundamentals for students headed to an architecture graduate program.",
      riasec: r(2, 2, 3, 0, 0, 1), valueTags: ["prestige", "income"], interestTags: ["design", "building", "numbers"],
      careerIds: ["interior-designer", "construction-manager", "urban-planner", "civil-engineer", "graphic-designer"],
    },
    {
      id: "studio-art", name: "Studio Art",
      description: "Painting, drawing, sculpture, ceramics, and photography in the studio.",
      riasec: r(1, 0, 3, 1, 0, 0), valueTags: ["creativity", "flexibility"], interestTags: ["design", "building"],
      careerIds: ["art-teacher", "art-director", "medical-illustrator", "art-therapist", "animator", "textile-designer"],
    },
  ],

  "language-and-literature": [
    {
      id: "english-education", program: "English", name: "English Education",
      description: "English with teacher licensure for middle and high school classrooms.",
      riasec: r(0, 1, 2, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["writing", "people", "communication"],
      careerIds: ["english-teacher", "curriculum-specialist", "school-librarian", "adult-education-teacher", "private-tutor"],
    },
    {
      id: "literature", program: "English", name: "Literature",
      description: "Close reading of literature across periods, cultures, and the African diaspora.",
      riasec: r(0, 2, 3, 1, 0, 0), valueTags: ["creativity", "flexibility"], interestTags: ["writing", "research"],
      careerIds: ["writer-editor", "school-librarian", "archivist", "grant-writer", "english-teacher", "literary-agent", "editorial-assistant"],
    },
    {
      id: "writing", program: "English", name: "Writing",
      description: "Creative, professional, and technical writing.",
      riasec: r(0, 1, 3, 0, 1, 1), valueTags: ["creativity", "flexibility"], interestTags: ["writing", "communication"],
      careerIds: ["writer-editor", "technical-writer", "grant-writer", "journalist", "digital-content-strategist", "science-writer", "public-relations-specialist", "medical-writer", "editorial-assistant", "literary-agent", "proposal-writer"],
    },
    {
      id: "spanish", program: "Spanish", name: "Spanish (without licensure)",
      description: "Spanish language, literature, and cultures for careers that use a second language.",
      riasec: r(0, 1, 2, 2, 1, 0), valueTags: ["flexibility", "helping"], interestTags: ["languages", "communication", "people"],
      careerIds: ["translator", "adult-education-teacher", "community-outreach-coordinator", "customs-border-protection-officer", "travel-agent", "social-human-service-assistant", "localization-specialist", "spanish-professor", "language-analyst"],
    },
    {
      id: "spanish-secondary-education", program: "Spanish", name: "Spanish Secondary Education (with licensure)",
      description: "Spanish with teacher licensure for middle and high school.",
      riasec: r(0, 1, 1, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["languages", "people", "communication"],
      careerIds: ["spanish-teacher", "adult-education-teacher", "translator", "curriculum-specialist", "private-tutor", "dual-language-immersion-teacher"],
    },
  ],

  history: [
    {
      id: "general", name: "History (general)",
      description: "U.S., African American, and world history with research and writing.",
      riasec: r(0, 3, 1, 1, 0, 1), valueTags: ["prestige", "stability"], interestTags: ["research", "writing"],
      careerIds: ["historian", "archivist", "museum-curator", "museum-technician", "school-librarian", "policy-analyst", "legislative-aide", "attorney", "genealogist", "oral-historian", "museum-registrar", "records-manager", "cultural-resource-manager", "title-examiner", "historic-site-manager", "prospect-research-analyst"],
    },
    {
      id: "comprehensive-social-studies", name: "Comprehensive Social Studies",
      description: "History, government, geography, and economics with licensure to teach social studies.",
      riasec: r(0, 1, 0, 3, 1, 1), valueTags: ["helping", "stability"], interestTags: ["people", "communication", "research"],
      careerIds: ["social-studies-teacher", "middle-school-teacher", "curriculum-specialist", "school-librarian", "museum-curator"],
    },
    {
      id: "hip-hop", name: "Hip Hop",
      description: "Hip hop as history, culture, music, and media — NCCU's distinctive concentration.",
      riasec: r(0, 1, 3, 1, 1, 0), valueTags: ["creativity", "flexibility"], interestTags: ["communication", "writing", "research"],
      careerIds: ["historian", "journalist", "music-producer", "digital-content-strategist", "writer-editor", "museum-curator", "community-outreach-coordinator", "oral-historian"],
    },
  ],

  "interdisciplinary-studies": [
    {
      id: "communication-arts", name: "Communication Arts",
      description: "Speech, media, writing, and visual communication combined.",
      riasec: r(0, 0, 2, 1, 2, 0), valueTags: ["creativity", "income"], interestTags: ["communication", "writing", "design"],
      careerIds: ["public-relations-specialist", "broadcast-producer", "social-media-specialist", "digital-content-strategist", "writer-editor", "marketing-manager", "graphic-designer", "technical-writer"],
    },
    {
      id: "humanities", name: "Humanities",
      description: "Literature, philosophy, history, and the arts studied together.",
      riasec: r(0, 2, 2, 1, 0, 0), valueTags: ["creativity", "helping"], interestTags: ["writing", "research"],
      careerIds: ["writer-editor", "archivist", "museum-curator", "grant-writer", "technical-writer", "instructional-designer", "curriculum-specialist", "student-affairs-professional", "academic-advisor", "education-abroad-advisor"],
    },
    {
      id: "race-gender-class", name: "Race, Gender & Class",
      description: "How race, gender, and class shape society, policy, and opportunity.",
      riasec: r(0, 2, 0, 3, 1, 0), valueTags: ["helping"], interestTags: ["people", "research", "leadership"],
      careerIds: ["advocacy-specialist", "policy-analyst", "social-community-service-manager", "community-outreach-coordinator", "legislative-aide", "attorney", "survey-researcher", "social-human-service-assistant", "mental-health-counselor", "foundation-program-officer"],
    },
    {
      id: "student-generated", name: "Student-Generated",
      description: "Design your own concentration with an advisor from two or more fields.",
      riasec: r(0, 1, 1, 1, 1, 1), valueTags: ["flexibility"], interestTags: [],
    },
  ],

  "mass-communication": [
    {
      id: "broadcast-media", name: "Broadcast Media",
      description: "TV and radio production, on-air work, and live studio broadcasting.",
      riasec: r(1, 0, 2, 0, 2, 0), valueTags: ["creativity", "prestige"], interestTags: ["communication", "technology"],
      careerIds: ["broadcast-producer", "journalist", "digital-content-strategist", "sports-information-director", "news-anchor", "sports-broadcaster", "master-control-operator", "assignment-editor", "broadcast-technical-director", "radio-tv-program-director", "news-director"],
    },
    {
      id: "digital-filmmaking", name: "Digital Filmmaking",
      description: "Writing, shooting, and editing film and video.",
      riasec: r(1, 0, 3, 0, 1, 0), valueTags: ["creativity", "flexibility"], interestTags: ["design", "technology", "communication"],
      careerIds: ["broadcast-producer", "animator", "digital-content-strategist", "social-media-specialist", "visual-communications-specialist", "production-assistant", "documentary-filmmaker"],
    },
    {
      id: "journalism", name: "Journalism",
      description: "Reporting, writing, and editing news across print, digital, and broadcast.",
      riasec: r(0, 2, 2, 1, 1, 0), valueTags: ["helping", "prestige"], interestTags: ["writing", "communication", "research"],
      careerIds: ["journalist", "writer-editor", "science-writer", "digital-content-strategist", "broadcast-producer", "sports-reporter", "data-journalist", "multimedia-journalist", "copy-editor"],
    },
    {
      id: "media-studies", name: "Media Studies",
      description: "How media and audiences work — analysis, research, and digital culture.",
      riasec: r(0, 2, 2, 0, 0, 1), valueTags: ["flexibility", "creativity"], interestTags: ["research", "communication", "writing"],
      careerIds: ["digital-content-strategist", "social-media-specialist", "market-researcher", "journalist", "writer-editor", "survey-researcher", "podcast-producer", "search-marketing-strategist", "media-planner"],
    },
    {
      id: "public-relations", name: "Public Relations",
      description: "Strategic communication, campaigns, and media relations for organizations.",
      riasec: r(0, 0, 1, 2, 3, 0), valueTags: ["income", "creativity"], interestTags: ["communication", "people", "business"],
      careerIds: ["public-relations-specialist", "social-media-specialist", "fundraiser", "event-planner", "marketing-manager", "digital-content-strategist", "public-information-officer", "crisis-communications-specialist", "speechwriter", "communications-director"],
    },
  ],

  music: [
    {
      id: "instrumental-performance", name: "Instrumental Performance",
      description: "Advanced study and performance on your instrument.",
      riasec: r(1, 0, 3, 0, 0, 1), valueTags: ["creativity", "prestige"], interestTags: ["design", "movement"],
      careerIds: ["performing-musician", "music-director-conductor", "military-musician", "music-educator", "private-tutor", "instrument-repair-technician", "collaborative-pianist"],
    },
    {
      id: "jazz", name: "Jazz",
      description: "Jazz performance, improvisation, and arranging in NCCU's nationally known jazz program.",
      riasec: r(1, 0, 3, 0, 1, 0), valueTags: ["creativity", "flexibility"], interestTags: ["design", "communication"],
      careerIds: ["performing-musician", "music-producer", "composer", "music-educator", "military-musician", "ethnomusicologist"],
    },
    {
      id: "music-education", name: "Music Education",
      description: "Music with K-12 teacher licensure for band, choir, and general music.",
      riasec: r(0, 0, 2, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["people", "communication"],
      careerIds: ["music-educator", "music-director-conductor", "private-tutor", "sacred-music-director", "after-school-program-director", "curriculum-specialist", "music-professor"],
    },
    {
      id: "music-industry", name: "Music Industry",
      description: "The business of music — production, marketing, and artist management.",
      riasec: r(0, 0, 2, 0, 3, 1), valueTags: ["income", "creativity"], interestTags: ["business", "technology", "communication"],
      careerIds: ["music-producer", "artist-manager", "music-licensing-coordinator", "sound-engineering-technician", "arts-administrator", "event-planner", "marketing-manager", "public-relations-specialist", "entrepreneur", "digital-content-strategist", "booking-agent", "tour-manager", "a-and-r-representative", "music-supervisor"],
    },
    {
      id: "vocal-performance", name: "Vocal Performance",
      description: "Voice study and performance across classical, gospel, and contemporary styles.",
      riasec: r(0, 0, 3, 1, 1, 0), valueTags: ["creativity", "prestige"], interestTags: ["communication", "people"],
      careerIds: ["performing-musician", "sacred-music-director", "music-therapist", "music-educator", "private-tutor", "collaborative-pianist"],
    },
  ],

  theatre: [
    {
      id: "general-theatre", name: "General Theatre",
      description: "A broad base in acting, directing, design, and theatre history.",
      riasec: r(1, 1, 3, 1, 1, 0), valueTags: ["creativity", "flexibility"], interestTags: ["communication", "design"],
      careerIds: ["actor", "theatre-director", "technical-theatre-designer", "theatre-dance-teacher", "playwright", "casting-director", "drama-therapist", "theatre-professor"],
    },
    {
      id: "theatre-k12-education", name: "General K-12 Education",
      description: "Theatre with K-12 teacher licensure.",
      riasec: r(0, 0, 2, 3, 1, 1), valueTags: ["helping", "stability"], interestTags: ["people", "communication"],
      careerIds: ["theatre-dance-teacher", "theatre-director", "after-school-program-director", "actor"],
    },
    {
      id: "dance-k12-education", name: "Dance General K-12 Education",
      description: "Dance with K-12 teacher licensure.",
      riasec: r(2, 0, 2, 3, 0, 0), valueTags: ["helping", "creativity"], interestTags: ["movement", "people"],
      careerIds: ["theatre-dance-teacher", "after-school-program-director", "fitness-program-coordinator", "actor"],
    },
    {
      id: "performance", name: "Performance",
      description: "Intensive acting and performance training for stage and screen.",
      riasec: r(0, 0, 3, 1, 2, 0), valueTags: ["creativity", "prestige"], interestTags: ["communication", "movement"],
      careerIds: ["actor", "theatre-director", "broadcast-producer", "voice-actor"],
    },
    {
      id: "technical-theatre", name: "Technical Theatre",
      description: "Lighting, sound, sets, costumes, and stage management.",
      riasec: r(3, 0, 2, 0, 0, 1), valueTags: ["creativity", "stability"], interestTags: ["building", "design", "technology"],
      careerIds: ["technical-theatre-designer", "event-planner", "broadcast-producer", "interior-designer", "lighting-designer", "theatrical-makeup-artist", "projection-designer"],
    },
  ],

  // ── College of Health and Science ──
  "biological-biomedical-sciences": [
    {
      id: "general", name: "General",
      description: "The full biology core, with room for pre-health, research, or environmental electives.",
      riasec: r(1, 3, 0, 1, 0, 0), valueTags: ["prestige", "stability"], interestTags: ["science", "research"],
    },
    {
      id: "comprehensive-science-licensure", name: "Comprehensive Science Licensure",
      description: "Biology plus chemistry, physics, and earth science, with licensure to teach high school science.",
      riasec: r(0, 2, 0, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["science", "people", "communication"],
      careerIds: ["biology-teacher", "chemistry-teacher", "physics-teacher", "environmental-science-teacher", "science-writer", "museum-technician"],
    },
  ],

  "chemistry-biochemistry": [
    {
      id: "general", name: "Chemistry (general)",
      description: "The core chemistry degree, flexible for industry, teaching, or graduate school.",
      riasec: r(1, 3, 0, 0, 0, 1), valueTags: ["stability", "prestige"], interestTags: ["science", "research"],
    },
    {
      id: "acs-certified", name: "ACS Certified",
      description: "Meets American Chemical Society standards — the strongest route to chemistry jobs and PhD programs.",
      riasec: r(2, 3, 0, 0, 0, 2), valueTags: ["prestige", "income"], interestTags: ["science", "research", "numbers"],
      careerIds: ["chemist", "industrial-chemist", "chemistry-professor", "nanotechnology-scientist", "cheminformatics-scientist", "environmental-chemist", "quality-control-analyst", "chemical-technician", "analytical-chemist", "polymer-chemist", "chemical-hygiene-officer"],
    },
    {
      id: "biochemistry", name: "Biochemistry",
      description: "The chemistry of living things — proteins, enzymes, and drug targets.",
      riasec: r(1, 3, 0, 1, 0, 1), valueTags: ["prestige", "income"], interestTags: ["science", "research"],
      careerIds: ["biochemist", "biotechnology-scientist", "pharmaceutical-researcher", "virologist", "toxicologist", "biomedical-researcher", "physician", "medicinal-chemist"],
    },
    {
      id: "forensic-science", name: "Forensic Science",
      description: "Chemistry and lab analysis applied to criminal investigations.",
      riasec: r(2, 3, 0, 1, 0, 2), valueTags: ["helping", "stability"], interestTags: ["science", "research"],
      careerIds: ["forensic-scientist", "crime-scene-investigator", "toxicologist", "fingerprint-technician", "forensic-pathologist", "quality-control-analyst", "analytical-chemist"],
    },
    {
      id: "pre-professional", name: "Pre-Medicine / Pre-Dentistry / Pre-Pharmacy",
      description: "Chemistry built around medical, dental, and pharmacy school prerequisites.",
      riasec: r(1, 3, 0, 2, 0, 0), valueTags: ["prestige", "income", "helping"], interestTags: ["science", "people"],
      careerIds: ["physician", "pharmacist", "physician-assistant", "anesthesiologist-assistant", "biochemist", "medicinal-chemist"],
    },
  ],

  mathematics: [
    {
      id: "general", name: "Mathematics (general)",
      description: "Pure and applied math, flexible for analytics, finance, or graduate school.",
      riasec: r(0, 3, 0, 0, 0, 2), valueTags: ["stability", "income"], interestTags: ["numbers", "research"],
    },
    {
      id: "secondary-education", name: "Secondary Education Licensure",
      description: "Math with licensure to teach middle and high school.",
      riasec: r(0, 2, 0, 3, 0, 2), valueTags: ["helping", "stability"], interestTags: ["numbers", "people"],
      careerIds: ["math-teacher", "curriculum-developer", "educational-data-analyst", "middle-school-teacher", "private-tutor"],
    },
    {
      id: "cema", name: "Computational and Engineering Mathematics (CEMA)",
      description: "Modeling, computing, and engineering math — the route into NCCU's 3+2 engineering program.",
      riasec: r(2, 3, 0, 0, 0, 1), valueTags: ["income", "prestige"], interestTags: ["numbers", "technology", "building"],
      careerIds: ["algorithm-developer", "machine-learning-engineer", "software-developer", "data-scientist", "operations-research-analyst", "quantitative-analyst", "financial-engineer", "civil-engineer", "quantum-computing-researcher", "ai-research-scientist", "statistician", "economist", "cryptographer"],
    },
  ],

  physics: [
    {
      id: "general", name: "Physics (general)",
      description: "Classical and modern physics for research, teaching, or graduate school.",
      riasec: r(1, 3, 0, 0, 0, 1), valueTags: ["prestige"], interestTags: ["science", "research", "numbers"],
    },
    {
      id: "engineering-physics", name: "Engineering Physics",
      description: "Physics applied to electronics, materials, and design — leads into the 3+2 engineering program.",
      riasec: r(3, 3, 0, 0, 0, 1), valueTags: ["income", "prestige"], interestTags: ["building", "science", "technology"],
      careerIds: ["engineer", "electronics-engineer", "aerospace-engineer", "nuclear-engineer", "materials-engineer", "ot-cybersecurity-engineer", "radiation-safety-officer", "health-physicist", "nuclear-technician"],
    },
  ],

  "kinesiology-recreation-administration": [
    {
      id: "kinesiology-general", program: "Kinesiology", name: "General",
      description: "Exercise science and human movement — a common path to PT, OT, and PA school.",
      riasec: r(2, 2, 0, 2, 0, 0), valueTags: ["helping", "prestige"], interestTags: ["science", "movement"],
      careerIds: ["exercise-physiologist", "physical-therapist", "occupational-therapist", "athletic-trainer", "physician-assistant", "chiropractor", "physician", "kinesiotherapist"],
    },
    {
      id: "fitness-wellness", program: "Kinesiology", name: "Fitness and Wellness",
      description: "Personal training, wellness coaching, and fitness programs (on campus or online).",
      riasec: r(2, 0, 0, 3, 1, 0), valueTags: ["helping", "flexibility"], interestTags: ["movement", "people"],
      careerIds: ["personal-trainer", "fitness-program-coordinator", "exercise-physiologist", "massage-therapist", "senior-center-director", "cardiac-rehabilitation-specialist"],
    },
    {
      id: "physical-education-licensure", program: "Kinesiology", name: "Physical Education Licensure",
      description: "Kinesiology with K-12 physical education teacher licensure.",
      riasec: r(2, 0, 0, 3, 1, 0), valueTags: ["helping", "stability"], interestTags: ["movement", "people", "leadership"],
      careerIds: ["physical-education-teacher", "sports-coach", "athletic-director", "after-school-program-director"],
    },
    {
      id: "strength-conditioning", program: "Kinesiology", name: "Strength and Conditioning",
      description: "Training athletes for performance, preparing for the CSCS certification.",
      riasec: r(3, 1, 0, 2, 1, 0), valueTags: ["helping", "flexibility"], interestTags: ["movement", "science"],
      careerIds: ["strength-conditioning-coach", "personal-trainer", "athletic-trainer", "sports-coach", "exercise-physiologist"],
    },
    {
      id: "parks-recreation-management", program: "Recreation Administration", name: "Parks and Recreation Management",
      description: "Running parks, community recreation centers, and public programs.",
      riasec: r(1, 0, 0, 2, 2, 1), valueTags: ["helping", "stability"], interestTags: ["people", "leadership", "movement"],
      careerIds: ["recreation-director", "park-ranger", "after-school-program-director", "senior-center-director", "event-planner", "sports-facilities-manager", "aquatics-director"],
    },
    {
      id: "recreational-therapy", program: "Recreation Administration", name: "Recreational Therapy",
      description: "Using recreation and activity as therapy, preparing for CTRS certification.",
      riasec: r(1, 1, 0, 3, 0, 0), valueTags: ["helping", "stability"], interestTags: ["people", "movement"],
      careerIds: ["recreational-therapist", "occupational-therapist", "habilitation-specialist", "child-life-specialist", "senior-center-director"],
    },
    {
      id: "recreational-sport-coaching", program: "Recreation Administration", name: "Recreational Sport Management with Sport Coaching",
      description: "Running sport programs and coaching athletes.",
      riasec: r(2, 0, 0, 2, 2, 0), valueTags: ["helping", "flexibility"], interestTags: ["movement", "leadership", "people"],
      careerIds: ["sports-coach", "athletic-director", "sports-official", "recreation-director", "strength-conditioning-coach"],
    },
    {
      id: "sports-management-business", program: "Recreation Administration", name: "Sports Management with Business Minor",
      description: "The business side of sports — facilities, events, marketing, and operations.",
      riasec: r(0, 0, 0, 1, 3, 2), valueTags: ["income", "prestige"], interestTags: ["business", "leadership", "movement"],
      careerIds: ["athletic-director", "sports-facilities-manager", "sports-information-director", "event-planner", "marketing-manager", "sales-manager"],
    },
  ],

  "information-technology": [
    {
      id: "ict", name: "Information, Communication and Technology",
      description: "Networks, systems, databases, and the IT that keeps organizations running.",
      riasec: r(2, 2, 0, 0, 1, 2), valueTags: ["stability", "income"], interestTags: ["technology", "building"],
      careerIds: ["it-consultant", "systems-administrator", "network-operations-specialist", "technical-support-specialist", "database-administrator", "web-developer", "enterprise-architect", "technology-portfolio-manager", "knowledge-manager", "edtech-specialist", "cte-teacher", "cloud-architect", "telecommunications-engineer"],
    },
    {
      id: "cybersecurity", name: "Cybersecurity",
      description: "Defending systems and data — security operations, forensics, and policy.",
      riasec: r(1, 3, 0, 0, 0, 2), valueTags: ["income", "stability"], interestTags: ["technology", "research"],
      careerIds: CYBER_CAREERS,
    },
    {
      id: "data-analytics", name: "Data Analytics",
      description: "Turning data into decisions with SQL, statistics, and visualization.",
      riasec: r(0, 3, 0, 0, 1, 3), valueTags: ["income", "flexibility"], interestTags: ["numbers", "technology", "business"],
      careerIds: ["data-analyst", "database-administrator", "data-scientist", "business-analyst", "market-researcher", "supply-chain-analyst", "operations-research-analyst", "clinical-data-analyst", "business-intelligence-analyst"],
    },
    {
      id: "supply-chain", name: "Strategic Supply Chain Management",
      description: "Logistics, sourcing, and operations (listed under the School of Business).",
      riasec: r(1, 1, 0, 0, 2, 3), valueTags: ["income", "stability"], interestTags: ["business", "numbers", "leadership"],
      careerIds: ["supply-chain-analyst", "logistics-manager", "operations-manager", "supply-chain-cyber-risk-analyst", "director-of-operations", "project-manager", "cost-estimator"],
    },
  ],

  // ── School of Business ──
  "business-administration": [
    {
      id: "general-business", name: "General Business",
      description: "A broad business core across management, marketing, and finance.",
      riasec: r(0, 1, 0, 1, 3, 2), valueTags: ["income", "stability"], interestTags: ["business", "leadership"],
    },
    {
      id: "entrepreneurship", name: "Entrepreneurship",
      description: "Starting, funding, and growing your own business.",
      riasec: r(1, 1, 1, 0, 3, 0), valueTags: ["flexibility", "income"], interestTags: ["business", "leadership"],
      careerIds: ["entrepreneur", "business-consultant", "business-manager", "chief-executive-officer", "sales-manager", "account-manager"],
    },
    {
      id: "financial-analytics", name: "Financial Analytics",
      description: "Financial modeling, investments, and data-driven finance.",
      riasec: r(0, 2, 0, 0, 1, 3), valueTags: ["income", "prestige"], interestTags: ["numbers", "business", "technology"],
      careerIds: ["financial-analyst", "financial-planning-analyst", "financial-modeler", "investment-analyst", "quantitative-analyst", "budget-analyst", "pricing-analyst", "data-analyst", "chief-financial-officer"],
    },
    {
      id: "human-resource-management", name: "Human Resource Management",
      description: "Hiring, training, pay, and the people side of organizations.",
      riasec: r(0, 0, 0, 3, 2, 2), valueTags: ["helping", "stability"], interestTags: ["people", "business", "communication"],
      careerIds: ["hr-specialist", "compensation-benefits-specialist", "training-development-manager", "training-development-specialist", "industrial-organizational-psychologist", "office-manager", "corporate-recruiter"],
    },
    {
      id: "management", name: "Management",
      description: "Leading teams and running operations.",
      riasec: r(0, 0, 0, 1, 3, 2), valueTags: ["income", "prestige"], interestTags: ["leadership", "business", "people"],
      careerIds: ["operations-manager", "director-of-operations", "business-manager", "project-manager", "management-consultant", "chief-operating-officer", "logistics-manager", "office-manager", "product-manager", "facilities-manager"],
    },
    {
      id: "marketing", name: "Marketing",
      description: "Branding, consumer research, sales, and digital marketing.",
      riasec: r(0, 1, 2, 1, 3, 0), valueTags: ["creativity", "income"], interestTags: ["business", "communication", "design"],
      careerIds: ["marketing-manager", "market-researcher", "social-media-specialist", "digital-content-strategist", "account-manager", "sales-manager", "public-relations-specialist", "pricing-analyst", "brand-manager"],
    },
    {
      id: "personal-finance", name: "Personal Finance",
      description: "Financial planning, lending, taxes, and helping people manage money.",
      riasec: r(0, 1, 0, 2, 2, 3), valueTags: ["helping", "income"], interestTags: ["numbers", "people", "business"],
      careerIds: ["investment-advisor", "financial-planning-analyst", "loan-officer", "tax-preparer", "financial-manager"],
    },
    {
      id: "real-estate", name: "Real Estate",
      description: "Property, development, finance, and real estate investment.",
      riasec: r(1, 0, 0, 1, 3, 2), valueTags: ["income", "flexibility"], interestTags: ["business", "people", "building"],
      careerIds: ["land-manager", "construction-manager", "loan-officer", "investment-advisor", "urban-planner", "entrepreneur", "commercial-property-manager"],
    },
  ],

  // ── School of Education ──
  "elementary-education": [
    {
      id: "art", name: "Art", description: "Elementary licensure with depth in art.",
      riasec: r(1, 0, 3, 3, 0, 0), valueTags: ["helping", "creativity"], interestTags: ["people", "design"],
      careerIds: ["teacher", "art-teacher", "after-school-program-director", "art-therapist"],
    },
    {
      id: "biology", name: "Biology", description: "Elementary licensure with depth in biology.",
      riasec: r(1, 2, 0, 3, 0, 0), valueTags: ["helping", "stability"], interestTags: ["people", "science"],
      careerIds: ["teacher", "curriculum-specialist", "special-education-teacher", "museum-technician", "private-tutor", "elementary-stem-teacher"],
    },
    {
      id: "english-literature", name: "English Literature", description: "Elementary licensure with depth in literature.",
      riasec: r(0, 1, 2, 3, 0, 0), valueTags: ["helping", "creativity"], interestTags: ["people", "writing"],
      careerIds: ["teacher", "school-librarian", "curriculum-specialist", "private-tutor", "writer-editor", "childrens-librarian"],
    },
    {
      id: "english-writing", name: "English Writing", description: "Elementary licensure with depth in writing.",
      riasec: r(0, 0, 2, 3, 0, 1), valueTags: ["helping", "creativity"], interestTags: ["people", "writing", "communication"],
      careerIds: ["teacher", "curriculum-specialist", "instructional-designer", "technical-writer", "writer-editor"],
    },
    {
      id: "esl", name: "English as a Second Language (ESL)", description: "Elementary licensure with ESL teaching preparation.",
      riasec: r(0, 0, 1, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["people", "languages"],
      careerIds: ["teacher", "adult-education-teacher", "translator", "teaching-assistant", "curriculum-specialist", "english-learner-teacher"],
    },
    {
      id: "history", name: "History", description: "Elementary licensure with depth in history.",
      riasec: r(0, 2, 0, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["people", "research"],
      careerIds: ["teacher", "curriculum-specialist", "school-librarian", "museum-technician", "museum-curator"],
    },
    {
      id: "literacy", name: "Literacy", description: "Elementary licensure focused on teaching reading.",
      riasec: r(0, 1, 1, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["people", "writing"],
      careerIds: ["teacher", "special-education-teacher", "school-librarian", "private-tutor", "teaching-assistant", "curriculum-specialist", "reading-specialist"],
    },
    {
      id: "math", name: "Math", description: "Elementary licensure with depth in math.",
      riasec: r(0, 2, 0, 3, 0, 2), valueTags: ["helping", "stability"], interestTags: ["people", "numbers"],
      careerIds: ["teacher", "curriculum-specialist", "private-tutor", "edtech-specialist", "educational-data-analyst", "math-coach", "elementary-stem-teacher"],
    },
    {
      id: "french", name: "French", description: "Elementary licensure with depth in French.",
      riasec: r(0, 1, 1, 3, 0, 0), valueTags: ["helping", "flexibility"], interestTags: ["people", "languages"],
      careerIds: ["teacher", "translator", "adult-education-teacher", "curriculum-specialist"],
    },
    {
      id: "spanish", name: "Spanish", description: "Elementary licensure with depth in Spanish.",
      riasec: r(0, 1, 1, 3, 0, 0), valueTags: ["helping", "flexibility"], interestTags: ["people", "languages"],
      careerIds: ["teacher", "translator", "adult-education-teacher", "curriculum-specialist"],
    },
    {
      id: "social-science", name: "Social Science", description: "Elementary licensure with depth in the social sciences.",
      riasec: r(0, 1, 0, 3, 1, 1), valueTags: ["helping", "stability"], interestTags: ["people", "research"],
      careerIds: ["teacher", "curriculum-specialist", "school-career-counselor", "school-administrator", "after-school-program-director"],
    },
  ],

  "middle-grades-education": [
    {
      id: "language-arts-math", name: "Language Arts & Math", description: "Licensure to teach grades 6–9 in language arts and math.",
      riasec: r(0, 1, 1, 3, 0, 2), valueTags: ["helping", "stability"], interestTags: ["people", "writing", "numbers"],
      careerIds: ["middle-school-teacher", "english-teacher", "math-teacher", "curriculum-specialist", "private-tutor", "instructional-technology-facilitator", "mtss-coordinator"],
    },
    {
      id: "language-arts-science", name: "Language Arts & Science", description: "Licensure to teach grades 6–9 in language arts and science.",
      riasec: r(0, 2, 1, 3, 0, 0), valueTags: ["helping", "stability"], interestTags: ["people", "writing", "science"],
      careerIds: ["middle-school-teacher", "english-teacher", "physics-teacher", "biology-teacher", "curriculum-specialist", "environmental-educator"],
    },
    {
      id: "language-arts-social-studies", name: "Language Arts & Social Studies", description: "Licensure to teach grades 6–9 in language arts and social studies.",
      riasec: r(0, 1, 2, 3, 0, 0), valueTags: ["helping", "stability"], interestTags: ["people", "writing", "communication"],
      careerIds: ["middle-school-teacher", "english-teacher", "social-studies-teacher", "school-librarian", "curriculum-specialist", "dean-of-students", "avid-elective-teacher"],
    },
    {
      id: "math-science", name: "Math & Science", description: "Licensure to teach grades 6–9 in math and science.",
      riasec: r(1, 2, 0, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["people", "numbers", "science"],
      careerIds: ["middle-school-teacher", "math-teacher", "physics-teacher", "cte-teacher", "edtech-specialist", "curriculum-specialist"],
    },
    {
      id: "social-studies-math", name: "Social Studies & Math", description: "Licensure to teach grades 6–9 in social studies and math.",
      riasec: r(0, 1, 0, 3, 1, 2), valueTags: ["helping", "stability"], interestTags: ["people", "numbers", "research"],
      careerIds: ["middle-school-teacher", "social-studies-teacher", "math-teacher", "educational-consultant", "curriculum-specialist", "virtual-school-teacher"],
    },
    {
      id: "social-studies-science", name: "Social Studies & Science", description: "Licensure to teach grades 6–9 in social studies and science.",
      riasec: r(0, 2, 0, 3, 1, 0), valueTags: ["helping", "stability"], interestTags: ["people", "science", "research"],
      careerIds: ["middle-school-teacher", "social-studies-teacher", "physics-teacher", "environmental-science-teacher", "curriculum-specialist", "environmental-educator"],
    },
  ],

  "early-childhood-education": [
    {
      id: "birth-kindergarten", name: "Birth–Kindergarten (licensure)",
      description: "Licensure to teach children from birth through kindergarten, including children with disabilities.",
      riasec: r(0, 0, 1, 3, 0, 1), valueTags: ["helping", "stability"], interestTags: ["people"],
      careerIds: ["preschool-teacher", "teacher", "special-education-teacher", "teaching-assistant", "childcare-center-director", "kindergarten-teacher", "early-childhood-special-education-teacher", "early-childhood-instructional-coach", "montessori-teacher"],
    },
    {
      id: "child-development-family-relations", name: "Child Development and Family Relations (no licensure)",
      description: "Child development and family support for careers outside the classroom.",
      riasec: r(0, 1, 0, 3, 1, 0), valueTags: ["helping", "flexibility"], interestTags: ["people", "leadership"],
      careerIds: ["childcare-center-director", "after-school-program-director", "child-life-specialist", "child-family-social-worker", "youth-worker", "social-human-service-assistant", "early-intervention-specialist", "head-start-family-service-worker", "child-care-licensing-consultant", "parent-educator"],
    },
  ],
};

// Ways to complete a major that aren't concentrations (delivery formats,
// second-degree tracks, accelerated and combined degrees), from the same catalog.
export const tracksByMajor: Record<string, string[]> = {
  nursing: ["Traditional BSN", "Accelerated BSN (for students who already hold a bachelor's)", "RN-to-BSN (for licensed RNs)"],
  psychology: ["Accelerated bachelor's/master's track, in a Clinical or General concentration"],
  "criminal-justice": ["On campus", "Online in 16-week terms", "Online on an accelerated 8-week plan", "Combined B.S. + M.S."],
  "political-science": ["3+3 law track", "Combined degree with a Master of Public Administration"],
  "environmental-earth-geographic-science": ["On campus or online", "B.S.-to-M.S. track"],
  "public-health-education": ["On campus or online (Flight Path)", "Combined bachelor's/master's with Social Work, Psychology, or Public Administration"],
  "pharmaceutical-sciences": ["Combined B.S. + M.S."],
  "health-administration": ["Online"],
  "chemistry-biochemistry": ["Combined B.S. + M.S."],
  mathematics: ["3+2 dual-degree engineering with NC State (Electrical Engineering, Computer Engineering, or Computer Science)"],
  physics: ["3+2 dual-degree engineering with NC State (Electrical or Mechanical Engineering)"],
  "kinesiology-recreation-administration": ["Fitness and Wellness is offered on campus or online"],
  "elementary-education": ["Second Degree track"],
  "middle-grades-education": ["Second-degree tracks in Language Arts, Math, Science, and Social Studies"],
  "early-childhood-education": ["Second Degree track"],
};

export function concentrationsFor(majorId: string): Concentration[] {
  return concentrationsByMajor[majorId] ?? [];
}

export function tracksFor(majorId: string): string[] {
  return tracksByMajor[majorId] ?? [];
}
