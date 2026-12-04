export const PROFILE = {
  name: 'Sriya Reddy',
  identity: 'Computer Science Undergraduate | AI/ML Researcher | Computer Vision Enthusiast',
  headline: 'Exploring Intelligence Through Images, Patterns & Possibilities.',
  supportingIntro:
    'Building intelligent systems through Computer Vision, Deep Learning, Medical Image Analysis and Image Forensics.',
  collegeIntro:
    'Computer Science Undergraduate at Indian Institute of Information Technology Vadodara.',
  positioning:
    'Research experience at IIT Ropar | ICVGIP 2025 Paper Presenter | 99.42% Model Accuracy',
  email: 'sriyareddy2006@gmail.com',
  phone: '+91 6302173626',
  location: 'Hyderabad, Telangana',
  linkedin: {
    label: 'Sriya-reddy1',
    url: 'https://www.linkedin.com/in/sriya-reddy-59983a293/',
  },
  github: {
    label: 'sriya32',
    url: 'https://github.com/sriya32',
  },
  resumePdf: '/assets/Sriya_Reddy_Resume.pdf',
  certificatePdf: '/assets/ICVGIP_AUTHOR_CERTIFICATE_2025.pdf',
  certificateDriveUrl:
    'https://drive.google.com/file/d/1eAZRGVgzxKmuELXZd5CTjocDmLIjBWIq/view?usp=sharing',
};

export const HIGHLIGHTS = [
  {
    id: '01',
    metric: '99.42%',
    title: 'DenseNet201 Accuracy',
    description:
      'Document tampering identification through CNN-based transfer learning.',
    context: 'ICVGIP 2025 & CASIA 2.0 benchmarking',
  },
  {
    id: '02',
    metric: '89%',
    title: 'Few-Shot Classification Accuracy',
    description:
      'Achieved in the experimental medical image classification setting using Prototypical Networks and a Dueling DQN-based adaptive class selection approach.',
    context: 'IIT Ropar experimental ISIC skin-lesion evaluation',
  },
  {
    id: '03',
    metric: '3',
    title: 'CNN Architectures Benchmarked',
    description:
      'ResNet50, InceptionV3 and DenseNet201 for document tampering identification.',
    context: 'Precision, inference latency & deployment cost profiling',
  },
  {
    id: '04',
    metric: '100+',
    title: 'Research Audience',
    description:
      'Presented peer-reviewed research at ICVGIP 2025 to 100+ researchers and practitioners.',
    context: 'IIT Mandi · December 2025',
  },
];

export const ABOUT = {
  heading: 'Beyond the Algorithms',
  paragraphs: [
    'I am a Computer Science undergraduate at the Indian Institute of Information Technology Vadodara, with hands-on research experience in computer vision, deep learning and image forensics.',
    'I have co-authored and presented a research paper at ICVGIP 2025 at IIT Mandi, benchmarking three CNN architectures for document tampering detection and achieving 99.42% accuracy.',
    'I previously conducted research at IIT Ropar on data-efficient medical image analysis using few-shot learning, reinforcement learning and uncertainty quantification.',
    'I am proficient in Python, TensorFlow, PyTorch and full-stack web development.',
    'My professional interests are in research-focused opportunities involving AI, Machine Learning and Computer Vision.',
  ],
  interests: [
    'Computer Vision',
    'Deep Learning',
    'Medical Image Analysis',
    'Image Forensics',
    'Few-Shot Learning',
    'Reinforcement Learning',
    'Vision-Language Models',
  ],
};

export const EDUCATION = {
  institution: 'Indian Institute of Information Technology Vadodara',
  degree: 'Bachelor of Technology in Computer Science',
  duration: 'August 2023 – May 2027',
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Software Engineering',
    'Machine Learning',
    'Artificial Intelligence',
  ],
};

