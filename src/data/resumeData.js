export const profile = {
  name: 'Sandeep Ahirwar',
  initials: 'SA',
  role: 'Machine Learning, Computer Vision & Software Engineer',
  tagline:
    'Dual-Degree CSE graduate (IIITDM Kancheepuram) building computer vision pipelines, deep learning models, and high-performance C/C++ systems.',
  location: 'Jhansi, Uttar Pradesh, India',
  availability: 'Available for Remote Roles (ML / Data / Software)',
  // Placeholder phone number (real number intentionally hidden per user request)
  phone: '+91-98765-43210',
  phoneNote: 'Placeholder number',
  email: 'sahirwar109@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahirwarsandeep',
  linkedinLabel: 'linkedin.com/in/ahirwarsandeep',
  github: 'https://github.com/ahirwarsandeep-placeholder',
  summary:
    'Computer Science graduate (Dual Degree, IIITDM Kancheepuram) with hands-on experience in deep learning and computer vision, including CNN/YOLO-based object detection on 29,000+ images. Seeking an entry-level, remote technical role (Machine Learning / Data / Software) where I can apply applied ML, Python, and data-analysis skills while continuing to grow technically.',
};

export const metrics = [
  {
    value: '29,000+',
    label: 'Dashcam Frames Analyzed',
    detail: 'Autonomous-driving perception dataset',
    accent: 'cyan',
  },
  {
    value: '~86%',
    label: 'YOLO Detection Accuracy',
    detail: 'CNN-based road object classification',
    accent: 'emerald',
  },
  {
    value: 'B.Tech + M.Tech',
    label: 'Dual Degree in CSE',
    detail: 'IIITDM Kancheepuram (2019–2024)',
    accent: 'cyan',
  },
  {
    value: 'OpenMP + MPI',
    label: 'Parallel Computing',
    detail: 'Shared-memory & multi-VM C/C++',
    accent: 'amber',
  },
];

export const experiences = [
  {
    id: 'iiitdm-intern',
    title: 'Research Intern, Deep Learning',
    organization: 'IIITDM Kancheepuram, Chennai',
    period: 'May 2023 – May 2024',
    type: 'Research & Engineering',
    stack: ['Python', 'TensorFlow', 'Keras', 'YOLO', 'CNN', 'Computer Vision'],
    highlights: [
      'Analyzed 29,000+ road-scene images for object detection from a vehicle-mounted (dashcam) perspective, supporting autonomous-driving perception research.',
      'Trained a CNN-based object detection model using the YOLO algorithm to classify road objects, achieving ~86% accuracy.',
      'Built and iterated on the full pipeline — data preprocessing, model training, and evaluation — using Python, TensorFlow, and Keras.',
    ],
  },
  {
    id: 'upsc-prep',
    title: 'UPSC Civil Services Examination Preparation',
    organization: 'Independent Full-Time Study',
    period: 'July 2024 – Present',
    type: 'Analytical & Self-Directed',
    stack: ['Public Administration', 'Economics', 'Analytical Writing', 'Long-Horizon Planning'],
    highlights: [
      "Prepared full-time for India's national civil services examination — covering public administration, current affairs, economics, and analytical/essay writing under a fixed, high-stakes timeline.",
      'Built sustained self-discipline, structured self-study habits, and the ability to manage long-term goals independently — skills carried directly into technical self-learning and project work.',
    ],
  },
];

