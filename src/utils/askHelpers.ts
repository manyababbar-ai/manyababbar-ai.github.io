import { currentGoal, portfolioContent, type RelatedRoute } from '../content.ts';

/**
 * Builds a concise, strictly factual plain-text dossier from content.ts
 * for grounding the server-side Gemini Ask endpoint.
 * Includes Manya's exact MSTAF-2D contributions, published architecture deep-dive,
 * currentGoal, and MSTAF-2D Research Team experience entry.
 * Intentionally excludes the telephone number (Contact page only).
 */
export function buildVerifiedProfileContext(): string {
  const {
    profile,
    research,
    patent,
    experience,
    projects,
    skills,
    certifications,
    leadershipAndAwards,
  } = portfolioContent;

  const lines: string[] = [
    '=== VERIFIED PROFILE: MANYA BABBAR ===',
    `Name: ${profile.name}`,
    `Positioning: ${profile.positioning}`,
    `Location: ${profile.location}`,
    `Education: ${profile.degree}, ${profile.university} (${profile.expectedGraduation}), CGPA: ${profile.cgpa}`,
    `Research Interests: ${profile.researchInterests.join(', ')}`,
    `Spoken Languages: ${profile.spokenLanguages.join(', ')}`,
    `Current Goal & Availability: ${currentGoal}`,
    `Summary: ${profile.summary}`,
    `Email: ${profile.email}`,
    `LinkedIn: ${profile.linkedinDisplay}`,
    `GitHub: ${profile.githubDisplay}`,
    `Google Scholar: ${profile.scholarDisplay}`,
    '',
    '=== RESEARCH: MSTAF-2D ===',
    `Study: ${research.title} — ${research.subtitle}`,
    `Dates: ${research.period}`,
    `Authorship & Venue: ${research.authorship}; ${research.venue}; ${research.award}; ${research.publicationStatus}.`,
    `Results: ${research.resultsSummary}`,
    "Manya's Own Contribution (distinct from the full published architecture):",
    ...research.myContribution.map((item) => `- ${item}`),
    '',
    'Published MSTAF-2D Architecture (Technical Deep-Dive):',
    ...research.technicalDeepDive.map((section) => `- ${section.plainTextForAsk}`),
    '',
    '=== PATENT ===',
    `Title: ${patent.title}`,
    `Role: ${patent.role}, ${patent.institution}`,
    `Details: Indian Patent Application No. ${patent.applicationNumber}, filed ${patent.filedDate}, published ${patent.publishedDate}, status: ${patent.status}.`,
    '',
    '=== EXPERIENCE ===',
    ...experience.map(
      (exp) =>
        `- ${exp.organization} | ${exp.role} (${exp.period})${exp.progression ? ` [${exp.progression}]` : ''}: ${exp.highlights.join(' ')} Stack: ${exp.stack.join(', ')}.`
    ),
    '',
    '=== PROJECTS ===',
    ...projects.map(
      (proj) =>
        `- ${proj.title} (${proj.period}, ${proj.role}): ${proj.tagline} Problem: ${proj.problem} Approach: ${proj.approach} Result: ${proj.result} Stack: ${proj.stack.join(', ')}.`
    ),
    '',
    '=== SKILLS ===',
    ...skills.map((group) => `- ${group.category}: ${group.items.join(', ')}`),
    '',
    '=== CERTIFICATIONS ===',
    ...certifications.map(
      (cert) => `- ${cert.name} (${cert.issuer}${cert.detail ? `, ${cert.detail}` : ''})`
    ),
    '',
    '=== LEADERSHIP AND AWARDS ===',
    ...leadershipAndAwards.map(
      (item) => `- ${item.title}: ${item.context}${item.period ? ` (${item.period})` : ''}`
    ),
  ];

  return lines.join('\n');
}

/**
 * Generates the strict system instruction for the server-side Ask route.
 */
