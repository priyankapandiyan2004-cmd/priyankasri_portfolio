export const profile = {
  name: 'Priyankasri S',
  shortName: 'PRIYANKA SRI',
  initials: 'PS',
  roles: ['Full-Stack Developer', 'UI/UX Designer', 'Data Analyst'],
  email: 'priyankapandiyan2004@gmail.com',
  github: 'https://github.com/priyankapandiyan2004-cmd',
  linkedin: 'https://www.linkedin.com/in/priyanka-sri-soundrapandiyan-a00ab82a7',
  resume: 'Priyanka_Sri_Resume.pdf',
  college: 'Holy Cross College',
  availability: 'Open to work',
  degree: 'MCA · Expected 2027',
  intro:
    'Motivated MCA student with strong skills in Full-Stack Development, UI/UX Design, and Data Analytics. Passionate about building scalable web applications and solving real-world problems using modern technologies — eager to contribute to innovative teams and grow through hands-on experience.',
  introLead: 'Motivated MCA student with strong skills in',
  introHighlights: ['Full-Stack Development', 'UI/UX Design', 'Data Analytics'],
  introTail:
    'Passionate about building scalable web applications and solving real-world problems using modern technologies — eager to contribute to innovative teams and grow through hands-on experience.',
  voiceIntro:
    "Hi, I'm Priyankasri — a full-stack developer and MCA student. I build web apps with React, Node, and MongoDB, and I love working at the intersection of design, data, and AI. Take a look around, and feel free to reach out if you'd like to work together.",
  typewriterLines: [
    "Hi, I'm Priyankasri — an MCA student who builds full-stack apps, designs interfaces, and reads data for a living.",
    'I turned a course project into a real-time roadside assistance platform using React, Node and MongoDB.',
    "Off the clock I'm usually in Figma, a Jupyter notebook, or debugging someone's PHP backend.",
    "Open to full-stack, UI/UX and data roles — scroll down, I'll walk you through the rest.",
  ],
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const heroStack = ['Python', 'Java', 'React.js', 'Node.js', 'MongoDB', 'SQL', 'Power BI']

export const stats = [
  { value: '76%', label: 'MCA score' },
  { value: '2027', label: 'Graduating' },
  { value: '5', label: 'Major projects' },
  { value: '2', label: 'Internships' },
  { value: '16', label: 'Certifications' },
]

export const skillGroups = [
  {
    title: 'Programming',
    icon: 'code',
    items: ['Java (Basic)', 'Python', 'JavaScript'],
  },
  {
    title: 'Web Development',
    icon: 'globe',
    items: ['HTML', 'CSS', 'React.js'],
  },
  {
    title: 'Database & Data',
    icon: 'chart',
    items: ['SQL', 'MySQL', 'DBMS', 'MS Excel', 'Power BI'],
  },
  {
    title: 'Tools & Environment',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Linux', 'MS Office'],
  },
  {
    title: 'UI/UX Design',
    icon: 'pen',
    items: ['UI/UX Design', 'Figma'],
  },
  {
    title: 'AI & Prompt Engineering',
    icon: 'sparkles',
    items: ['Artificial Intelligence', 'Generative AI', 'Prompt Engineering'],
  },
]

export const education = [
  {
    period: 'EXP. 2027',
    degree: 'Master of Computer Applications (MCA)',
    school: 'Holy Cross College',
    score: 'Percentage: 76%',
    note: 'Postgraduate study in advanced computing, software engineering and applied data systems.',
  },
]

export const projects = [
  {
    tag: 'Full-Stack Platform',
    title: 'On-Road Vehicle Breakdown Analysis',
    summary:
      'A real-time roadside assistance platform that connects stranded drivers with nearby service providers and keeps breakdown requests organised.',
    points: [
      'Improved emergency response efficiency through location-based support.',
      'Built a responsive full-stack flow from request to service-provider assignment.',
    ],
    stack: ['React.js', 'Node.js', 'MongoDB'],
    accent: '#FFA24B',
    glyph: 'vehicle',
  },
  {
    tag: 'Web Application',
    title: 'Real Estate Website',
    summary:
      'A responsive property website for browsing listings, exploring property details and connecting interested buyers with sellers.',
    points: [
      'Clean, mobile-friendly listing layout with clear property details.',
      'Simple navigation that helps visitors move from discovery to enquiry.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    accent: '#7EB6FF',
    glyph: 'building',
  },
  {
    tag: 'AI · Productivity',
    title: 'DocuClean AI',
    summary:
      'An AI-assisted document workspace that turns messy documents into clean, structured text — clearing noise, normalising formatting and surfacing the content that matters.',
    points: [
      'Cleans noisy documents and normalises formatting for easier reading.',
      'Uses generative AI to surface structured, useful content.',
    ],
    stack: ['React.js', 'Python', 'Generative AI'],
    accent: '#B59AF5',
    glyph: 'file',
  },
  {
    tag: 'AI · Hiring',
    title: 'AI Resume Screener',
    summary:
      'A screening tool that ranks and summarises candidate resumes against a role description, highlighting skill matches and gaps for faster shortlisting.',
    points: [
      'Compares resumes with a role description to surface relevant matches.',
      'Highlights skill gaps so shortlisting takes minutes instead of hours.',
    ],
    stack: ['React.js', 'Node.js', 'NLP'],
    accent: '#34D8A0',
    glyph: 'scan',
  },
  {
    tag: 'Full-Stack · Career Training',
    title: 'Job Simulation & Interview Training Portal',
    summary:
      'A four-round placement trainer where students practise aptitude, programming, a technical interview and a Maya-led HR interview, then review scored results and attempt history.',
    points: [
      'Runs four independently scored rounds: aptitude, programming, technical interview and an HR interview with Maya.',
      'Supports Frontend Developer, UI/UX Designer, Data Analyst and Java Developer role tracks.',
      'Adds JWT authentication, an admin console, attempt history and a final placement report PDF.',
    ],
    problem:
      'Placement preparation is usually spread across separate quizzes, coding sites and mock-interview tools, so students cannot see how they are progressing across all four rounds in one place.',
    objectives: [
      'Combine aptitude, programming, technical and HR practice in one placement workflow.',
      'Score every round on the server and keep each attempt independent.',
      'Give students a clear dashboard and final report for placement readiness.',
    ],
    features: [
      '20-question timed aptitude round drawn from a 26-question bank, with automatic submission.',
      'Programming round with 5 problems from a bank of 10, Java/JavaScript/Python support and sample or full test runs.',
      '17-question technical interview scored on key-concept coverage and completeness.',
      'Maya HR interview with text or camera/microphone mode and 15 role-based questions.',
      'Role tracks for Frontend Developer, UI/UX Designer, Data Analyst and Java Developer.',
      'JWT authentication, admin question management, configurable pass mark and attempt history.',
      'Results dashboard and final placement report PDF generated with jsPDF.',
      'In-memory storage by default with optional MongoDB persistence.',
    ],
    contribution:
      'Built the full portal: the responsive HTML/CSS/JavaScript interface, Express routes and JWT authentication, four-round scoring logic, role-based question sets, the Maya interview experience, admin tools and results reporting.',
    repo: 'https://github.com/priyankapandiyan2004-cmd/jobsim.git',
    demo: null,
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'JWT', 'MongoDB (optional)'],
    accent: '#5CD6F5',
    glyph: 'portal',
  },
]

export const experience = [
  {
    title: 'ILIFE Technology — Industrial Internship',
    description:
      'Completed internship in PHP with MySQL, gaining hands-on backend development experience. Underwent Implant Training in Full Stack Development, applying web technologies in real-world projects.',
    meta: 'PHP · MySQL · Full Stack',
  },
  {
    title: 'Sensor Technology Internship — HCIICT, Holy Cross College',
    description:
      'Gained practical exposure to sensor technologies and their integration in real-world embedded systems.',
    meta: 'Sensors · Embedded · HCI',
  },
  {
    title: 'METS Computer Education — Certification Training',
    description:
      'Certified in Java with OOPs concepts, and in Frontend Development covering modern web technologies.',
    meta: 'Java · OOPs · Frontend',
  },
]

/**
 * Certificate records extracted one-to-one from the combined 16-page PDF
 * (`public/certificates/Priyankasri_Certificates.pdf`). Each record points at
 * its own original page image; `page` is the matching page in the combined PDF.
 */
export const certificatesPdf = 'certificates/Priyankasri_Certificates.pdf'

export const certificateCategories = [
  'All',
  'AI & Technology',
  'Data Analytics',
  'Internship & Training',
  'Workshops & Conferences',
  'Professional Development',
]

export const certifications = [
  {
    id: 'tata-genai-data-analytics',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata Consultancy Services · Forage',
    date: '29 Nov 2026',
    category: 'Data Analytics',
    icon: 'chart',
    image: 'certificates/previews/certificate-01.jpg',
    imageWidth: 1600,
    imageHeight: 1121,
    file: certificatesPdf,
    page: 1,
  },
  {
    id: 'claude-code-obsidian',
    title: 'Claude Code and Obsidian: Build an AI Second Brain',
    issuer: 'LinkedIn Learning',
    date: '20 Oct 2026',
    category: 'AI & Technology',
    icon: 'brain',
    image: 'certificates/previews/certificate-02.jpg',
    imageWidth: 1600,
    imageHeight: 1235,
    file: certificatesPdf,
    page: 2,
  },
  {
    id: 'ailaysa-genai-internship',
    title: 'Applied Generative AI & Application Development Internship',
    issuer: 'Ailaysa',
    date: '05 – 26 Aug 2026',
    category: 'Internship & Training',
    icon: 'sparkles',
    image: 'certificates/previews/certificate-03.jpg',
    imageWidth: 1600,
    imageHeight: 1121,
    file: certificatesPdf,
    page: 3,
  },
  {
    id: 'nptel-stress-management',
    title: 'Stress Management',
    issuer: 'NPTEL · IIT Kharagpur',
    date: 'Jul – Aug 2026',
    category: 'Professional Development',
    icon: 'activity',
    image: 'certificates/previews/certificate-04.jpg',
    imageWidth: 1600,
    imageHeight: 1135,
    file: certificatesPdf,
    page: 4,
  },
  {
    id: 'nptel-consumer-psychology',
    title: 'Consumer Psychology',
    issuer: 'NPTEL · IIT Guwahati',
    date: 'Jul – Sep 2026',
    category: 'Professional Development',
    icon: 'brain',
    image: 'certificates/previews/certificate-05.jpg',
    imageWidth: 1600,
    imageHeight: 1133,
    file: certificatesPdf,
    page: 5,
  },
  {
    id: 'scaling-ai-smarterx',
    title: 'Scaling AI',
    issuer: 'AI Academy by SmarterX · LinkedIn Learning',
    date: '27 Sep 2026',
    category: 'AI & Technology',
    icon: 'line',
    image: 'certificates/previews/certificate-06.jpg',
    imageWidth: 1600,
    imageHeight: 1130,
    file: certificatesPdf,
    page: 6,
  },
  {
    id: 'forage-data-labeling',
    title: 'Data Labeling Job Simulation',
    issuer: 'Forage',
    date: '28 Aug 2026',
    category: 'Data Analytics',
    icon: 'tag',
    image: 'certificates/previews/certificate-07.jpg',
    imageWidth: 1600,
    imageHeight: 1137,
    file: certificatesPdf,
    page: 7,
  },
  {
    id: 'deloitte-data-analytics',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    date: '18 Jan 2026',
    category: 'Data Analytics',
    icon: 'chart',
    image: 'certificates/previews/certificate-08.jpg',
    imageWidth: 1600,
    imageHeight: 1254,
    file: certificatesPdf,
    page: 8,
  },
  {
    id: 'azure-fundamentals',
    title: 'Azure Fundamentals',
    issuer: 'Microsoft · Simplilearn SkillUp',
    date: '25 Jun 2026',
    category: 'AI & Technology',
    icon: 'cloud',
    image: 'certificates/previews/certificate-09.jpg',
    imageWidth: 1600,
    imageHeight: 1135,
    file: certificatesPdf,
    page: 9,
  },
  {
    id: 'nipam',
    title: 'National Intellectual Property Awareness Mission (NIPAM)',
    issuer: 'Intellectual Property Office, India',
    date: '12 Dec 2022',
    category: 'Professional Development',
    icon: 'award',
    image: 'certificates/previews/certificate-10.jpg',
    imageWidth: 1600,
    imageHeight: 1115,
    file: certificatesPdf,
    page: 10,
  },
  {
    id: 'ilife-php-mysql',
    title: 'PHP & MySQL Internship',
    issuer: 'iLife Technologies',
    date: '01 – 20 Sep 2023',
    category: 'Internship & Training',
    icon: 'code',
    image: 'certificates/previews/certificate-11.jpg',
    imageWidth: 1600,
    imageHeight: 921,
    file: certificatesPdf,
    page: 11,
  },
  {
    id: 'icftcs-2023',
    title: 'Futuristic Trends in Computational Sciences (ICFTCS-2023)',
    issuer: 'Holy Cross College',
    date: '28 Feb 2023',
    category: 'Workshops & Conferences',
    icon: 'graduationCap',
    image: 'certificates/previews/certificate-12.jpg',
    imageWidth: 1600,
    imageHeight: 1177,
    file: certificatesPdf,
    page: 12,
  },
  {
    id: 'hitakey-implant-training',
    title: 'Implant Training',
    issuer: 'Hitakey Tech Solution Pvt Ltd',
    date: 'May – Jun 2024',
    category: 'Internship & Training',
    icon: 'monitor',
    image: 'certificates/previews/certificate-13.jpg',
    imageWidth: 1600,
    imageHeight: 1058,
    file: certificatesPdf,
    page: 13,
  },
  {
    id: 'mets-java-oops',
    title: 'Java with OOPs',
    issuer: 'METS Computer Education',
    date: '19 – 24 Feb 2024',
    category: 'Internship & Training',
    icon: 'code',
    image: 'certificates/previews/certificate-14.jpg',
    imageWidth: 1166,
    imageHeight: 1600,
    file: certificatesPdf,
    page: 14,
  },
  {
    id: 'mern-national-workshop',
    title: 'MERN Stack Development — National Workshop',
    issuer: 'Jamal Mohamed College & Holy Cross College',
    date: '29 – 30 Jun 2026',
    category: 'Workshops & Conferences',
    icon: 'layers',
    image: 'certificates/previews/certificate-15.jpg',
    imageWidth: 1131,
    imageHeight: 1600,
    file: certificatesPdf,
    page: 15,
  },
  {
    id: 'pmkvy-helpdesk',
    title: 'Domestic IT Helpdesk Attendant',
    issuer: 'PMKVY · IT-ITeS Sector Skill Council',
    date: '2025',
    category: 'Professional Development',
    icon: 'monitor',
    image: 'certificates/previews/certificate-16.jpg',
    imageWidth: 1600,
    imageHeight: 1126,
    file: certificatesPdf,
    page: 16,
  },
]

export const award = "1st Prize — Idea Pitching, Web Scintillators '25, Holy Cross College"

export const languages = ['Tamil', 'English']
