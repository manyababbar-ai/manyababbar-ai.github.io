/**
 * Single source of truth for Manya Babbar's portfolio content.
 * Edit this file to update text, metrics, research, technical deep-dive,
 * projects, experience, certifications, skills, and Ask-page data.
 */

export const currentGoal =
  'Seeking AI/ML Research and AI Engineering opportunities across computer vision, RAG, agentic AI, and scalable backend systems toward a future PhD.';

export const currentGoalFooter = 'AI/ML Researcher & AI Engineer';

export interface KeyStat {
  value: string;
  label: string;
  detail: string;
  to: string;
}

export interface ResearchMetricRow {
  metric: string;
  value: string;
  notes: string;
}

export interface DeepDiveFormula {
  latex: string;
  caption: string;
}

export interface DeepDiveSection {
  id: string;
  title: string;
  paragraphs?: string[];
  formulas?: DeepDiveFormula[];
  trailingParagraph?: string;
  plainTextForAsk: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export type ProjectCategory = 'Agentic & Retrieval' | 'Systems & ML' | 'Computer Vision';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  period: string;
  role: string;
  highlightMetric: string;
  problem: string;
  approach: string;
  result: string;
  stack: string[];
  /** Fill with a repository URL to show a "View repository" button on the case study page. */
  repoUrl?: string;
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  progression?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  relatedProjectSlugs?: string[];
  actionLink?: { label: string; to: string };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  detail?: string;
}

export interface LeadershipAwardItem {
  title: string;
  context: string;
  period?: string;
}

export interface RelatedRoute {
  label: string;
  to: string;
}