export const projects = [
  {
    id: 'yolo-perception',
    category: 'Computer Vision',
    badge: 'Research Pipeline',
    title: 'Dashcam Road-Object Detection (YOLO)',
    subtitle: 'Autonomous-Driving Perception Research',
    period: '2023 – 2024',
    description:
      'End-to-end deep learning pipeline for detecting and classifying road objects from vehicle-mounted dashcam footage across 29,000+ annotated frames.',
    architecture: [
      'Ingested and preprocessed 29,000+ dashcam road-scene images for multi-class bounding-box detection.',
      'Trained CNN-based YOLO object detector in TensorFlow/Keras, reaching ~86% classification accuracy.',
      'Evaluated precision/recall trade-offs across varying lighting and traffic densities.',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'YOLO', 'CNN'],
  },
  {
    id: 'head-pose',
    category: 'Computer Vision',
    badge: 'Course Project',
    title: 'Real-Time Head-Pose Estimation',
    subtitle: 'Digital Image Processing',
    period: 'IIITDM Kancheepuram',
    description:
      'Real-time facial landmark tracking and 3D head orientation estimation module built for low-latency webcam inference.',
    architecture: [
      'Extracted 3D facial landmarks per frame using MediaPipe Face Mesh in Python.',
      'Solved Perspective-n-Point (PnP) / geometric orientation vectors with OpenCV to estimate pitch, yaw, and roll.',
      'Rendered live directional axes and telemetry overlays in real time.',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'Image Processing'],
  },
  {
    id: 'parallel-ga',
    category: 'HPC & Systems',
    badge: 'Course Project',
    title: 'Parallelized Genetic Algorithm',
    subtitle: 'High-Performance Computing',
    period: 'IIITDM Kancheepuram',
    description:
      'Hybrid parallelization of Genetic Algorithm fitness evaluation across shared-memory CPU cores and distributed multi-VM clusters.',
    architecture: [
      'Parallelized population fitness evaluation using OpenMP threads for shared-memory multi-core speedup.',
      'Scaled computation across distributed nodes/VMs using MPI message passing in C.',
      'Benchmarked execution time reduction across increasing core and node counts.',
    ],
    tech: ['C', 'OpenMP', 'MPI', 'Distributed Systems'],
  },
  {
    id: 'geometric-suite',
    category: 'Graphics',
    badge: 'Course Project',
    title: 'Geometric Algorithm Suite',
    subtitle: 'Interactive Computer Graphics',
    period: 'IIITDM Kancheepuram',
    description:
      'Interactive C++ and OpenGL implementation of foundational computer graphics primitives and geometric transformations.',
    architecture: [
      'Implemented core rasterization and geometric algorithms including line/polygon rendering.',
      'Built matrix-driven 2D/3D affine transformations and interactive viewport rendering.',
      'Structured modular C++ rendering routines directly over OpenGL.',
    ],
    tech: ['C++', 'OpenGL', 'Linear Algebra', 'Computer Graphics'],
  },
];

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    code: 'LANG_01',
    items: ['C', 'C++', 'Python', 'HTML', 'CSS'],
  },
  {
    id: 'ml-data',
    title: 'ML & Computer Vision',
    code: 'ML_CV_02',
    items: ['NumPy', 'Pandas', 'Keras', 'TensorFlow', 'OpenCV', 'MediaPipe'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    code: 'ENV_03',
    items: ['Git', 'GitHub', 'Jupyter Notebook', 'Visual Studio', 'Linux', 'Windows'],
  },
  {
    id: 'core-cs',
    title: 'Core CS & Systems',
    code: 'SYS_04',
    items: ['Data Structures & Algorithms', 'Parallel Computing (OpenMP)', 'Distributed Computing (MPI)'],
  },
];

export const education = [
  {
    degree: 'MA Applied Economics',
    institution: 'Bundelkhand University, Jhansi, UP',
    period: '2026 – 2028',
    detail: 'Subjects: Macroeconomics, Microeconomics, Statistics, and Research Methodology.',
  },
  {
    degree: 'Dual Degree (B.Tech + M.Tech), Computer Science and Engineering',
    institution: 'IIITDM Kancheepuram, Chennai',
    period: '2019 – July 2024',
    detail:
      'Relevant coursework: Deep Learning, High Performance Computing, Interactive Computer Graphics, Data Structures & Algorithms.',
  },
  {
    degree: 'Senior Secondary (12th) — 88.2%',
    institution: 'Army Public School, Jammu Cantt',
    period: '2017 – 2019',
    detail: 'Qualified IIT-JEE (90th percentile).',
  },
  {
    degree: 'Secondary (10th) — 8.8 CGPA',
    institution: 'Army Public School, Jammu Cantt',
    period: '2015 – 2017',
    detail: 'Class Representative.',
  },
];

export const skillProofs = {
  Python: 'Used end-to-end in 29,000+ image YOLO pipeline & Head-Pose Estimation.',
  TensorFlow: 'Built & iterated CNN/YOLO object detection models (~86% accuracy).',
  Keras: 'Rapid model prototyping, training & evaluation during IIITDM research.',
  OpenCV: 'Real-time facial landmark frame processing & PnP pose geometry.',
  MediaPipe: '3D facial landmark extraction for low-latency head-pose tracking.',
  NumPy: 'Vectorized image preprocessing, tensor manipulation & matrix math.',
  Pandas: 'Dataset cleaning, tabular analysis & statistical feature prep.',
  C: 'Parallelized Genetic Algorithm fitness calculation with OpenMP & MPI.',
  'C++': 'Implemented core geometric rendering & transformation algorithms.',
  OpenGL: 'Hardware-accelerated line/polygon rendering & 2D/3D transforms.',
  'Parallel Computing (OpenMP)': 'Shared-memory multi-core speedup for evolutionary compute.',
  'Distributed Computing (MPI)': 'Multi-VM distributed message-passing optimization.',
  'Data Structures & Algorithms': 'Core CSE foundation from IIITDM Kancheepuram & IIT-JEE.',
  Git: 'Version control across research & coursework pipelines.',
  Linux: 'Multi-VM MPI cluster execution and development environment.',
};