export const RESEARCH_ROPAR = {
  code: 'RESEARCH 01',
  role: 'Research Intern — Medical Image Analysis',
  institution: 'IIT Ropar',
  supervisor: 'Dr. Deepthi R. Bathula',
  duration: 'May 2026 – July 2026',
  problem:
    'Data-efficient medical image classification under low-resource, class-imbalanced clinical regimes where labeled examples per skin-lesion category are scarce and generalization to held-out classes is critical.',
  accuracyHighlight: {
    value: '89%',
    caption: 'Up to 89% classification accuracy in the experimental few-shot setting',
    detail:
      'Achieved by integrating a Dueling Deep Q-Network (DQN) for adaptive class selection with Prototypical Networks on the ISIC skin-lesion dataset.',
  },
  bullets: [
    'Implemented a few-shot medical image classification framework using Prototypical Networks on the ISIC skin-lesion dataset, employing episodic support-query training and Euclidean-distance-based prototype classification.',
    'Developed an uncertainty-aware sample selection pipeline inspired by RADS, leveraging Monte Carlo Dropout and BALD to prioritize informative samples under low-resource and class-imbalanced settings.',
    'Integrated a Dueling Deep Q-Network (DQN) with Prototypical Networks for adaptive class selection, achieving up to 89% classification accuracy in the experimental few-shot setting.',
    'Designed an RL-guided episodic training pipeline combining utility-weighted sample selection with adaptive class selection to improve data-efficient learning and generalization to held-out medical image classes.',
  ],
  workflowSteps: [
    {
      label: 'ISIC Dataset',
      detail: 'Low-resource & class-imbalanced skin-lesion imagery',
    },
    {
      label: 'Episodic Few-Shot Learning',
      detail: 'Support-query episode construction',
    },
    {
      label: 'Prototypical Networks',
      detail: 'Euclidean-distance prototype classification',
    },
    {
      label: 'Uncertainty Estimation',
      detail: 'RADS-inspired informative sample scoring',
    },
    {
      label: 'Monte Carlo Dropout + BALD',
      detail: 'Epistemic uncertainty & utility-weighted selection',
    },
    {
      label: 'Dueling DQN Adaptive Class Selection',
      detail: 'RL-guided adaptive class curriculum',
    },
    {
      label: 'Classification',
      detail: 'Generalization to held-out medical classes (up to 89% experimental accuracy)',
    },
  ],
  concepts: [
    'Prototypical Networks',
    'Few-Shot Learning',
    'ISIC Skin-Lesion Dataset',
    'Episodic Training',
    'Monte Carlo Dropout',
    'BALD',
    'RADS-inspired Sample Selection',
    'Dueling Deep Q-Network',
    'Reinforcement Learning',
    'Uncertainty Quantification',
  ],
};

export const RESEARCH_ICVGIP = {
  code: 'RESEARCH 02',
  role: 'Research Paper Presenter — ICVGIP 2025 Workshop',
  institution: 'IIT Mandi',
  date: 'December 2025',
  conferenceDates: 'December 17–20, 2025',
  conferenceName:
    '16th Indian Conference on Computer Vision, Graphics and Image Processing (ICVGIP 2025)',
  workshopName:
    'Workshop on Handwritten Document Forensics: Challenges, Advances, and Applications',
  paperTitle:
    'Benchmarking Deep Learning Approaches for Splicing Forgery Detection in Document Image Preprocessing Pipelines',
  authors: 'Rishikesh Gopal, P. Sriya Reddy, Abhi Trivedi, Deepika Gupta',
  affiliation: 'IIIT Vadodara',
  problem:
    'Identifying document tampering and splicing artifacts within document image preprocessing pipelines while balancing detection accuracy against inference latency and deployment cost.',
  bullets: [
    'Authored and presented a peer-reviewed paper at ICVGIP 2025 (International Conference on Computer Vision and Image Processing) to an audience of 100+ researchers and practitioners.',
    'Benchmarked three pretrained CNN architectures (ResNet50, InceptionV3, DenseNet201) for document tampering identification via fine-tuning; DenseNet201 achieved 99.42% accuracy, outperforming baselines by up to 3.1%.',
    'Profiled computational trade-offs across all models, balancing precision, inference latency and deployment cost to produce actionable guidelines for real-world forensic adoption.',
  ],
  architectures: [
    {
      name: 'ResNet50',
      paradigm: 'Residual skip-connection backbone',
      roleInStudy: 'Fine-tuned baseline CNN evaluated for precision vs. inference latency trade-offs',
      reportedAccuracy: 'Benchmarked (individual score not reported separately in resume)',
      highlight: false,
    },
    {
      name: 'InceptionV3',
      paradigm: 'Multi-scale factorized convolution backbone',
      roleInStudy: 'Fine-tuned multi-scale CNN evaluated for computational & deployment cost balance',
      reportedAccuracy: 'Benchmarked (individual score not reported separately in resume)',
      highlight: false,
    },
    {
      name: 'DenseNet201',
      paradigm: 'Dense feature-reuse connectivity',
      roleInStudy: 'Top-performing fine-tuned architecture for document tampering identification',
      reportedAccuracy: '99.42% accuracy (outperforming baselines by up to 3.1%)',
      highlight: true,
    },
  ],
  outcomes: [
    '3 pretrained CNN architectures benchmarked',
    '99.42% DenseNet201 accuracy',
    'Up to 3.1% improvement over baselines',
    'Actionable latency vs. deployment guidelines profiled',
  ],
};