export const portfolioContent = {
  currentGoal,
  currentGoalFooter,

  profile: {
    name: 'Manya Babbar',
    positioning: 'Undergraduate researcher in computer vision, retrieval and agentic AI',
    badge: 'Best Paper Award, ICDAM-2026 (Springer)',
    location: 'Kharar, Punjab, India',
    email: 'manyababbar349@gmail.com',
    /**
     * Kept segmented and rendered solely as a tel: link on the Contact page
     * (never in footer, meta tags, JSON-LD, or AI profile context).
     */
    contactDialSegments: [43, 57, 49, 32, 54, 50, 56, 51, 48, 52, 49, 50, 52, 55] as readonly number[],
    linkedinUrl: 'https://www.linkedin.com/in/manya-babbar-618478382',
    linkedinDisplay: 'linkedin.com/in/manya-babbar-618478382',
    githubUrl: 'https://github.com/manyababbar-ai',
    githubDisplay: 'github.com/manyababbar-ai',
    scholarUrl: 'https://scholar.google.com/citations?hl=en&user=keYRjfUAAAAJ',
    scholarDisplay: 'scholar.google.com/citations?hl=en&user=keYRjfUAAAAJ',
    cvUrl: '/Manya_Babbar_CV.pdf',
    portraitUrl: '/manya.jpg',
    portraitAlt: 'Portrait of Manya Babbar',
    degree: 'B.E. (Hons.) CSE (AI & ML)',
    university: 'Chandigarh University',
    cgpa: '8.05 / 10',
    expectedGraduation: 'Expected May 2029 (in association with IBM)',
    relevantCoursework:
      'Machine Learning, Generative AI, Data Structures & Algorithms, Linear Algebra, Probability & Statistics, Calculus, OOP (Java), DBMS, Computer Organization & Architecture',
    degreeAffiliation:
      'B.E. (Hons.) CSE (AI & ML), in association with IBM · Chandigarh University, Punjab · CGPA: 8.05 / 10 · Expected May 2029',
    researchInterests: [
      'Computer Vision',
      'Multimodal Learning',
      'Agentic AI & Retrieval',
      'LLM Evaluation',
    ],
    spokenLanguages: ['English', 'Hindi (native)', 'Punjabi (native)'],
    currentGoal,
    summary: `B.E. (Hons.) CSE (AI & ML) undergraduate at Chandigarh University (CGPA 8.05/10, expected May 2029, in association with IBM) specializing in Computer Vision, Retrieval-Augmented Generation (RAG), Agentic AI, and scalable Python backend systems. Co-author and oral presenter of an ICDAM-2026 Best Paper Award study (Springer), co-inventor on a published Indian patent, and former Team Lead for 110+ engineering interns. ${currentGoal}`,
    shortIntro: `B.E. (Hons.) CSE (AI & ML) undergraduate at Chandigarh University combining reproducible computer vision and retrieval experiments with scalable Python backend systems. Co-author and oral presenter of an ICDAM-2026 Best Paper Award study (Springer), co-inventor on a published Indian patent, and former Team Lead for 110+ engineering interns. ${currentGoal}`,
  },

  homeStats: [
    {
      value: '93.59%',
      label: 'Accuracy on MSTAF-2D',
      detail: '0.970 macro ROC-AUC on 6,400 3-class MRI slices across 11 baselines.',
      to: '/research',
    },
    {
      value: '0.00%',
      label: 'Lifeline Bed-Miss Rate',
      detail: 'Reduced from 4.43% via A* routing and atomic reservations across 50 hospitals.',
      to: '/projects/lifeline',
    },
    {
      value: '110+',
      label: 'Interns Led at Uptoskills',
      detail: 'Resolved 138+ GitHub issues as Team Lead; maintained a 9.05/10 rating.',
      to: '/experience',
    },
    {
      value: 'Published',
      label: 'Indian Patent · App. No. 202611113788',
      detail: 'Smart Wardrobe: Intelligent Steam-Based Clothing Refresh & Climate Control System.',
      to: '/research',
    },
  ] as KeyStat[],

  homeSectionCards: [
    {
      eyebrow: 'Research & Patent',
      title: 'MSTAF-2D & Published Patent',
      description:
        'Hybrid CNN–Vision Transformer with Anatomical Attention Fusion for early Alzheimer’s MRI detection, plus a published Indian patent.',
      linkLabel: 'Read research case study',
      to: '/research',
    },
    {
      eyebrow: 'Engineering Case Studies',
      title: 'Six Systems & ML Projects',
      description:
        'From agentic RAG orchestration and A* hospital dispatch to multilingual FAISS retrieval and real-time computer vision.',
      linkLabel: 'Explore all projects',
      to: '/projects',
    },
    {
      eyebrow: 'Verified Profile Q&A',
      title: 'Ask About My Work',
      description:
        'Ask focused questions grounded strictly in my verified profile covering research contributions, architecture details, and leadership scope.',
      linkLabel: 'Open Ask page',
      to: '/ask',
    },
  ],

  research: {
    id: 'mstaf-2d',
    title: 'MSTAF-2D',
    subtitle:
      'Hybrid CNN–Vision Transformer with Anatomical Attention Fusion for Early Alzheimer’s Detection',
    period: 'Dec 2025 – Jun 2026',
    venue: 'ICDAM-2026 (Springer)',
    award: 'Best Paper Award',
    publicationStatus: 'Accepted for publication by Springer',
    authorship: 'Co-author (3rd author) and oral presenter',
    /** Fill with the published paper URL to display the optional "Read paper" button. */
    paperUrl: '',
    problem:
      'Early Alzheimer’s detection from 2D brain MRI slices requires capturing both subtle local structural abnormalities and broader inter-regional spatial relationships across the scan. Pure convolutional networks excel at local texture and edge patterns but have limited global receptive fields, while standard Vision Transformers capture long-range context at the expense of fine local inductive bias—making disciplined evaluation and fusion critical on moderate medical imaging datasets.',
    approach:
      'MSTAF-2D pairs a convolutional neural network branch for local spatial feature extraction with a Vision Transformer branch for global contextual modeling across 2D MRI slices. An Anatomical Attention Fusion module combines the dual-branch representations before final 3-class classification. To evaluate reliably across 11 competing baselines, the experimental workflow uses a reproducible MRI preprocessing pipeline, training-time augmentation, a class-stratified 80/20 train/validation split, and systematic validation metric tracking.',
    resultsSummary:
      'Evaluated on a 3-class MRI dataset of 6,400 slices using a class-stratified 80/20 train/validation split (5,120 / 1,280), MSTAF-2D achieved 93.59% classification accuracy, 0.970 macro one-vs-rest ROC-AUC, and 0.901 MCC on the held-out 1,280-slice validation set, outperforming all 11 benchmark baselines.',
    resultsTable: [
      {
        metric: 'Classification Accuracy',
        value: '93.59%',
        notes: '3-class early Alzheimer’s MRI classification (1,280-slice validation set)',
      },
      {
        metric: 'Macro ROC-AUC',
        value: '0.970',
        notes: 'Macro one-vs-rest ROC-AUC across CN, MCI and AD classes',
      },
      {
        metric: 'Dataset Size',
        value: '6,400 slices',
        notes: 'Class-stratified 80/20 train/validation split (5,120 / 1,280)',
      },
      {
        metric: 'Baselines Outperformed',
        value: '11 baselines',
        notes: 'Benchmarked on the same validation split',
      },
    ] as ResearchMetricRow[],
    myContribution: [
      'Engineered end-to-end MRI preprocessing (224x224 bilinear resizing, ImageNet normalization, class-stratified 80/20 train/validation split of 5,120 / 1,280 slices) and training-time augmentation pipelines.',
      'Executed ablation studies and tracked validation metrics (accuracy, per-class precision/recall/F1, macro one-vs-rest ROC-AUC, and MCC) across 11 baselines.',
      'Implemented multi-scale CNN pyramids, anatomical self-attention, ViT encoders, supervised contrastive loss, and focal loss; contributed to literature synthesis and manuscript proofing.',
      'Orally presented the work at ICDAM-2026, winning the Best Paper Award (accepted for publication by Springer).',
    ],
    technicalDeepDiveNote:
      'This section explains the published architecture. My own contribution is listed above.',
    technicalDeepDive: [
      {
        id: 'why-hybrid',
        title: 'Why a hybrid?',
        paragraphs: [
          'CNNs give locality and translation equivariance, suited to small focal changes such as hippocampal atrophy, but their receptive field is bounded by kernel size and depth. Vision Transformers have a global receptive field through self-attention but lack these inductive biases and are data-hungry on moderate medical datasets. MSTAF-2D fuses both.',
        ],
        plainTextForAsk:
          'Why a hybrid: CNNs provide locality and translation equivariance suited to small focal changes like hippocampal atrophy, but have bounded receptive fields. Vision Transformers provide a global receptive field via self-attention but lack these inductive biases and are data-hungry on moderate medical datasets. MSTAF-2D fuses both.',
      },
      {
        id: 'cnn-pyramid',
        title: 'CNN pyramid',
        formulas: [
          {
            latex:
              'y_{o,i,j} = \\sum_{c=1}^{C_{\\mathrm{in}}} \\sum_{u,v} w_{o,c,u,v}\\, x_{c,\\,i+u,\\,j+v} + b_o',
            caption:
              '2D convolution computes each output activation from weighted local neighborhoods across input channels.',
          },
          {
            latex:
              'f_k = \\mathrm{ReLU}\\!\\Big(\\mathrm{BN}\\big(\\mathrm{Conv}_{3\\times 3}(\\mathrm{Drop}_{0.3}(\\mathrm{BN}(\\mathrm{Conv}_{3\\times 3}(f_{k-1}))))\\big)\\Big) + S_k(f_{k-1})',
            caption:
              'Shortcuts let gradients flow and each block learns a refinement of its input.',
          },
        ],
        paragraphs: [
          'Stem: 7x7 conv (stride 2, 32 filters), BN, ReLU, 3x3 max-pool (stride 2) gives 32x56x56. Each residual block uses an identity or 1x1 projection shortcut S_k, progressing through channel widths 64, 128, 256, and 512 to a deepest feature map of 512x7x7.',
        ],
        plainTextForAsk:
          'CNN pyramid: stem has 7x7 conv (stride 2, 32 filters), BN, ReLU, and 3x3 max-pool (stride 2) yielding 32x56x56. Residual blocks apply two 3x3 convolutions with BN and 0.3 dropout plus an identity or 1x1 projection shortcut S_k, across channel widths 64, 128, 256, 512 down to a deepest 512x7x7 map.',
      },
      {
        id: 'anatomical-region-attention',
        title: 'Anatomical Region Attention',
        formulas: [
          {
            latex: 'Q = W_Q * f_k, \\quad K = W_K * f_k, \\quad V = W_V * f_k',
            caption:
              '1x1 convolutions project feature maps into query, key, and value tensors, with W_Q and W_K mapping C_k to C_k/8 channels.',
          },
          {
            latex:
              'A = \\mathrm{softmax}\\!\\left(\\frac{Q^\\top K}{\\sqrt{d}}\\right) \\in \\mathbb{R}^{N_k \\times N_k}, \\quad \\hat{f}_k = \\gamma_k (V A) + f_k',
            caption:
              'Gamma is a learnable scalar initialised at zero, so the module starts as an identity map and attention opens gradually, which stabilises early training.',
          },
        ],
        trailingParagraph:
          'With N_k = H_k W_k and d = C_k / 8, spatial attention captures long-range anatomical dependencies across locations. Attention is learned from diagnostic labels alone, without region annotations.',
        plainTextForAsk:
          'Anatomical Region Attention: 1x1 convolutions compute Q, K, V from feature map f_k (W_Q and W_K project C_k to C_k/8 channels). With N_k = H_k*W_k and d = C_k/8, A = softmax(Q^T K / sqrt(d)) and output f_hat_k = gamma_k*(V*A) + f_k. Learnable scalar gamma_k starts at zero so the module begins as an identity map and opens gradually, stabilising early training. Attention is learned from diagnostic labels alone without region annotations.',
      },
      {
        id: 'vit-branch',
        title: 'Vision Transformer branch',
        paragraphs: [
          'A 4x4 strided convolution turns the 512x7x7 map into patch tokens in R^512, a learnable CLS token is prepended, then four Transformer encoder layers (8 heads, feed-forward width 2048, GELU, dropout 0.1) process the sequence.',
        ],
        formulas: [
          {
            latex:
              '\\mathrm{head}_h = \\mathrm{softmax}\\!\\left(\\frac{Q_h K_h^\\top}{\\sqrt{d_h}}\\right) V_h, \\quad d_h = 64, \\qquad \\mathrm{MSA}(Z) = [\\mathrm{head}_1;\\dots;\\mathrm{head}_8] W_O',
            caption: 'The CLS output summarises global relations between regions.',
          },
        ],
        plainTextForAsk:
          'Vision Transformer branch: a 4x4 strided convolution converts the 512x7x7 map into patch tokens in R^512, prepends a learnable CLS token, and applies 4 Transformer encoder layers (8 heads, d_h = 64, FFN width 2048, GELU, dropout 0.1). The CLS output summarises global relations between regions.',
      },
      {
        id: 'fusion-heads',
        title: 'Fusion and heads',
        formulas: [
          {
            latex:
              'v_{\\mathrm{CNN}} = \\mathrm{GAP}(\\hat{f}_4) \\in \\mathbb{R}^{512}, \\qquad h = [v_{\\mathrm{CNN}};\\, v_{\\mathrm{ViT}}] \\in \\mathbb{R}^{1024}',
            caption:
              'Global average pooling compresses the deepest CNN feature map before concatenation with the Vision Transformer CLS token.',
          },
        ],
        trailingParagraph:
          'Two fully connected layers (1024 to 512 to 512) produce embedding e, feeding three heads: softmax classification, an auxiliary uncertainty head, and an L2-normalised 128-d projection z for contrastive training.',
        plainTextForAsk:
          'Fusion and heads: global average pooling of f_hat_4 produces v_CNN in R^512, concatenated with v_ViT into h in R^1024. Two FC layers (1024 to 512 to 512) form embedding e feeding three heads: softmax classification, an auxiliary uncertainty head, and an L2-normalised 128-d projection z for contrastive training.',
      },
      {
        id: 'training-objective',
        title: 'Training objective',
        formulas: [
          {
            latex:
              '\\mathcal{L}_{\\mathrm{FL}} = -\\frac{1}{N}\\sum_{i=1}^{N} (1-\\hat{p}_{i,y_i})^{\\gamma} \\log \\hat{p}_{i,y_i}, \\quad \\gamma = 2',
            caption:
              'Down-weights easy examples; classes are imbalanced at roughly 3.3 : 2.3 : 1.',
          },
          {
            latex:
              '\\mathcal{L}_{\\mathrm{SupCon}} = -\\sum_i \\frac{1}{|P(i)|}\\sum_{p\\in P(i)} \\log \\frac{\\exp(z_i \\cdot z_p / \\tau)}{\\sum_{a\\in A(i)}\\exp(z_i \\cdot z_a / \\tau)}, \\quad \\tau = 0.07',
            caption:
              'Pulls same-class embeddings together and pushes other classes apart, helping the MCI/CN boundary.',
          },
          {
            latex:
              '\\mathcal{L} = \\mathcal{L}_{\\mathrm{FL}} + 0.5\\,\\mathcal{L}_{\\mathrm{SupCon}} + 0.1\\,\\mathcal{L}_{\\mathrm{unc}}',
            caption:
              'Total loss combines focal classification, supervised contrastive separation, and auxiliary uncertainty regularisation.',
          },
        ],
        trailingParagraph:
          'Optimiser: AdamW (lr 1e-4, weight decay 1e-5), cosine annealing with warm restarts, gradient clipping 1.0, batch size 32, early stopping with patience 15.',
        plainTextForAsk:
          'Training objective: focal loss (gamma = 2) for ~3.3:2.3:1 class imbalance, supervised contrastive loss (tau = 0.07) to sharpen the MCI/CN boundary, and auxiliary uncertainty loss: L = L_FL + 0.5*L_SupCon + 0.1*L_unc. Optimised with AdamW (lr 1e-4, weight decay 1e-5), cosine annealing with warm restarts, gradient clipping 1.0, batch size 32, and early stopping with patience 15.',
      },
      {
        id: 'evaluation',
        title: 'Evaluation',
        paragraphs: [
          'Held-out 1,280-slice validation set: accuracy 93.59%, macro one-vs-rest ROC-AUC 0.970, MCC 0.901.',
        ],
        plainTextForAsk:
          'Evaluation on the held-out 1,280-slice validation set: accuracy 93.59%, macro one-vs-rest ROC-AUC 0.970, MCC 0.901.',
      },
    ] as DeepDiveSection[],
    plainEnglishSummary:
      'Detecting early signs of Alzheimer’s on brain scans requires spotting both tiny local tissue changes and how different brain regions relate to one another. Our study combined two complementary architectures, one focused on fine local detail (a CNN) and one focused on whole-image context (a Vision Transformer), using an attention fusion mechanism. I engineered the end-to-end MRI preprocessing and validation pipelines, executed ablation studies, and orally presented the work at ICDAM-2026, where it received the Best Paper Award.',
  },

  patent: {
    title: 'Smart Wardrobe: Intelligent Steam-Based Clothing Refresh and Climate Control System',
    role: 'Co-inventor (6th of 6)',
    institution: 'Chandigarh University',
    applicationNumber: '202611113788',
    filedDate: '23 Sep 2026',
    publishedDate: '23 Oct 2026 (Journal 43/2026)',
    status: 'Awaiting examination',
  },

  projects: [
    {
      slug: 'intelliview-orchestrator',
      title: 'IntelliView Orchestrator',
      tagline: 'Agentic RAG workflow, FastAPI risk-weight evaluation, and automated load validation.',
      category: 'Agentic & Retrieval',
      period: 'May – Sep 2026',
      role: 'Team Lead, Python Developer Intern (Uptoskills)',
      highlightMetric: '138+ GitHub issues resolved across 110+ interns',
      problem:
        'Coordinating multi-stage retrieval, automated risk-weight evaluation, and multi-service Docker deployments across a large engineering cohort requires reliable API boundaries, reproducible retrieval behavior, and automated quality gates before code reaches production.',
      approach:
        'Built RAG retrieval pipelines and FastAPI risk-weight evaluation endpoints backed by CrewAI orchestration, Celery task queues, Redis, PostgreSQL, and Docker, validated with automated Pytest and Locust suites. Diagnosed a multi-service Docker Compose failure (Celery broker misconfiguration) via container logs and env precedence, restoring a 12+ service stack while coordinating code reviews across 110+ interns.',
      result:
        'Earned two promotions (Intern to Captain to Team Lead), resolved 138+ GitHub issues, restored the 12+ service Docker stack, and maintained a 9.05/10 performance rating across the May–Sep 2026 internship.',
      stack: ['Python', 'FastAPI', 'CrewAI', 'Celery', 'Redis', 'PostgreSQL', 'Docker', 'Pytest', 'Locust', 'RAG'],
      repoUrl: 'https://github.com/rajat-wyrm/intelliview-orchestrator',
      links: [
        { label: 'GitHub Profile', href: 'https://github.com/manyababbar-ai', external: true },
        { label: 'View repository', href: 'https://github.com/rajat-wyrm/intelliview-orchestrator', external: true },
        { label: 'Uptoskills Experience', href: '/experience', external: false },
      ],
    },
    {
      slug: 'lifeline',
      title: 'Lifeline',
      tagline: 'Real-time ambulance dispatch across 50 Tricity hospitals with A* routing and atomic bed reservations.',
      category: 'Systems & ML',
      period: 'Oct 2026 – Present',
      role: 'Project Lead',
      highlightMetric: '0.00% simulated bed-miss rate (down from 4.43%)',
      problem:
        'When multiple ambulances dispatch concurrently toward nearby hospitals, naive nearest-hospital routing causes race conditions where an ambulance arrives only to find the target bed already occupied, resulting in avoidable bed-miss diversions.',
      approach:
        'Modeled real-time ambulance dispatch across 50 hospitals as an A* shortest-path search problem paired with atomic bed reservations in a FastAPI backend and a live Leaflet operational dashboard. Built a discrete-event simulator spanning 3 demand scenarios and 20 random seeds to stress-test concurrency and routing under load.',
      result:
        'Reduced the simulated bed-miss rate from 4.43% to 0.00% across all 3 scenarios and 20 simulator seeds while maintaining live dispatch visibility across 50 hospitals.',
      stack: ['Python', 'FastAPI', 'A* Search', 'Leaflet', 'Discrete-Event Simulation'],
      repoUrl: 'https://github.com/manyababbar-ai/lifeline_core_project',
      links: [
        { label: 'GitHub Profile', href: 'https://github.com/manyababbar-ai', external: true },
        { label: 'View repository', href: 'https://github.com/manyababbar-ai/lifeline_core_project', external: true },
      ],
    },
    {
      slug: 'semantic-plagiarism-detector',
      title: 'Semantic Plagiarism Detector',
      tagline: 'Multilingual dense retrieval and adaptive FAISS indexing for semantic overlap detection.',
      category: 'Agentic & Retrieval',
      period: 'Jul – Aug 2026',
      role: 'Open-Source Contributor (ECSOC’26)',
      highlightMetric: '384-dim multilingual embeddings with adaptive FAISS',
      problem:
        'Surface string-matching misses paraphrased or cross-lingual overlap, while brute-force vector comparisons fail to scale cleanly as document collections grow.',
      approach:
        'Engineered a semantic similarity and dense retrieval pipeline using 384-D multilingual Sentence Transformers (MiniLM-L12-v2), adaptive FAISS indexing switching between IndexFlatIP and IndexIVFFlat based on corpus scale, and cosine similarity scoring.',
      result:
        'Delivered scalable multilingual semantic retrieval during ECSOC’26, ranking 384/13,000+ (Top 500).',
      stack: ['Python', 'SentenceTransformers (MiniLM-L12-v2)', 'FAISS', 'IndexFlatIP', 'IndexIVFFlat', 'Cosine Similarity'],
      repoUrl: 'https://github.com/Ganesh-403/semantic-plagiarism-detector',
      links: [
        { label: 'GitHub Profile', href: 'https://github.com/manyababbar-ai', external: true },
        { label: 'View repository', href: 'https://github.com/Ganesh-403/semantic-plagiarism-detector', external: true },
        { label: 'ECSOC’26 Experience', href: '/experience', external: false },
      ],
    },
    {
      slug: 'yuvahub-matching',
      title: 'YuvaHub Matching',
      tagline: 'AI-ranked candidate matching and Gemini API prompt-engineered resume and ATS analysis.',
      category: 'Agentic & Retrieval',
      period: 'Jul – Aug 2026',
      role: 'Open-Source Contributor (ECSOC’26)',
      highlightMetric: 'Ranked 384/13,000+ (Top 500) in ECSOC’26',
      problem:
        'Early-career candidates and recruiters often struggle to map unstructured resumes cleanly against role requirements, leading to poor ranking signals and opaque ATS feedback.',
      approach:
        'Developed AI-ranked matching workflows and Gemini API prompt-engineered resume/ATS evaluation pipelines integrated into a full-stack React, Node.js, and MongoDB application.',
      result:
        'Shipped structured matching and resume evaluation features during ECSOC’26, contributing to a 384/13,000+ (Top 500) contributor rank.',
      stack: ['React', 'Node.js', 'MongoDB', 'Gemini API', 'Prompt Engineering'],
      repoUrl: 'https://github.com/uditt490-pixel/YuvaHub',
      links: [
        { label: 'GitHub Profile', href: 'https://github.com/manyababbar-ai', external: true },
        { label: 'View repository', href: 'https://github.com/uditt490-pixel/YuvaHub', external: true },
        { label: 'ECSOC’26 Experience', href: '/experience', external: false },
      ],
    },
    {
      slug: 'hazardous-asteroid-prediction',
      title: 'Hazardous Asteroid Prediction System',
      tagline: 'End-to-end binary classification pipeline on NASA Near-Earth Object data.',
      category: 'Systems & ML',
      period: '2025',
      role: 'ML Developer',
      highlightMetric: 'End-to-end NASA Near-Earth Object classification pipeline',
      problem:
        'Classifying potentially hazardous near-Earth objects from raw orbital telemetry requires clean feature preprocessing, disciplined train/validation splitting, and reproducible evaluation.',
      approach:
        'Built an end-to-end binary classification pipeline in Python, scikit-learn, and Pandas on NASA Near-Earth Object data covering preprocessing, feature engineering, model comparison, and evaluation.',
      result:
        'Delivered a clean, reproducible tabular ML pipeline demonstrating foundational statistical modeling, model comparison, and evaluation discipline.',
      stack: ['Python', 'scikit-learn', 'Pandas', 'NASA Near-Earth Object Data'],
      repoUrl: 'https://github.com/manyababbar-ai/Astrosentinel',
      links: [
        { label: 'GitHub Profile', href: 'https://github.com/manyababbar-ai', external: true },
        { label: 'View repository', href: 'https://github.com/manyababbar-ai/Astrosentinel', external: true },
      ],
    },
    {
      slug: 'hand-gesture-snake-game',
      title: 'Hand Gesture-Controlled Snake Game',
      tagline: 'Real-time webcam hand-landmark tracking and gesture classification at 30+ FPS.',
      category: 'Computer Vision',
      period: '2025',
      role: 'Computer Vision Developer',
      highlightMetric: '30+ FPS real-time hand tracking',
      problem:
        'Interactive vision-controlled applications degrade immediately if landmark detection latency drops frame rates or produces jittery directional inputs.',
      approach:
        'Engineered real-time webcam hand-landmark tracking and gesture classification using Python, OpenCV, and MediaPipe, tuning the frame-processing loop to maintain smooth interactive responsiveness.',
      result:
        'Achieved responsive real-time hand-gesture control running reliably at 30+ FPS.',
      stack: ['Python', 'OpenCV', 'MediaPipe'],
      repoUrl: '',
      links: [
        { label: 'GitHub Profile', href: 'https://github.com/manyababbar-ai', external: true },
      ],
    },
  ] as ProjectCaseStudy[],

  experience: [
    {
      id: 'uptoskills',
      organization: 'Uptoskills',
      role: 'Team Lead, Python Developer Intern',
      period: 'May 2026 – Sep 2026',
      progression: 'Earned two promotions (Intern to Captain to Team Lead) · 9.05/10 Rating',
      summary:
        'Led 110+ interns across Python, AI/ML, and Full-Stack tracks while building RAG retrieval pipelines, FastAPI endpoints, and multi-service Docker infrastructure for IntelliView Orchestrator.',
      highlights: [
        'Earned two promotions (Intern to Captain to Team Lead) to lead 110+ interns across Python, AI/ML, and Full-Stack tracks, coordinating code reviews, resolving 138+ GitHub issues, and maintaining a 9.05/10 performance rating.',
        'Built RAG retrieval pipelines and FastAPI risk-weight evaluation endpoints for IntelliView Orchestrator (FastAPI, Celery, Redis, PostgreSQL, Docker) validated with automated Pytest and Locust suites.',
        'Diagnosed a multi-service Docker Compose failure (Celery broker misconfiguration) via container logs and env precedence, restoring a 12+ service stack and enforcing CI/Git workflows.',
      ],
      stack: ['Python', 'FastAPI', 'CrewAI', 'Celery', 'Redis', 'PostgreSQL', 'Docker', 'Pytest', 'Locust'],
      relatedProjectSlugs: ['intelliview-orchestrator'],
    },
    {
      id: 'ecsoc-26',
      organization: 'ECSOC’26 (Elite Coders Summer of Code)',
      role: 'Open-Source Contributor',
      period: 'Jul 2026 – Aug 2026',
      progression: 'Ranked 384/13,000+ (Top 500)',
      summary:
        'Contributed dense retrieval, vector indexing, and LLM-powered matching pipelines across two open-source repositories.',
      highlights: [
        'Ranked 384/13,000+ (Top 500) by engineering a Semantic Plagiarism Detector retrieval pipeline using 384-D multilingual Sentence Transformers (MiniLM-L12-v2), FAISS indexing (IndexFlatIP, IndexIVFFlat), and cosine similarity.',
        'Developed AI-ranked matching and Gemini API prompt-engineered resume/ATS evaluation workflows for YuvaHub (React, Node.js, MongoDB).',
      ],
      stack: ['Python', 'SentenceTransformers', 'FAISS', 'React', 'Node.js', 'MongoDB', 'Gemini API'],
      relatedProjectSlugs: ['semantic-plagiarism-detector', 'yuvahub-matching'],
    },
    {
      id: 'mstaf-2d-research-team',
      organization: 'MSTAF-2D Research Team',
      role: 'Co-author & Presenter',
      period: 'Dec 2025 – Jun 2026',
      summary:
        'Co-authored and orally presented MSTAF-2D, a hybrid CNN–Vision Transformer study for early Alzheimer’s detection on 2D brain MRI slices.',
      highlights: [
        'Co-authored and orally presented MSTAF-2D at ICDAM-2026 (Best Paper Award, accepted by Springer) for early Alzheimer’s detection, achieving 93.59% accuracy and 0.970 macro ROC-AUC on 6,400 3-class MRI slices across 11 baselines.',
        'Engineered end-to-end MRI preprocessing and validation pipelines; executed ablation studies tracking ROC-AUC, F1, and MCC metrics.',
        'Implemented multi-scale CNN pyramids, anatomical self-attention, ViT encoders, supervised contrastive loss, and focal loss; contributed to literature synthesis and manuscript proofing.',
      ],
      stack: ['PyTorch', 'Vision Transformers', 'CNNs', 'Medical Imaging'],
      actionLink: { label: 'View research', to: '/research' },
    },
    {
      id: 'appen',
      organization: 'Appen',
      role: 'AI Trainer & Evaluator (Freelance)',
      period: 'Dec 2025',
      summary:
        'Evaluated and corrected English-to-Punjabi machine translation and LLM outputs while authoring structured QA rationales and recording speech prompts.',
      highlights: [
        'Evaluated and corrected English-to-Punjabi MT and LLM outputs for fidelity, phrasing, and hallucinations against QA rubrics.',
        'Authored structured error-rationale notes and recorded 150 scripted speech prompts.',
        'Passed all QA benchmarks.',
      ],
      stack: ['LLM Evaluation', 'QA Rubrics', 'English–Punjabi Linguistic QA', 'Speech Data Collection'],
    },
  ] as ExperienceItem[],

  skills: [
    {
      category: 'Research & Analysis',
      items: [
        'Literature Review',
        'Experimental Design',
        'Baseline Benchmarking',
        'Hypothesis Testing',
        'Scientific Writing',
        'Technical Presentation',
        'Collaboration & Peer Review',
      ],
    },
    {
      category: 'Languages & Core CS',
      items: ['Python', 'Java', 'C', 'C++', 'SQL', 'JavaScript', 'Data Structures & Algorithms', 'OOP', 'DBMS', 'REST APIs'],
    },
    {
      category: 'Mathematics & Quantitative Modeling',
      items: [
        'Linear Algebra',
        'Probability & Statistics',
        'Calculus & Optimization',
        'Hypothesis Testing',
        'Quantitative Modeling',
        'Model Evaluation (ROC-AUC, F1, MCC)',
      ],
    },
    {
      category: 'AI/ML & Computer Vision',
      items: [
        'PyTorch',
        'TensorFlow',
        'scikit-learn',
        'CNNs',
        'Vision Transformers (ViT)',
        'Self-Attention',
        'Contrastive Learning',
        'Multimodal AI',
        'OpenCV',
        'MediaPipe',
        'Ablation Studies',
      ],
    },
    {
      category: 'GenAI, RAG & Information Retrieval',
      items: [
        'LLMs',
        'Agentic AI (CrewAI)',
        'RAG',
        'Prompt Engineering',
        'LLM Evaluation',
        'FAISS',
        'Sentence Transformers',
        'Hugging Face',
        'Gemini API',
        'Model Context Protocol (MCP)',
      ],
    },
    {
      category: 'Systems, Testing & Cloud',
      items: [
        'FastAPI',
        'Celery',
        'Redis',
        'PostgreSQL',
        'MongoDB',
        'Docker',
        'Git',
        'Pytest',
        'Locust',
        'Pandas',
        'NumPy',
        'Microsoft Azure',
        'Google Cloud Platform (GCP)',
      ],
    },
    {
      category: 'Communication & Soft Skills',
      items: [
        'Technical Communication',
        'Team Leadership',
        'Cross-Functional Collaboration',
        'Adaptive Problem Solving',
        'Cross-Cultural Mentorship',
        'Time & Project Management',
      ],
    },
  ] as SkillGroup[],

  certifications: [
    {
      name: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate',
      issuer: 'Microsoft',
      detail: 'AI-103 · 910/1000',
    },
    {
      name: 'Microsoft Certified: Azure AI Fundamentals',
      issuer: 'Microsoft',
      detail: 'AI-900 · 858/1000',
    },
    {
      name: 'Microsoft Certified: Azure Fundamentals',
      issuer: 'Microsoft',
      detail: 'AZ-900 · 700/1000',
    },
    {
      name: 'Introduction to Model Context Protocol',
      issuer: 'Anthropic',
    },
    {
      name: 'Designing Scalable RAG Pipelines & Data Science',
      issuer: 'Scaler',
    },
    {
      name: 'Java Fundamentals',
      issuer: 'IBM',
    },
    {
      name: 'Responsible GenAI & Local LLMs',
      issuer: 'LinkedIn Learning',
    },
  ] as CertificationItem[],

  leadershipAndAwards: [
    {
      title: 'Best Paper Award',
      context: 'ICDAM-2026 (Springer) — MSTAF-2D Research Team',
    },
    {
      title: 'Top 500 Open-Source Contributor',
      context: 'ECSOC’26 (Elite Coders Summer of Code) — Ranked 384/13,000+',
    },
    {
      title: 'EY Techathon 6.0',
      context: 'Top 4,000–6,000 of 1,50,000+ participants',
    },
    {
      title: 'Finalist',
      context: 'Tech4SDG Ideathon 2.0',
    },
    {
      title: 'Tekathon 4.0',
      context: 'SIH 2025 Internal Round',
    },
    {
      title: 'NSS Volunteer (Grade A Certificate)',
      context: 'Government of India · High School',
      period: '2023–2025',
    },
    {
      title: '60-Hour Social Internship',
      context: 'Community & Social Impact',
      period: '2026',
    },
  ] as LeadershipAwardItem[],

  ask: {
    disclaimer: "Answers are generated from Manya's verified profile.",
    outOfScopeReply: "That isn't in Manya's profile, you can ask her directly.",
    suggestedQuestions: [
      'Explain the attention mechanism in MSTAF-2D',
      'What did Manya implement in the paper?',
      'Has she led a team?',
      'What is her strongest project?',
      'What research opportunities is she seeking?',
    ],
  },
};

/**
 * Assembles the Contact-page-only telephone string from numeric code segments.
 * Call only inside the Contact page component.
 */
export function resolveContactPhone(): { display: string; href: string } {
  const display = String.fromCharCode(...portfolioContent.profile.contactDialSegments);
  const digits = display.replace(/\s+/g, '');
  return {
    display,
    href: `tel:${digits}`,
  };
}
