/**
 * Verified portfolio knowledge base for Priyanka's AI Assistant.
 *
 * This file is the single source of truth for every chatbot answer.
 * Only add facts here that are confirmed in the portfolio or directly
 * provided by Priyanka. Never add guessed dates, grades, URLs, employers
 * or project features.
 */

export const welcomeMessage =
  "Hi! 👋 I'm Priyanka's AI Portfolio Assistant. Ask me anything about Priyanka's education, skills, projects, research, certifications and professional experience!"

export const suggestedQuestions = [
  'Who is Priyanka?',
  'Tell me about her education.',
  'What are her technical skills?',
  'Show her projects.',
  'Tell me about her research.',
  'What certifications does she have?',
  'What are her career interests?',
  'How can I contact her?',
]

export const unrelatedReply =
  "I'm sorry, I can only answer questions related to Priyanka's profile, education, skills, projects, research and professional experience."

export const unavailableReply = "I don't have that information available right now."

export const privacyReply =
  "I don't have that information available right now. I only share professional portfolio information, not private personal details."

export const portfolioKnowledge = {
  identity: {
    name: 'Priyanka Sri Soundrapandiyan',
    firstName: 'Priyanka',
    roles: ['Full-Stack Developer', 'UI/UX Designer', 'Data Analyst'],
    summary:
      'Priyanka Sri Soundrapandiyan is an MCA student, full-stack developer and UI/UX designer with a strong interest in artificial intelligence, generative AI and data analytics. She completed her BCA at Holy Cross College Autonomous and is currently in the second year of her MCA. She enjoys building practical, user-focused web applications and exploring explainable AI.',
    availability: 'Open to work',
    languages: ['Tamil', 'English'],
  },

  education: {
    bca: {
      degree: 'BCA — Bachelor of Computer Applications',
      institution: 'Holy Cross College Autonomous',
      status: 'Completed',
    },
    mca: {
      degree: 'MCA — Master of Computer Applications',
      institution: 'Holy Cross College',
      status: 'Currently pursuing — second year',
      expected: 'Expected 2027',
      score: '76%',
    },
    summary:
      'Priyanka completed her BCA at Holy Cross College Autonomous. She is currently in the second year of her MCA at Holy Cross College, with graduation expected in 2027 and a current MCA score of 76%.',
  },

  interests: [
    'Frontend Development',
    'UI/UX Design',
    'Artificial Intelligence',
    'Generative AI',
    'Prompt Engineering',
    'Data Analytics',
  ],

  skillGroups: [
    { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript'] },
    { category: 'Programming', items: ['Java (Basic)', 'Python'] },
    { category: 'Databases', items: ['SQL', 'MySQL', 'DBMS'] },
    { category: 'Data', items: ['MS Excel', 'Power BI'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Linux', 'MS Office'] },
    { category: 'Design & AI', items: ['UI/UX Design', 'Figma', 'Prompt Engineering', 'Artificial Intelligence', 'Generative AI'] },
  ],

  projects: [
    {
      id: 'vehicle-breakdown',
      title: 'On-Road Vehicle Breakdown Analysis',
      subtitle: 'Roadside assistance platform',
      aliases: ['vehicle breakdown', 'breakdown', 'roadside', 'on road', 'on-road', 'vehicle assistance', 'stranded drivers'],
      summary:
        'On-Road Vehicle Breakdown Analysis is a real-time roadside assistance platform that connects stranded drivers with nearby service providers and keeps breakdown requests organised.',
      tech: ['React.js', 'Node.js', 'MongoDB'],
    },
    {
      id: 'real-estate',
      title: 'Real Estate Website',
      subtitle: 'Property discovery',
      aliases: ['real estate', 'property website', 'property listings', 'property', 'real-estate'],
      summary:
        'Real Estate Website is a responsive property website for browsing listings, exploring property details and connecting interested buyers with sellers.',
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'docuclean',
      title: 'DocuClean AI',
      subtitle: 'AI Document Cleaner',
      aliases: ['docuclean', 'docu clean', 'document cleaner', 'document cleaning', 'document cleaner ai'],
      summary:
        'DocuClean AI is an AI-assisted document workspace that turns messy documents into clean, structured text — clearing noise, normalising formatting and surfacing the content that matters.',
      tech: ['React.js', 'Python', 'Generative AI'],
    },
    {
      id: 'resume-screener',
      title: 'AI Resume Screener',
      subtitle: 'Smarter shortlisting',
      aliases: ['resume screener', 'resume screening', 'resume', 'shortlisting', 'screener'],
      summary:
        'AI Resume Screener ranks and summarises candidate resumes against a role description, highlighting skill matches and gaps so shortlisting takes minutes instead of hours.',
      tech: ['React.js', 'Node.js', 'NLP'],
    },
  ],

  research: {
    title: 'Explainable AI-Based Skin Risk Prediction for Lower-Limb Prosthesis Users',
    domain: 'Assistive Technology and Digital Accessibility',
    status: 'Presented at an International Conference (conceptual framework)',
    statusNote:
      'This is a design proposal. No dataset has been collected and no model has been trained, tested or evaluated yet. Performance and clinical value remain to be established.',
    summary:
      'The research proposes a personalised skin risk prediction framework for people who use lower-limb prostheses. It combines socket interface pressure, skin temperature, skin humidity, prosthesis usage duration and user-reported symptoms. Random Forest and XGBoost are proposed as candidate models to classify risk as Low, Moderate or High, while SHAP is proposed to explain the factors behind each prediction.',
    focus: [
      'Residual-limb skin risk',
      'Socket interface pressure',
      'Skin temperature',
      'Skin humidity',
      'Prosthesis usage duration',
      'User-reported symptoms',
      'Machine learning-based risk prediction',
      'Explainable AI using SHAP',
      'Personalised baseline comparison',
      'Assistive technology and digital accessibility',
    ],
    works: [
      {
        title: 'Explainable AI-Based Skin Risk Prediction for Lower-Limb Prosthesis Users',
        note: 'Primary research work. Presented at an International Conference. Focus: SHAP-based Explainable AI for skin risk prediction. Conceptual framework (no dataset collected; no model trained, tested or evaluated yet).',
      },
      {
        title: 'IoT Based Fire Detection and Alert System',
        note: 'Sensor-based fire detection for environmental monitoring and timely alerts.',
      },
      {
        title: 'The Role of AI in Improving Healthcare System',
        note: 'Explores how AI can support healthcare services and data-informed decisions.',
      },
    ],
  },

  certifications: [
    {
      title: 'Deloitte Data Analytics Job Simulation',
      issuer: 'Deloitte · Forage',
      note: 'Job simulation in data analytics.',
    },
    {
      title: 'Data Labeling',
      issuer: 'Forage',
      note: 'Data labeling credential.',
    },
    {
      title: 'Idea Pitching',
      issuer: "Web Scintillators '25 · Holy Cross College",
      note: 'Idea pitching certificate.',
    },
    {
      title: 'Domestic IT Helpdesk Attendant',
      issuer: 'PMKVY · SSC/Q0110',
      note: 'IT helpdesk certification.',
    },
    {
      title: 'Introduction to MongoDB',
      issuer: 'MongoDB Certified',
      note: 'MongoDB fundamentals credential.',
    },
    {
      title: 'Next-Gen AI Seminar',
      issuer: 'Holy Cross College, 2025',
      note: 'Seminar participation certificate.',
    },
    {
      title: 'Digital Innovation Summit',
      issuer: 'Holy Cross College, 2025',
      note: 'Summit participation certificate.',
    },
  ],

  experience: [
    {
      title: 'ILIFE Technology — Industrial Internship',
      detail:
        'Internship in PHP with MySQL, plus implant training in full-stack development.',
    },
    {
      title: 'Sensor Technology Internship — HCIICT, Holy Cross College',
      detail:
        'Practical exposure to sensor technologies and their integration in real-world embedded systems.',
    },
    {
      title: 'METS Computer Education — Certification Training',
      detail:
        'Certified training in Java with OOPs concepts and frontend development.',
    },
  ],

  contact: {
    email: 'priyankapandiyan2004@gmail.com',
    linkedin: 'https://www.linkedin.com/in/priyanka-sri-soundrapandiyan-a00ab82a7',
    github: 'https://github.com/priyankapandiyan2004-cmd',
    note: 'Phone and other private personal details are not shared in chat.',
  },
}