export const timelineMilestones = [
  {
    year: '2015 – 2017',
    title: 'Secondary School (10th) — 8.8 CGPA',
    place: 'Army Public School, Jammu Cantt',
    tag: 'Foundation',
    summary: 'Served as Class Representative while building strong mathematics and science fundamentals.',
  },
  {
    year: '2017 – 2019',
    title: 'Senior Secondary (12th) — 88.2% & IIT-JEE',
    place: 'Army Public School, Jammu Cantt',
    tag: 'Milestone',
    summary: 'Qualified IIT-JEE (90th percentile), earning admission to IIITDM Kancheepuram.',
  },
  {
    year: '2019 – 2024',
    title: 'Dual Degree (B.Tech + M.Tech) in CSE',
    place: 'IIITDM Kancheepuram, Chennai',
    tag: 'Engineering',
    summary: 'Completed integrated undergraduate + postgraduate CSE degree with Deep Learning, HPC, and Computer Graphics.',
  },
  {
    year: 'May 2023 – May 2024',
    title: 'Research Intern, Deep Learning',
    place: 'IIITDM Kancheepuram, Chennai',
    tag: 'Research',
    summary: 'Analyzed 29,000+ dashcam images and trained a CNN/YOLO road-object detector achieving ~86% accuracy.',
  },
  {
    year: 'July 2024 – Present',
    title: 'UPSC Civil Services Preparation',
    place: 'Independent Full-Time Study',
    tag: 'Discipline',
    summary: 'Mastered structured long-horizon self-study across economics, public administration, and analytical writing.',
  },
  {
    year: '2026 – 2028',
    title: 'MA Applied Economics',
    place: 'Bundelkhand University, Jhansi, UP',
    tag: 'Quantitative',
    summary: 'Combining formal Macroeconomics, Microeconomics, Statistics, and Research Methodology with ML engineering.',
  },
];

export const dualLens = {
  ml: {
    label: 'ML & Computer Vision',
    headline: 'Deep Learning & Systems Engineer',
    summary:
      'Dual-Degree CSE graduate (IIITDM Kancheepuram) with hands-on experience in CNN/YOLO object detection across 29,000+ dashcam frames (~86% accuracy), real-time OpenCV/MediaPipe tracking, and OpenMP/MPI parallel computing.',
    prioritizedSkills: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MediaPipe', 'C', 'C++', 'OpenMP', 'MPI', 'OpenGL'],
    focusMetrics: [
      { value: '29,000+ Images', label: 'Dashcam Frames Analyzed', detail: 'Autonomous-driving perception dataset' },
      { value: '~86% YOLO Acc', label: 'Object Detection Model', detail: 'CNN-based road object classification' },
      { value: 'OpenMP + MPI', label: 'Parallel Computing', detail: 'Shared-memory & multi-VM C/C++' },
      { value: 'B.Tech + M.Tech', label: 'Dual Degree in CSE', detail: 'IIITDM Kancheepuram (2019–2024)' },
    ],
  },
  econ: {
    label: 'Data & Applied Economics',
    headline: 'Quantitative Data & Economics Analyst',
    summary:
      'Combining a Dual Degree in Computer Science (IIITDM Kancheepuram) with an MA in Applied Economics (Macroeconomics, Microeconomics, Statistics, Research Methodology) to turn complex datasets into rigorous statistical & ML insights.',
    prioritizedSkills: ['Python', 'Pandas', 'NumPy', 'Statistics', 'Research Methodology', 'Macroeconomics', 'Microeconomics', 'TensorFlow', 'Jupyter Notebook'],
    focusMetrics: [
      { value: 'MA Applied Econ', label: 'Bundelkhand University', detail: 'Macro, Micro, Statistics & Research (2026–2028)' },
      { value: '29,000+ Samples', label: 'Data Pipeline Scale', detail: 'Preprocessing, modeling & evaluation in Python' },
      { value: 'Statistics & ML', label: 'Quantitative Toolkit', detail: 'NumPy, Pandas, TensorFlow & Research Methodology' },
      { value: 'UPSC Analytical', label: 'Policy & Economics', detail: 'Structured analysis, public admin & essay rigor' },
    ],
  },
};