export const PROJECTS = [
  {
    id: 'signature-forgery',
    code: 'PROJECT 01',
    title: 'Offline Signature Forgery Detection using Deep Learning',
    duration: 'September 2025 – November 2025',
    domain: 'Biometric & Document Forensics',
    image: '/images/signature-forensics.jpg',
    imageAlt:
      'Editorial illustration of offline signature forensic analysis with calligraphic strokes and calibration vectors on archival paper',
    bullets: [
      'Architected a Siamese Network with Triplet Loss for offline signature authentication, distinguishing genuine from forged samples with high discriminative precision.',
      'Curated a custom corpus of 200+ signature pairs (10 genuine + 10 forged per individual) and augmented to 5,500+ training samples, capturing intra-class variation to boost model reliability.',
      'Validated system integrity across five security metrics: Accuracy, Precision, Recall, ROC-AUC and False Acceptance Rate (FAR), confirming readiness for high-stakes access control scenarios.',
    ],
    datasetFacts: [
      { label: 'Custom Corpus', value: '200+ signature pairs' },
      { label: 'Per Individual', value: '10 genuine + 10 forged' },
      { label: 'Augmented Training Set', value: '5,500+ samples' },
      { label: 'Objective', value: 'Metric-space Triplet Loss' },
    ],
    metricsEvaluated: [
      'Accuracy',
      'Precision',
      'Recall',
      'ROC-AUC',
      'False Acceptance Rate (FAR)',
    ],
    flow: [
      'Signature Samples',
      'Preprocessing',
      'Siamese Network',
      'Triplet Loss',
      'Similarity Learning',
      'Genuine / Forged Classification',
    ],
    note: 'Evaluated across five security metrics; no single numerical accuracy score is reported in the source resume.',
  },
  {
    id: 'image-splicing',
    code: 'PROJECT 02',
    title: 'Image Splicing Forgery Detection using Transfer Learning',
    duration: 'July 2025 – December 2025',
    domain: 'Visual Integrity & Digital Forensics',
    image: '/images/splicing-forensics.jpg',
    imageAlt:
      'Cinematic forensic visualization of layered photographic plates intersected by golden light calibration planes',
    bullets: [
      'Built an image-integrity verification system on the CASIA 2.0 dataset (7,000+ images), enabling binary labeling of pristine vs. tampered visual content.',
      'Fine-tuned three CNN architectures: ResNet50, InceptionV3 and DenseNet201, achieving a peak of 99.42% with DenseNet201, a 3.1% gain over the next-best model.',
      'Reported a full comparative scorecard across five metrics: Accuracy, Precision, Recall, F1-Score and ROC-AUC, surfacing trade-offs between model complexity and generalization on unseen data.',
    ],
    datasetFacts: [
      { label: 'Benchmark Dataset', value: 'CASIA 2.0 (7,000+ images)' },
      { label: 'Task Formulation', value: 'Binary: Pristine vs. Tampered' },
      { label: 'Peak Accuracy', value: '99.42% (DenseNet201)' },
      { label: 'Relative Gain', value: '+3.1% over next-best model' },
    ],
    architectures: ['ResNet50', 'InceptionV3', 'DenseNet201'],
    metricsEvaluated: [
      'Accuracy',
      'Precision',
      'Recall',
      'F1-Score',
      'ROC-AUC',
    ],
    note: 'Independent empirical project on CASIA 2.0 (7,000+ images), distinct from the ICVGIP 2025 workshop paper presentation.',
  },
];

export const TECHNICAL_SKILLS = [
  {
    category: 'Programming Languages',
    subtitle: 'Core computational & systems fluency',
    items: ['Python', 'JavaScript', 'C++'],
  },
  {
    category: 'Frameworks & Libraries',
    subtitle: 'Deep learning, computer vision & full-stack engineering',
    items: ['TensorFlow', 'PyTorch', 'React.js', 'Node.js', 'Express.js', 'OpenCV'],
  },
  {
    category: 'Machine Learning & AI',
    subtitle: 'Model architectures, adaptation & evaluation paradigms',
    items: [
      'Deep Learning',
      'CNNs',
      'RNNs',
      'Transfer Learning',
      'Few-Shot Learning',
      'Vision-Language Models',
      'Model Training & Evaluation',
    ],
  },
  {
    category: 'Computer Vision',
    subtitle: 'Specialized visual intelligence & forensic domains',
    items: [
      'Image Forensics',
      'Signature Verification',
      'Image Classification',
      'Multimodal Learning',
      'Document Forgery Detection',
    ],
  },
  {
    category: 'Databases & Tools',
    subtitle: 'Data management, versioning & scientific typesetting',
    items: ['MySQL', 'Git', 'GitHub', 'LaTeX', 'MATLAB'],
  },
];

