import { certifications as certificateRecords } from './portfolio.js'

/**
 * Verified portfolio knowledge base for Priyanka's AI Assistant.
 *
 * This file is the single source of truth for every chatbot answer.
 * Only facts confirmed in the portfolio, the source certificates or the
 * portfolio project source are included. Never add guessed dates, grades,
 * URLs, employers or project features.
 */

const WELCOME = {
  en: "Hi! Welcome to Priyanka's portfolio. I'm Priyanka's AI assistant. You can ask me about her education, skills, projects, internship experience, certifications, and career interests. You can type or speak your questions. How can I help you today?",
  ta: "வணக்கம்! பிரியங்காவின் portfolio-க்கு வரவேற்கிறோம். நான் பிரியங்காவின் AI assistant. அவரது படிப்பு, திறன்கள், projects, internship அனுபவம், certifications மற்றும் career interests பற்றி கேட்கலாம். உங்கள் கேள்விகளை தட்டச்சு செய்யலாம் அல்லது பேசலாம். இன்று நான் எப்படி உதவலாம்?",
}

const SUGGESTED = {
  en: [
    'Tell me about Priyanka.',
    'What is her educational background?',
    'What are her technical skills?',
    'What projects has she completed?',
    'Tell me about her internships.',
    'What certifications does she have?',
  ],
  ta: [
    'பிரியங்காவை பற்றி சொல்லுங்கள்.',
    'அவரது கல்வி பின்னணி என்ன?',
    'அவரது தொழில்நுட்ப திறன்கள் என்ன?',
    'அவர் எந்த projects செய்துள்ளார்?',
    'அவரது internships பற்றி சொல்லுங்கள்.',
    'அவரிடம் என்ன certifications உள்ளன?',
  ],
}

export const welcomeMessage = WELCOME.en

export const suggestedQuestions = SUGGESTED.en

export const getWelcomeMessage = (lang = 'en') => WELCOME[lang === 'ta' ? 'ta' : 'en']

export const getSuggestedQuestions = (lang = 'en') => [...SUGGESTED[lang === 'ta' ? 'ta' : 'en']]

