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
  { value: '4', label: 'Major projects' },
  { value: '2', label: 'Internships' },
  { value: '7', label: 'Certifications' },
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

export const certifications = [
  {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    icon: 'chart',
    file: 'certificates/deloitte-data-analytics.pdf',
  },
  { title: 'Data Labeling', issuer: 'Forage', icon: 'tag', file: 'certificates/forage-data-labeling.pdf' },
  { title: 'Idea Pitching', issuer: "Web Scintillators '25 · Holy Cross College", icon: 'award', file: null },
  { title: 'Domestic IT Helpdesk Attendant', issuer: 'PMKVY · SSC/Q0110', icon: 'monitor', file: null },
  { title: 'Introduction to MongoDB', issuer: 'MongoDB Certified', icon: 'database', file: null },
  { title: 'Next-Gen AI Seminar', issuer: 'Holy Cross College, 2025', icon: 'sparkles', file: null },
  { title: 'Digital Innovation Summit', issuer: 'Holy Cross College, 2025', icon: 'graduation', file: null },
]

export const award = "1st Prize — Idea Pitching, Web Scintillators '25, Holy Cross College"

export const languages = ['Tamil', 'English']