export const SOFT_SKILLS = [
  {
    name: 'Research Communication',
    evidence: 'Peer-reviewed presentation at ICVGIP 2025 & IIT Ropar technical synthesis',
  },
  {
    name: 'Analytical Thinking',
    evidence: 'Multi-metric model benchmarking & computational trade-off profiling',
  },
  {
    name: 'Problem Solving',
    evidence: 'Designing uncertainty-aware and RL-guided few-shot pipelines',
  },
  {
    name: 'Leadership',
    evidence: 'PR Lead at StockOps Finance Club & Academics Committee governance',
  },
  {
    name: 'Team Coordination',
    evidence: 'Co-authoring multi-researcher forensic studies & committee operations',
  },
  {
    name: 'Public Relations',
    evidence: 'Campaign strategy reaching 200+ peers per cycle at IIIT Vadodara',
  },
  {
    name: 'Presentation Skills',
    evidence: 'Addressing 100+ researchers and practitioners at IIT Mandi',
  },
  {
    name: 'Event Organisation',
    evidence: 'Organizing 5+ academic workshops, seminars, and orientations',
  },
  {
    name: 'Collaboration',
    evidence: 'Cross-team academic research & faculty-student liaison work',
  },
  {
    name: 'Stakeholder Communication',
    evidence: 'Streamlining faculty-student query resolution for 200+ undergraduates',
  },
  {
    name: 'Strategic Planning',
    evidence: 'Promotional calendars lifting workshop turnout by an estimated 30%',
  },
  {
    name: 'Adaptability',
    evidence: 'Bridging medical imaging, document forensics, and full-stack tooling',
  },
];

export const POSITIONS = [
  {
    role: 'Member — Academics Committee, IIIT Vadodara',
    duration: 'January 2025 – May 2025',
    impactMetric: '200+ undergraduates · 5+ workshops',
    bullets: [
      'Coordinated academic support for a cohort of 200+ undergraduates, resolving queries and streamlining faculty-student communication to cut issue resolution time.',
      'Organized 5+ workshops, seminars and orientations, measurably raising awareness of institutional resources and academic policies.',
    ],
  },
  {
    role: 'PR Lead — StockOps Finance Club, IIIT Vadodara',
    duration: 'August 2024 – April 2025',
    impactMetric: '3–4 workshops · ~30% turnout lift',
    bullets: [
      'Spearheaded public relations and promotional strategy for 3–4 finance workshops, driving a measurable uptick in campus engagement.',
      'Amplified club visibility to 200+ peers per cycle through targeted social media campaigns and on-ground activations, lifting event turnout by an estimated 30%.',
    ],
  },
];

export const RESEARCH_CONSTELLATION = [
  {
    id: 'cv',
    label: 'Computer Vision',
    x: 50,
    y: 44,
    primary: true,
    note: 'Core visual representation & spatial reasoning',
  },
  {
    id: 'mia',
    label: 'Medical Image Analysis',
    x: 24,
    y: 26,
    primary: true,
    note: 'Data-efficient clinical imaging & diagnostic support',
  },
  {
    id: 'if',
    label: 'Image Forensics',
    x: 78,
    y: 24,
    primary: true,
    note: 'Tampering, splicing & document integrity verification',
  },
  {
    id: 'fsl',
    label: 'Few-Shot Learning',
    x: 18,
    y: 62,
    primary: false,
    note: 'Learning robust prototypes from scarce labeled samples',
  },
  {
    id: 'rl',
    label: 'Reinforcement Learning',
    x: 36,
    y: 78,
    primary: false,
    note: 'Adaptive class & sample selection policies',
  },
  {
    id: 'dl',
    label: 'Deep Learning',
    x: 54,
    y: 16,
    primary: false,
    note: 'Neural representation learning & transfer architectures',
  },
  {
    id: 'mai',
    label: 'Multimodal AI',
    x: 82,
    y: 62,
    primary: false,
    note: 'Joint reasoning across visual & structured signals',
  },
  {
    id: 'vlm',
    label: 'Vision-Language Models',
    x: 68,
    y: 78,
    primary: false,
    note: 'Aligning semantic language understanding with visual perception',
  },
];

export const CONSTELLATION_EDGES = [
  ['cv', 'mia'],
  ['cv', 'if'],
  ['cv', 'dl'],
  ['cv', 'mai'],
  ['cv', 'vlm'],
  ['mia', 'fsl'],
  ['fsl', 'rl'],
  ['mia', 'dl'],
  ['if', 'dl'],
  ['mai', 'vlm'],
  ['rl', 'cv'],
];
