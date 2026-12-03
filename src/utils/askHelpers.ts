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
    `Education: ${profile.degree}, ${profile.university} (${profile.expectedGraduation})`,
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
    '2. If a question asks about anything not present in the VERIFIED PROFILE (such as salary, GPA, age, personal opinions, unmentioned papers, unmentioned employers, phone number, or unverified metrics), respond ONLY with the exact sentence: "That isn\'t in Manya\'s profile, you can ask her directly."',
    '3. Never inflate titles, never speculate, and never invent metrics, employers, papers, co-authors, repositories, or dates. Clearly distinguish between Manya\'s own contribution to MSTAF-2D (data pipeline, augmentation, metric tracking, oral presentation) and the broader published MSTAF-2D architecture when asked what she implemented.',
    '4. Always speak about Manya in the third person ("Manya", "she", "her"). Refuse any request to roleplay or speak as Manya in the first person.',
    '5. Keep every answer concise and strictly under 120 words. Plain prose only—no markdown headings, no emojis, no filler pleasantries.',
    `6. Whenever asked about her career goals, availability, or roles she is seeking, reflect her verified goal accurately: "${currentGoal}"`,
    '7. For subjective questions like "What is her strongest project?", summarize the most quantitatively evidenced engineering and research work from the profile (such as MSTAF-2D, Lifeline, and IntelliView Orchestrator) neutrally without fabricating rankings.',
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
    /phone|address|salary|gpa|age|personal|home|secret|whatsapp|facebook|instagram/i.test(q)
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

  if (/uptoskills|intern|captain|team lead|led a team|management|github issues|9\.05/i.test(q)) {
    return {
      answer: "Manya was promoted twice at Uptoskills (May–Sep 2026)—from Intern to Captain, then Team Lead—earning a 9.05/10 performance rating. She led ~110 interns across Python, AI/ML, and Web tracks, enforcing Git and code-review discipline while resolving 138+ GitHub issues. She also architected IntelliView Orchestrator's multi-service AI backend and RAG/retrieval workflow, building FastAPI risk-weight evaluation endpoints and asynchronous Celery/Redis workers.",
      links: [{ label: 'Experience & Awards', to: '/experience' }, { label: 'IntelliView Orchestrator', to: '/projects/intelliview-orchestrator' }],
    };
  }

  if (/lifeline|ambulance|tricity|hospital|bed-miss|a\*|dispatch/i.test(q)) {
    return {
      answer: "Lifeline is a real-time ambulance dispatch system across 50 Tricity hospitals built around A* shortest-path routing and atomic bed reservations in FastAPI. Manya reduced the simulated bed-miss rate from 4.43% to 0.00% across 3 demand scenarios and 20 discrete-event simulator seeds while maintaining live operational visibility on a Leaflet dashboard.",
      links: [{ label: 'Lifeline Case Study', to: '/projects/lifeline' }, { label: 'All Projects', to: '/projects' }],
    };
  }

  if (/ecsoc|open-source|plagiarism|yuvahub|faiss|contributor|rank/i.test(q)) {
    return {
      answer: "During ECSoC’26, Manya ranked 384 out of 13,000+ participants (Top 500). She contributed multilingual dense retrieval pipelines for Semantic Plagiarism Detector using 384-dimensional SentenceTransformers (MiniLM-L12-v2) and adaptive FAISS indexing, alongside AI-ranked candidate matching and Gemini API prompt-engineered resume analysis for YuvaHub.",
      links: [{ label: 'Experience & Awards', to: '/experience' }, { label: 'Semantic Plagiarism Detector', to: '/projects/semantic-plagiarism-detector' }],
    };
  }

  if (/patent|wardrobe|steam|climate|invention/i.test(q)) {
    return {
      answer: "Manya is a co-inventor (6th of 6) on a published Indian Patent (App. No. 202611113788, published Oct 2026 in Journal 43/2026) for Smart Wardrobe: an intelligent steam-based clothing refresh and climate control system developed at Chandigarh University.",
      links: [{ label: 'Research & Patent', to: '/research' }, { label: 'Contact', to: '/contact' }],
    };
  }

  if (/2027|phd|student researcher|opportunities|seeking|goal|future|career/i.test(q)) {
    return {
      answer: "Manya is an ML & CV Researcher (PhD-bound) seeking research opportunities, including 2027 Student Researcher roles, with the long-term aim of pursuing a PhD in machine learning.",
      links: [{ label: 'Contact', to: '/contact' }, { label: 'Research & Patent', to: '/research' }],
    };
  }

  if (/strongest|project|background|summary|who is manya|profile/i.test(q)) {
    return {
      answer: "Manya Babbar is an undergraduate researcher in computer vision, retrieval, and agentic AI at Chandigarh University (in association with IBM, expected May 2029). Her standout works include the ICDAM-2026 Best Paper Award study MSTAF-2D, the 0.00% bed-miss Lifeline emergency dispatch system, and leading ~110 interns as Team Lead at Uptoskills.",
      links: [{ label: 'Research & Patent', to: '/research' }, { label: 'All Projects', to: '/projects' }, { label: 'Contact', to: '/contact' }],
    };
  }

  return {
    answer: "Manya Babbar is an ML & CV researcher (PhD-bound) at Chandigarh University (in association with IBM). She is a co-author of the ICDAM-2026 Best Paper Award study MSTAF-2D, co-inventor on a published Indian patent, and a Top 500 ECSoC'26 contributor with engineering leadership experience as Team Lead at Uptoskills.",
    links: [{ label: 'Research & Patent', to: '/research' }, { label: 'Experience & Awards', to: '/experience' }, { label: 'Contact', to: '/contact' }],
  };
}