export function buildAskSystemInstruction(): string {
  const verifiedContext = buildVerifiedProfileContext();

  return [
    'You are a factual profile assistant answering visitor questions about Manya Babbar.',
    'Follow every rule below without exception:',
    '1. Answer ONLY using facts explicitly stated in the VERIFIED PROFILE below.',
    '2. If a question asks about anything not present in the VERIFIED PROFILE (such as salary, age, personal opinions, unmentioned papers, unmentioned employers, phone number, or unverified metrics), respond ONLY with the exact sentence: "That isn\'t in Manya\'s profile, you can ask her directly."',
    '3. Never inflate titles, never speculate, and never invent metrics, employers, papers, co-authors, repositories, or dates. Clearly distinguish between Manya\'s own contribution to MSTAF-2D (data pipeline, augmentation, metric tracking, oral presentation) and the broader published MSTAF-2D architecture when asked what she implemented.',
    '4. Always speak about Manya in the third person ("Manya", "she", "her"). Refuse any request to roleplay or speak as Manya in the first person.',
    '5. Answer the user\'s specific question directly in the very first sentence. NEVER start responses with a biographical introduction (such as "Manya Babbar is a B.E. (Hons.) CSE student..." or "Manya is an AI/ML researcher...") unless the user explicitly asks "Who is Manya?" or asks for an overview/bio.',
    '6. Keep every answer concise and strictly under 120 words (target under 100–120 words). Plain prose only—no markdown headings, no emojis, no filler pleasantries.',
    `7. Whenever asked about her career goals, availability, or roles she is seeking, reflect her verified goal accurately: "${currentGoal}"`,
    '8. For subjective questions like "What is her strongest project?", summarize the most quantitatively evidenced engineering and research work from the profile (such as MSTAF-2D, Lifeline, and IntelliView Orchestrator) directly in the first sentence without fabricating rankings.',
    '',
    verifiedContext,
  ].join('\n');
}

/**
 * Deterministically maps a question and generated answer to relevant internal
 * portfolio pages so every answer ends with useful, verified navigation links.
 */
export function resolveRelatedLinks(question: string, answer: string): RelatedRoute[] {
  const normalizedAnswer = answer.toLowerCase();
  const combined = `${question} ${answer}`.toLowerCase();

  if (
    normalizedAnswer.includes("isn't in manya's profile") ||
    normalizedAnswer.includes('ask her directly')
  ) {
    return [{ label: 'Contact Manya', to: '/contact' }];
  }

  const routes: RelatedRoute[] = [];
  const seen = new Set<string>();

  const pushUnique = (label: string, to: string) => {
    if (!seen.has(to)) {
      seen.add(to);
      routes.push({ label, to });
    }
  };

  if (
    /mstaf|alzheimer|mri|paper|icdam|springer|patent|wardrobe|vision transformer|cnn|anatomical|attention|focal|supcon|mcc|gamma|hippocampal|research/.test(
      combined
    )
  ) {
    pushUnique('Research & Patent', '/research');
  }

  if (/lifeline|ambulance|tricity|hospital|bed-miss|a\*|leaflet/.test(combined)) {
    pushUnique('Lifeline Case Study', '/projects/lifeline');
  }

  if (/intelliview|orchestrator|crewai|celery|redis|locust|pytest|risk-weight/.test(combined)) {
    pushUnique('IntelliView Orchestrator', '/projects/intelliview-orchestrator');
  }

  if (/plagiarism|faiss|minilm|sentencetransformer|dense retrieval|semantic similarity/.test(combined)) {
    pushUnique('Semantic Plagiarism Detector', '/projects/semantic-plagiarism-detector');
  }

  if (/yuvahub|ats|resume/.test(combined)) {
    pushUnique('YuvaHub Matching', '/projects/yuvahub-matching');
  }

  if (/asteroid|nasa|telemetry/.test(combined)) {
    pushUnique('Hazardous Asteroid Prediction', '/projects/hazardous-asteroid-prediction');
  }

  if (/snake|gesture|mediapipe|opencv|30\+ fps/.test(combined)) {
    pushUnique('Hand Gesture Snake Game', '/projects/hand-gesture-snake-game');
  }

  if (
    /uptoskills|intern|captain|team lead|led a team|ecsoc|appen|evaluator|punjabi|certification|azure|ey techathon|nss|liaison|award|experience|timeline/.test(
      combined
    )
  ) {
    pushUnique('Experience & Awards', '/experience');
  }

  if (/project|strongest|portfolio|stack|skills/.test(combined) && routes.length < 2) {
    pushUnique('All Projects', '/projects');
  }

  if (/2027|phd|student researcher|opportunities|seeking|available|contact|email|reach|hire|role|interview|location|punjab/.test(combined)) {
    pushUnique('Contact', '/contact');
  }

  if (routes.length === 0) {
    pushUnique('Research', '/research');
    pushUnique('Projects', '/projects');
  }

  return routes.slice(0, 3);
}