export const unrelatedReply =
  "I'm sorry, I can only answer questions related to Priyanka's profile, education, skills, projects, internships, certifications, research and professional experience."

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
    summaryTa:
      'பிரியங்கா ஸ்ரீ சௌந்தரபாண்டியன் ஒரு MCA மாணவி, full-stack developer மற்றும் UI/UX designer; artificial intelligence, generative AI மற்றும் data analytics-ல் ஆர்வம் உள்ளவர். Holy Cross College Autonomous-ல் BCA முடித்து, தற்போது MCA இரண்டாம் ஆண்டு படிக்கிறார். பயனர் மையப்படுத்திய web applications உருவாக்குவதிலும் explainable AI ஆராய்வதிலும் ஆர்வம் கொண்டவர்.',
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
    summaryTa:
      'பிரியங்கா Holy Cross College Autonomous-ல் BCA முடித்தார். தற்போது Holy Cross College-ல் MCA இரண்டாம் ஆண்டு படிக்கிறார்; 2027-ல் பட்டம் எதிர்பார்க்கப்படுகிறது. தற்போதைய MCA score 76%.',
  },

  interests: [
    'Frontend Development',
    'UI/UX Design',
    'Artificial Intelligence',
    'Generative AI',
    'Prompt Engineering',
    'Data Analytics',
  ],

  interestsTa: [
    'Frontend Development',
    'UI/UX Design',
    'செயற்கை நுண்ணறிவு (AI)',
    'Generative AI',
    'Prompt Engineering',
    'Data Analytics',
  ],

  roles: ['Full-Stack Developer', 'UI/UX Designer', 'Data Analyst'],

  skillGroups: [
    { category: 'Programming', items: ['Java (Basic)', 'Python', 'JavaScript'] },
    { category: 'Web Development', items: ['HTML', 'CSS', 'React.js'] },
    { category: 'Database & Data', items: ['SQL', 'MySQL', 'DBMS', 'MS Excel', 'Power BI'] },
    { category: 'Tools & Environment', items: ['Git', 'GitHub', 'VS Code', 'Linux', 'MS Office'] },
    { category: 'UI/UX Design', items: ['UI/UX Design', 'Figma'] },
    { category: 'AI & Prompt Engineering', items: ['Artificial Intelligence', 'Generative AI', 'Prompt Engineering'] },
  ],

  tools: ['Git', 'GitHub', 'VS Code', 'Linux', 'MS Office', 'Figma', 'MS Excel', 'Power BI'],

  latestProjectId: 'jobsim',

  projects: [
    {
      id: 'vehicle-breakdown',
      title: 'On-Road Vehicle Breakdown Analysis',
      subtitle: 'Roadside assistance platform',
      aliases: [
        'vehicle breakdown',
        'breakdown',
        'roadside',
        'on road',
        'on-road',
        'vehicle assistance',
        'stranded drivers',
      ],
      summary:
        'On-Road Vehicle Breakdown Analysis is a real-time roadside assistance platform that connects stranded drivers with nearby service providers and keeps breakdown requests organised.',
      tech: ['React.js', 'Node.js', 'MongoDB'],
      highlights: [
        'Improved emergency response efficiency through location-based support.',
        'Built a responsive full-stack flow from request to service-provider assignment.',
      ],
      ta: {
        subtitle: 'சாலையோர உதவி platform',
        summary:
          'On-Road Vehicle Breakdown Analysis என்பது வழியில் பாதிக்கப்பட்ட ஓட்டுநர்களை அருகிலுள்ள service providers-ுடன் இணைக்கும் real-time roadside assistance platform; breakdown கோரிக்கைகளை ஒழுங்காக நிர்வகிக்கிறது.',
        highlights: [
          'இடம் சார்ந்த support மூலம் அவசர response திறனை மேம்படுத்தியது.',
          'கோரிக்கை முதல் service-provider assignment வரை responsive full-stack flow உருவாக்கப்பட்டது.',
        ],
      },
    },
    {
      id: 'real-estate',
      title: 'Real Estate Website',
      subtitle: 'Property discovery',
      aliases: ['real estate', 'property website', 'property listings', 'property', 'real-estate'],
      summary:
        'Real Estate Website is a responsive property website for browsing listings, exploring property details and connecting interested buyers with sellers.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      highlights: [
        'Clean, mobile-friendly listing layout with clear property details.',
        'Simple navigation that helps visitors move from discovery to enquiry.',
      ],
      ta: {
        subtitle: 'Property discovery',
        summary:
          'Real Estate Website என்பது property listings-ஐ பார்க்க, விவரங்களை அறிய மற்றும் வாங்குபவர்களை விற்பவர்களுடன் இணைக்கும் responsive property website.',
        highlights: [
          'தெளிவான, mobile-friendly listing layout மற்றும் property விவரங்கள்.',
          'பார்வையாளர்கள் discovery-யிலிருந்து enquiry-க்கு எளிதாக செல்லும் navigation.',
        ],
      },
    },
    {
      id: 'docuclean',
      title: 'DocuClean AI',
      subtitle: 'AI Document Cleaner',
      aliases: ['docuclean', 'docu clean', 'document cleaner', 'document cleaning', 'document cleaner ai'],
      summary:
        'DocuClean AI is an AI-assisted document workspace that turns messy documents into clean, structured text — clearing noise, normalising formatting and surfacing the content that matters.',
      tech: ['React.js', 'Python', 'Generative AI'],
      highlights: [
        'Cleans noisy documents and normalises formatting for easier reading.',
        'Uses generative AI to surface structured, useful content.',
      ],
      ta: {
        subtitle: 'AI Document Cleaner',
        summary:
          'DocuClean AI என்பது குழப்பமான documents-ஐ சுத்தமான, structured text ஆக மாற்றும் AI-assisted document workspace; noise-ஐ நீக்கி, formatting-ஐ சீராக்கி, முக்கியமான உள்ளடக்கத்தை முன்னிலைப்படுத்துகிறது.',
        highlights: [
          'சத்தமான documents-ஐ சுத்தம் செய்து படிக்க எளிதாக formatting-ஐ சீராக்குகிறது.',
          'structured, பயனுள்ள உள்ளடக்கத்தை வெளிக்கொணர generative AI பயன்படுத்துகிறது.',
        ],
      },
    },
    {
      id: 'resume-screener',
      title: 'AI Resume Screener',
      subtitle: 'Smarter shortlisting',
      aliases: ['resume screener', 'resume screening', 'resume', 'shortlisting', 'screener'],
      summary:
        'AI Resume Screener ranks and summarises candidate resumes against a role description, highlighting skill matches and gaps so shortlisting takes minutes instead of hours.',
      tech: ['React.js', 'Node.js', 'NLP'],
      highlights: [
        'Compares resumes with a role description to surface relevant matches.',
        'Highlights skill gaps so shortlisting takes minutes instead of hours.',
      ],
      ta: {
        subtitle: 'சிறந்த shortlisting',
        summary:
          'AI Resume Screener ஒரு role description-ுடன் candidate resumes-ஐ ஒப்பிட்டு தரவரிசைப்படுத்தி சுருக்கம் தருகிறது; skill matches மற்றும் gaps-ஐ காட்டி shortlisting-ஐ மணிநேரங்களிலிருந்து நிமிடங்களாக குறைக்கிறது.',
        highlights: [
          'Resumes-ஐ role description-ுடன் ஒப்பிட்டு பொருத்தமானவற்றை காட்டுகிறது.',
          'Skill gaps-ஐ காட்டி shortlisting-ஐ நிமிடங்களில் செய்ய உதவுகிறது.',
        ],
      },
    },
    {
      id: 'jobsim',
      title: 'Job Simulation & Interview Training Portal',
      subtitle: 'Four-round placement trainer',
      aliases: [
        'jobsim',
        'job sim',
        'job simulation',
        'interview training',
        'training portal',
        'placement portal',
        'placement simulation',
        'placement trainer',
        'four round',
        'four-round',
        'maya',
      ],
      summary:
        'Job Simulation & Interview Training Portal is a four-round placement trainer where students practise aptitude, programming, a technical interview and a Maya-led HR interview, then review scored results and attempt history.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'JWT', 'MongoDB (optional)'],
      rounds: [
        {
          name: 'Aptitude',
          detail:
            '20 random questions from a 26-question quant, logical and verbal bank, with a 20-minute server-enforced timer and auto-submit.',
          detailTa:
            '26 கேள்வி bank-ல் இருந்து 20 random கேள்விகள் (quant, logical, verbal); 20 நிமிட server-enforced timer மற்றும் auto-submit.',
        },
        {
          name: 'Programming',
          detail:
            '5 random problems from 10, with Java, JavaScript or Python, sample and full test runs, and a best-score average per problem.',
          detailTa:
            '10 problems-ல் இருந்து 5 random problems; Java, JavaScript அல்லது Python; sample மற்றும் full test runs; ஒவ்வொரு problem-க்கும் best-score average.',
        },
        {
          name: 'Technical interview',
          detail:
            '17 written questions scored on 70% key-concept coverage and 30% completeness, with optional AI evaluation.',
          detailTa:
            '17 எழுத்து கேள்விகள்; 70% key-concept coverage மற்றும் 30% completeness அடிப்படையில் மதிப்பீடு; விருப்பமான AI evaluation.',
        },
        {
          name: 'HR interview with Maya',
          detail:
            '15 role-based HR questions in text or camera/microphone mode, evaluated for relevance, completeness, clarity, confidence and examples.',
          detailTa:
            '15 role-based HR கேள்விகள் text அல்லது camera/microphone mode-ல்; relevance, completeness, clarity, confidence மற்றும் examples அடிப்படையில் மதிப்பீடு.',
        },
      ],
      roleTracks: ['Frontend Developer', 'UI/UX Designer', 'Data Analyst', 'Java Developer'],
      highlights: [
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
        'Timed aptitude round with automatic submission.',
        'Coding round with Java, JavaScript or Python and sample or full test runs.',
        'Technical interview scored on key-concept coverage and completeness.',
        'Maya HR interview in text or camera/microphone mode with follow-up questions.',
        'Role tracks for four target roles.',
        'JWT authentication, admin question management, configurable pass mark and attempt history.',
        'Results dashboard and final placement report PDF.',
        'In-memory storage by default with optional MongoDB persistence.',
      ],
      contribution:
        'Built the full portal: the responsive HTML/CSS/JavaScript interface, Express routes and JWT authentication, four-round scoring logic, role-based question sets, the Maya interview experience, admin tools and results reporting.',
      repo: 'https://github.com/priyankapandiyan2004-cmd/jobsim.git',
      demo: null,
      isLatest: true,
      ta: {
        subtitle: 'நான்கு-round placement trainer',
        summary:
          'Job Simulation & Interview Training Portal என்பது நான்கு-round placement trainer; மாணவர்கள் aptitude, programming, technical interview மற்றும் Maya நடத்தும் HR interview-ஐ பயிற்சி செய்து, மதிப்பெண் முடிவுகளையும் attempt history-யையும் பார்க்கலாம்.',
        highlights: [
          'நான்கு தனித்தனியாக மதிப்பிடப்படும் rounds: aptitude, programming, technical interview மற்றும் Maya HR interview.',
          'Frontend Developer, UI/UX Designer, Data Analyst, Java Developer role tracks ஆதரவு.',
          'JWT authentication, admin console, attempt history மற்றும் final placement report PDF.',
        ],
        problem:
          'Placement தயாரிப்பு பொதுவாக தனித்தனி quizzes, coding sites மற்றும் mock-interview tools-ஆக பிரிந்திருப்பதால், நான்கு rounds-லும் தனது முன்னேற்றத்தை ஒரே இடத்தில் மாணவர்கள் பார்க்க முடிவதில்லை.',
        objectives: [
          'Aptitude, programming, technical மற்றும் HR பயிற்சியை ஒரே placement workflow-ல் இணைத்தல்.',
          'ஒவ்வொரு round-ஐயும் server-ல் மதிப்பிட்டு, ஒவ்வொரு attempt-ஐயும் தனியாக வைத்திருத்தல்.',
          'மாணவர்களுக்கு தெளிவான dashboard மற்றும் final report மூலம் placement readiness-ஐ காட்டுதல்.',
        ],
        features: [
          'Auto-submit கொண்ட timed aptitude round.',
          'Java, JavaScript அல்லது Python மற்றும் sample/full test runs கொண்ட coding round.',
          'Key-concept coverage மற்றும் completeness அடிப்படையில் மதிப்பிடப்படும் technical interview.',
          'Text அல்லது camera/microphone mode-ல் follow-up கேள்விகளுடன் Maya HR interview.',
          'நான்கு target roles-க்கான role tracks.',
          'JWT authentication, admin question management, configurable pass mark மற்றும் attempt history.',
          'Results dashboard மற்றும் final placement report PDF.',
          'Default-ஆக in-memory storage; விருப்பமாக MongoDB persistence.',
        ],
        contribution:
          'முழு portal-ஐயும் உருவாக்கியுள்ளார்: responsive HTML/CSS/JavaScript interface, Express routes மற்றும் JWT authentication, நான்கு-round scoring logic, role-based question sets, Maya interview experience, admin tools மற்றும் results reporting.',
      },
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
    summaryTa:
      'கீழ்-கால் செயற்கைக்கால் பயன்படுத்துபவர்களுக்கான skin risk-ஐ முன்னறிவிக்கும் personalised framework-ஐ இந்த ஆராய்ச்சி முன்மொழிகிறது. Socket interface pressure, skin temperature, skin humidity, prosthesis usage duration மற்றும் பயனர் தெரிவிக்கும் அறிகுறிகளை இணைக்கிறது. Random Forest மற்றும் XGBoost மூலம் risk-ஐ Low, Moderate, High என வகைப்படுத்தவும், SHAP மூலம் ஒவ்வொரு முன்னறிவிப்பிற்கும் பின்னால் உள்ள காரணங்களை விளக்கவும் முன்மொழியப்பட்டுள்ளது.',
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

  certifications: certificateRecords.map(({ title, issuer, date, category }) => ({
    title,
    issuer,
    date,
    category,
  })),

  internships: [
    {
      title: 'ILIFE Technology — Industrial Internship',
      detail: 'Internship in PHP with MySQL, plus implant training in full-stack development.',
      detailTa: 'PHP உடன் MySQL internship; full-stack development-ல் implant training.',
      type: 'Internship',
    },
    {
      title: 'Sensor Technology Internship — HCIICT, Holy Cross College',
      detail: 'Practical exposure to sensor technologies and their integration in real-world embedded systems.',
      detailTa:
        'Sensor technologies மற்றும் real-world embedded systems-ல் அவற்றின் integration பற்றிய நடைமுறை அனுபவம்.',
      type: 'Internship',
    },
    {
      title: 'Ailaysa — Applied Generative AI & Application Development Internship',
      detail: 'Completed a 30-hour internship from 05 August 2026 to 26 August 2026.',
      detailTa: '05 August 2026 முதல் 26 August 2026 வரை 30 மணி நேர internship முடித்துள்ளார்.',
      type: 'Internship',
    },
    {
      title: 'Hitakey Tech Solution Pvt Ltd — Implant Training',
      detail: 'Completed implant training; the certificate is included in the portfolio.',
      detailTa: 'Implant training முடித்துள்ளார்; certificate portfolio-ல் உள்ளது.',
      type: 'Training',
    },
    {
      title: 'METS Computer Education — Certification Training',
      detail: 'Certified training in Java with OOPs concepts and frontend development.',
      detailTa: 'Java with OOPs concepts மற்றும் frontend development-ல் certified training.',
      type: 'Training',
    },
    {
      title: 'T4TEQ — Power BI & Data Visualization Training',
      detail: 'Training in data visualization and dashboard creation using Power BI (February 2025).',
      detailTa:
        'Power BI பயன்படுத்தி data visualization மற்றும் dashboard creation training (February 2025).',
      type: 'Training',
    },
    {
      title: 'T4TEQ — Data Analytics Training',
      detail: 'Training in data analysis concepts, techniques and tools (February 2026).',
      detailTa: 'Data analysis concepts, techniques மற்றும் tools training (February 2026).',
      type: 'Training',
    },
  ],

  experience: [
    {
      title: 'ILIFE Technology — Industrial Internship',
      detail: 'Internship in PHP with MySQL, plus implant training in full-stack development.',
    },
    {
      title: 'Sensor Technology Internship — HCIICT, Holy Cross College',
      detail: 'Practical exposure to sensor technologies and their integration in real-world embedded systems.',
    },
    {
      title: 'METS Computer Education — Certification Training',
      detail: 'Certified training in Java with OOPs concepts and frontend development.',
    },
  ],

  hiring: {
    headline:
      'Priyanka is a strong early-career candidate because she combines full-stack development, UI/UX design and data analytics with practical project work.',
    reasons: [
      'She has built five practical projects across web, AI and career-training tools.',
      'She works across React, Node.js, MongoDB, Python and SQL, with UI/UX design in Figma.',
      'She has completed internships in PHP/MySQL, applied generative AI and sensor technology and holds 16 certifications.',
      'She is open to work and building toward full-stack, UI/UX and data roles.',
    ],
    headlineTa:
      'பிரியங்கா full-stack development, UI/UX design மற்றும் data analytics-ஐ நடைமுறை project work-ுடன் இணைக்கும் வலுவான early-career candidate.',
    reasonsTa: [
      'Web, AI மற்றும் career-training tools என ஐந்து நடைமுறை projects உருவாக்கியுள்ளார்.',
      'React, Node.js, MongoDB, Python மற்றும் SQL உடன் வேலை செய்கிறார்; UI/UX design-ல் Figma பயன்படுத்துகிறார்.',
      'PHP/MySQL, applied generative AI மற்றும் sensor technology internships முடித்து 16 certifications பெற்றுள்ளார்.',
      'வேலைக்கு தயாராக உள்ளார்; full-stack, UI/UX மற்றும் data roles நோக்கி பயணிக்கிறார்.',
    ],
  },

  contact: {
    email: 'priyankapandiyan2004@gmail.com',
    linkedin: 'https://www.linkedin.com/in/priyanka-sri-soundrapandiyan-a00ab82a7',
    github: 'https://github.com/priyankapandiyan2004-cmd',
    note: 'Phone and other private personal details are not shared in chat.',
  },
}