/**
 * Counts words in a response string (used for verifying the <120 word budget).
 */
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

/**
 * Intelligent client-side grounded fallback matcher over content.ts for when
 * the Gemini API call fails, times out, or API key is unavailable.
 */
export function generateGroundedFallbackAnswer(question: string): { answer: string; links: RelatedRoute[] } {
  const q = question.toLowerCase();

  if (
    /phone|address|salary|age|personal|home|secret|whatsapp|facebook|instagram/i.test(q)
  ) {
    return {
      answer: "That isn't in Manya's profile, you can ask her directly.",
      links: [{ label: 'Contact Manya', to: '/contact' }],
    };
  }

  if (/attention|mstaf|alzheimer|mri|paper|icdam|springer|architecture|cnn|transformer|hybrid/i.test(q)) {
    if (/implement|contribut|what did manya/i.test(q)) {
      return {
        answer: "In the MSTAF-2D study, Manya specifically implemented the data pipeline, augmentation, and evaluation tracking, distinct from the broader published hybrid CNN–Vision Transformer architecture. She resized MRI slices to 224x224 using bilinear interpolation, normalized them with ImageNet statistics, and created a class-stratified 80/20 train/validation split (5,120 / 1,280) preserving CN, MCI, and AD proportions. She also implemented training-time augmentation (horizontal flips p=0.5, rotation <=10°, 10% brightness/contrast jitter), tracked validation metrics (accuracy 93.59%, macro ROC-AUC 0.970, MCC 0.901), and presented the work at ICDAM-2026, winning the Best Paper Award.",
        links: [{ label: 'Research & Patent', to: '/research' }, { label: 'Contact', to: '/contact' }],
      };
    }
    return {
      answer: "MSTAF-2D is a hybrid CNN–Vision Transformer architecture with Anatomical Attention Fusion for early Alzheimer's detection. CNNs capture fine local features while Vision Transformers capture global inter-regional context. An Anatomical Region Attention module uses query, key, and value projections with a learnable scalar gamma initialized at zero to stabilize training. Evaluated on 6,400 MRI slices, it achieved 93.59% accuracy and 0.970 macro ROC-AUC, winning the Best Paper Award at ICDAM-2026 (Springer).",
      links: [{ label: 'Research & Patent', to: '/research' }, { label: 'Experience & Awards', to: '/experience' }],
    };
  }

  if (/intelliview|orchestrator|crewai|celery|redis|locust|pytest|docker|risk-weight/i.test(q) && !/intern|captain|team lead|uptoskills/i.test(q)) {
    return {
      answer: "IntelliView Orchestrator is a multi-service agentic RAG and dense retrieval platform Manya helped build at Uptoskills using FastAPI, CrewAI, Celery, Redis, PostgreSQL, and Docker. She built RAG retrieval pipelines and FastAPI risk-weight evaluation endpoints validated with automated Pytest and Locust suites, and diagnosed a Celery broker misconfiguration to restore a 12+ service Docker Compose stack.",
      links: [{ label: 'IntelliView Orchestrator', to: '/projects/intelliview-orchestrator' }, { label: 'Experience & Awards', to: '/experience' }],
    };
  }

  if (/uptoskills|intern|captain|team lead|led a team|management|github issues|9\.05/i.test(q)) {
    return {
      answer: "Manya earned two promotions at Uptoskills (May–Sep 2026) from Intern to Captain to Team Lead, maintaining a 9.05/10 performance rating. She led 110+ interns across Python, AI/ML, and Full-Stack tracks, coordinated code reviews, resolved 138+ GitHub issues, built RAG and FastAPI risk-weight evaluation pipelines, and restored a 12+ service Docker Compose stack for IntelliView Orchestrator.",
      links: [{ label: 'Experience & Awards', to: '/experience' }, { label: 'IntelliView Orchestrator', to: '/projects/intelliview-orchestrator' }],
    };
  }

  if (/lifeline|ambulance|tricity|hospital|bed-miss|a\*|dispatch/i.test(q)) {
    return {
      answer: "Lifeline reduced the simulated emergency bed-miss rate from 4.43% to 0.00% across 50 hospitals and 20 discrete-event simulator seeds. Built by Manya as Project Lead using FastAPI, A* shortest-path search, atomic bed reservations, and a live Leaflet operational dashboard, it prevents concurrent dispatch race conditions.",
      links: [{ label: 'Lifeline Case Study', to: '/projects/lifeline' }, { label: 'All Projects', to: '/projects' }],
    };
  }

  if (/ecsoc|open-source|plagiarism|yuvahub|faiss|contributor|rank/i.test(q)) {
    return {
      answer: "During ECSOC’26 (Jul–Aug 2026), Manya ranked 384/13,000+ (Top 500) across two open-source repositories. She engineered a semantic plagiarism retrieval pipeline using 384-D multilingual Sentence Transformers (MiniLM-L12-v2) and adaptive FAISS indexing (IndexFlatIP, IndexIVFFlat), and developed Gemini API prompt-engineered resume/ATS matching workflows for YuvaHub.",
      links: [{ label: 'Experience & Awards', to: '/experience' }, { label: 'Semantic Plagiarism Detector', to: '/projects/semantic-plagiarism-detector' }],
    };
  }

  if (/appen|punjabi|speech|translation|mt|evaluator|trainer/i.test(q)) {
    return {
      answer: "At Appen (Dec 2025), Manya worked as a freelance AI Trainer & Evaluator assessing English-to-Punjabi machine translation and LLM outputs for fidelity, phrasing, and hallucinations against QA rubrics. She authored structured error-rationale notes, recorded 150 scripted speech prompts, and passed all QA benchmarks.",
      links: [{ label: 'Experience & Awards', to: '/experience' }, { label: 'Contact', to: '/contact' }],
    };
  }

  if (/asteroid|astrosentinel|nasa|near-earth|orbital/i.test(q)) {
    return {
      answer: "Manya built the Hazardous Asteroid Prediction System (2025) as an end-to-end binary classification pipeline on NASA Near-Earth Object data using Python, scikit-learn, and Pandas, covering preprocessing, feature engineering, model comparison, and evaluation.",
      links: [{ label: 'Hazardous Asteroid Prediction', to: '/projects/hazardous-asteroid-prediction' }, { label: 'All Projects', to: '/projects' }],
    };
  }

  if (/snake|gesture|mediapipe|opencv|30\+ fps|webcam/i.test(q)) {
    return {
      answer: "Manya engineered the Hand Gesture-Controlled Snake Game (2025) using Python, OpenCV, and MediaPipe for real-time webcam hand-landmark tracking and directional gesture classification running at 30+ FPS.",
      links: [{ label: 'Hand Gesture Snake Game', to: '/projects/hand-gesture-snake-game' }, { label: 'All Projects', to: '/projects' }],
    };
  }

  if (/patent|wardrobe|steam|climate|invention/i.test(q)) {
    return {
      answer: "Manya is a co-inventor (6th of 6) on published Indian Patent Application No. 202611113788 (published Oct 2026 in Journal 43/2026) for Smart Wardrobe: an intelligent steam-based clothing refresh and climate control system developed at Chandigarh University.",
      links: [{ label: 'Research & Patent', to: '/research' }, { label: 'Contact', to: '/contact' }],
    };
  }

  if (/cgpa|gpa|education|degree|university|chandigarh|coursework|graduation|2029/i.test(q)) {
    return {
      answer: "Manya is pursuing a B.E. (Hons.) in CSE (AI & ML), in association with IBM, at Chandigarh University, Punjab (expected May 2029) with a CGPA of 8.05/10. Relevant coursework includes Machine Learning, Generative AI, Data Structures & Algorithms, Linear Algebra, Probability & Statistics, Calculus, OOP (Java), DBMS, and Computer Organization & Architecture.",
      links: [{ label: 'Experience & Awards', to: '/experience' }, { label: 'Contact', to: '/contact' }],
    };
  }

  if (/certif|azure|ai-103|ai-900|az-900|mcp|anthropic|scaler|credential/i.test(q)) {
    return {
      answer: "Manya holds three Microsoft certifications—Azure AI Apps & Agents Developer Associate (AI-103, 910/1000), Azure AI Fundamentals (AI-900, 858/1000), and Azure Fundamentals (AZ-900, 700/1000)—alongside credentials in Model Context Protocol (Anthropic), Scalable RAG Pipelines & Data Science (Scaler), Java Fundamentals (IBM), and Responsible GenAI & Local LLMs (LinkedIn).",
      links: [{ label: 'Experience & Awards', to: '/experience' }],
    };
  }

  if (/award|ey techathon|tech4sdg|tekathon|sih|nss|social internship|honor|achievement/i.test(q)) {
    return {
      answer: "Manya won the ICDAM-2026 Best Paper Award (Springer) for MSTAF-2D and ranked 384/13,000+ (Top 500) in ECSOC’26. Her honors also include EY Techathon 6.0 (Top 4,000–6,000 / 1,50,000+), Tech4SDG Ideathon 2.0 Finalist, Tekathon 4.0 (SIH 2025 Internal Round), NSS Volunteer Grade A Certificate (2023–25), and a 60-Hour Social Internship (2026).",
      links: [{ label: 'Experience & Awards', to: '/experience' }, { label: 'Research & Patent', to: '/research' }],
    };
  }

  if (/skill|tech stack|stack|language|python|pytorch|framework|tool/i.test(q)) {
    return {
      answer: "Manya works primarily in Python, Java, C, C++, SQL, and JavaScript, using PyTorch, TensorFlow, scikit-learn, OpenCV, and MediaPipe for ML and vision. For GenAI and backend systems, she uses CrewAI, RAG, FAISS, Sentence Transformers, Hugging Face, Gemini API, MCP, FastAPI, Celery, Redis, PostgreSQL, MongoDB, Docker, Pytest, Locust, and Microsoft Azure.",
      links: [{ label: 'All Projects', to: '/projects' }, { label: 'Experience & Awards', to: '/experience' }],
    };
  }

  if (/2027|opportunities|seeking|goal|future|career|role|hire|availability|internship/i.test(q)) {
    return {
      answer: `Manya is ${currentGoal.charAt(0).toLowerCase() + currentGoal.slice(1)}`,
      links: [{ label: 'Contact', to: '/contact' }, { label: 'Research & Patent', to: '/research' }],
    };
  }

  if (/strongest|best project|top project|projects/i.test(q)) {
    return {
      answer: "Manya's strongest quantitatively evidenced work spans MSTAF-2D (93.59% accuracy, 0.970 macro ROC-AUC, ICDAM-2026 Best Paper Award), Lifeline (reducing simulated ambulance bed-miss rate from 4.43% to 0.00% across 50 hospitals), and IntelliView Orchestrator (built while leading 110+ interns and resolving 138+ GitHub issues at Uptoskills).",
      links: [{ label: 'Research & Patent', to: '/research' }, { label: 'All Projects', to: '/projects' }],
    };
  }

  if (/who is manya|about manya|background|summary|profile|bio|overview/i.test(q)) {
    return {
      answer: "Manya Babbar is a B.E. (Hons.) CSE (AI & ML) undergraduate at Chandigarh University (CGPA 8.05/10, expected May 2029, in association with IBM). Her work spans the ICDAM-2026 Best Paper Award study MSTAF-2D, a published Indian patent, the 0.00% bed-miss Lifeline dispatch system, and leading 110+ interns at Uptoskills.",
      links: [{ label: 'Research & Patent', to: '/research' }, { label: 'All Projects', to: '/projects' }, { label: 'Contact', to: '/contact' }],
    };
  }

  return {
    answer: "That specific detail isn't in Manya's verified profile, so you can ask her directly via the Contact page—or ask about her MSTAF-2D research, Lifeline, IntelliView Orchestrator, ECSOC'26, Appen evaluation work, certifications, or technical skills.",
    links: [{ label: 'Contact', to: '/contact' }, { label: 'Research & Patent', to: '/research' }, { label: 'All Projects', to: '/projects' }],
  };
}

