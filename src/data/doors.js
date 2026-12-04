import { profile } from './portfolio.js'

export const entrance = {
  name: 'Priyanka Sri Soundrapandiyan',
  eyebrow: '3D INTERACTIVE PORTFOLIO / 2026',
  tagline: 'Welcome to My Creative Portfolio',
  description:
    'Five doors, five chapters. Step through the entrance and explore the work, the skills and the research behind the person.',
  meta: ['PURPLE / BLUE / VIOLET', 'FIVE DOORS', 'BUILT WITH REACT + CSS 3D'],
}

export const doors = [
  {
    id: 'projects',
    index: '01',
    label: 'MY PROJECTS',
    short: 'Four builds',
    icon: 'projects',
    tone: 'violet',
    accent: '#c4a8ff',
    accent2: '#7ee8f0',
    eyebrow: 'Door 01 / Selected work',
    contentTitle: 'My Projects',
    contentIntro:
      'Full-stack platforms and AI tools I have designed and built — each one starts with a real, everyday problem.',
    panel: {
      projects: [
        {
          title: 'On-Road Vehicle Breakdown Analysis',
          subtitle: 'Roadside assistance platform',
          summary:
            'A real-time roadside assistance platform that connects stranded drivers with nearby service providers and keeps breakdown requests organised.',
          tech: ['React.js', 'Node.js', 'MongoDB'],
          demo: null,
          glyph: 'car',
          tag: 'Full-stack · Mobility',
        },
        {
          title: 'Real Estate Website',
          subtitle: 'Property discovery',
          summary:
            'A responsive property website for browsing listings, exploring property details and connecting interested buyers with sellers.',
          tech: ['HTML', 'CSS', 'JavaScript'],
          demo: null,
          glyph: 'building',
          tag: 'Web · Real Estate',
        },
        {
          title: 'DocuClean AI',
          subtitle: 'AI Document Cleaner',
          summary:
            'An AI-assisted workspace that turns messy documents into clean, structured text — clearing noise, normalising formatting and surfacing the content that matters.',
          tech: ['React.js', 'Python', 'Generative AI'],
          demo: null,
          glyph: 'fileText',
          tag: 'AI · Productivity',
        },
        {
          title: 'AI Resume Screener',
          subtitle: 'Smarter shortlisting',
          summary:
            'Ranks and summarises candidate resumes against a role description, highlighting skill matches and gaps so shortlisting takes minutes instead of hours.',
          tech: ['React.js', 'Node.js', 'NLP'],
          demo: null,
          glyph: 'scanSearch',
          tag: 'AI · Hiring',
        },
      ],
    },
  },
  {
    id: 'skills',
    index: '02',
    label: 'MY SKILLS',
    short: 'Eight disciplines',
    icon: 'skills',
    tone: 'blue',
    accent: '#7ddff0',
    accent2: '#5fd4d8',
    eyebrow: 'Door 02 / Capabilities',
    contentTitle: 'My Skills',
    contentIntro:
      'The languages, tools and ways of thinking I use to move from an idea to a shipped, readable interface.',
    panel: {
      skills: [
        {
          title: 'Frontend Development',
          icon: 'layers',
          items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
          note: 'Responsive interfaces and component systems.',
        },
        {
          title: 'Programming',
          icon: 'code',
          items: ['Java (Basic)', 'Python'],
          note: 'Problem solving with clean, readable logic.',
        },
        {
          title: 'Database',
          icon: 'database',
          items: ['SQL', 'MySQL', 'DBMS'],
          note: 'Relational modelling, queries and data integrity.',
        },
        {
          title: 'Data Analytics',
          icon: 'chart',
          items: ['MS Excel', 'Power BI'],
          note: 'Cleaning, exploring and visualising data.',
        },
        {
          title: 'UI/UX Design',
          icon: 'pen',
          items: ['UI/UX Design', 'Figma'],
          note: 'Wireframes, prototypes and usable flows.',
        },
        {
          title: 'Artificial Intelligence',
          icon: 'brain',
          items: ['Generative AI'],
          note: 'Practical use of modern AI models.',
        },
        {
          title: 'Prompt Engineering',
          icon: 'sparkles',
          items: ['Prompt Engineering'],
          note: 'Structuring instructions for reliable output.',
        },
        {
          title: 'Tools & Environment',
          icon: 'wrench',
          items: ['Git', 'GitHub', 'VS Code', 'Linux', 'MS Office'],
          note: 'Version control, editors, Linux and office productivity.',
        },
      ],
    },
  },
  {
    id: 'certifications',
    index: '03',
    label: 'CERTIFICATIONS',
    short: 'Seven credentials',
    icon: 'certifications',
    tone: 'gold',
    accent: '#f3d9b0',
    accent2: '#f0b87a',
    eyebrow: 'Door 03 / Credentials',
    contentTitle: 'Certifications',
    contentIntro:
      'Courses, simulations and internships that shaped how I work. Original certificate files open directly where they are available.',
    panel: {
      note: 'Two original certificate PDFs are included in this portfolio. The remaining five records have no uploaded file yet and are shown as records only — no certificate has been recreated or invented.',
      certifications: [
        {
          title: 'Deloitte Data Analytics Job Simulation',
          issuer: 'Deloitte · Forage',
          icon: 'chart',
          file: 'certificates/deloitte-data-analytics.pdf',
        },
        {
          title: 'Data Labeling',
          issuer: 'Forage',
          icon: 'tag',
          file: 'certificates/forage-data-labeling.pdf',
        },
        {
          title: 'Idea Pitching',
          issuer: "Web Scintillators '25 · Holy Cross College",
          icon: 'award',
          file: null,
        },
        {
          title: 'Domestic IT Helpdesk Attendant',
          issuer: 'PMKVY · SSC/Q0110',
          icon: 'monitor',
          file: null,
        },
        {
          title: 'Introduction to MongoDB',
          issuer: 'MongoDB Certified',
          icon: 'database',
          file: null,
        },
        {
          title: 'Next-Gen AI Seminar',
          issuer: 'Holy Cross College, 2025',
          icon: 'sparkles',
          file: null,
        },
        {
          title: 'Digital Innovation Summit',
          issuer: 'Holy Cross College, 2025',
          icon: 'graduationCap',
          file: null,
        },
      ],
    },
  },
  {
    id: 'research',
    index: '04',
    label: 'MY RESEARCH',
    short: 'Three works',
    icon: 'research',
    tone: 'violet',
    accent: '#d8a6e8',
    accent2: '#b59af5',
    eyebrow: 'Door 04 / Research',
    contentTitle: 'My Research',
    contentIntro:
      'Three research works across explainable AI, sensor-based safety and healthcare — presented as separate studies with their own focus.',
    panel: {
      research: {
        title:
          'Explainable AI-Based Skin Risk Prediction for Lower-Limb Prosthesis Users',
        domain: 'Assistive Technology and Digital Accessibility',
        status: 'Presented at an International Conference',
        statusNote:
          'This work is a conceptual framework. No dataset has been collected and no model has been trained, tested or evaluated yet. Performance and clinical value remain to be established.',
        abstract:
          'People who use lower-limb prostheses may develop skin problems on the residual limb — pressure injuries, redness, irritation, friction damage and excess moisture. These problems can affect comfort, wearing time, mobility and quality of life. This paper proposes a personalised skin risk prediction framework that combines socket interface pressure, skin temperature, skin humidity, prosthesis usage duration and user-reported symptoms. Random Forest and XGBoost are proposed as candidate models to classify risk as Low, Moderate or High, while SHAP is proposed to explain the factors behind each prediction.',
        focus: [
          'SHAP-based Explainable AI',
          'Skin risk prediction',
          'Multimodal sensing',
          'Personalised baselines',
          'Assistive technology',
        ],
        inputs: [
          { label: 'Socket interface pressure', icon: 'gauge', note: 'Pressure sensors' },
          { label: 'Skin temperature', icon: 'temp', note: 'Wearable sensors' },
          { label: 'Skin humidity', icon: 'drop', note: 'Moisture sensors' },
          { label: 'Prosthesis usage duration', icon: 'clock', note: 'IMU or usage log' },
          { label: 'User-reported symptoms', icon: 'clipboard', note: 'Structured questionnaire' },
        ],
        paper: {
          file: 'research/skin-risk-prediction-paper.pdf',
          label: 'Preview manuscript',
        },
        works: [
          {
            id: 'skin-risk',
            title:
              'Explainable AI-Based Skin Risk Prediction for Lower-Limb Prosthesis Users',
            status: 'PRIMARY RESEARCH · INTERNATIONAL CONFERENCE',
            badge: 'PRIMARY RESEARCH',
            focus: 'SHAP-based Explainable AI for skin risk prediction',
            summary:
              'A conceptual, personalised framework that combines socket pressure, skin temperature, humidity, usage duration and reported symptoms to assess skin risk with explainable AI.',
            icon: 'brain',
            tone: 'violet',
            featured: true,
          },
          {
            id: 'fire-detection',
            title: 'IoT Based Fire Detection and Alert System',
            status: 'SENSOR SYSTEMS · ENVIRONMENTAL MONITORING',
            badge: 'IOT SENSORS',
            focus: 'Sensor-based fire detection and timely alerts',
            summary:
              'A sensor-based system for environmental monitoring that detects fire conditions and provides timely alerts.',
            icon: 'cpu',
            tone: 'teal',
          },
          {
            id: 'healthcare-ai',
            title: 'The Role of AI in Improving Healthcare System',
            status: 'HEALTHCARE AI · APPLIED RESEARCH',
            badge: 'HEALTHCARE AI',
            focus: 'AI-supported healthcare services and data-informed decisions',
            summary:
              'An exploration of how AI can support healthcare services and data-informed decisions.',
            icon: 'activity',
            tone: 'pink',
          },
        ],
      },
    },
  },
  {
    id: 'about',
    index: '05',
    label: 'ABOUT ME',
    short: 'The person',
    icon: 'about',
    tone: 'silver',
    accent: '#b7c8ff',
    accent2: '#8ea2e8',
    eyebrow: 'Door 05 / The person',
    contentTitle: 'About Me',
    contentIntro:
      'A builder with a designer’s eye and an analyst’s curiosity — currently finishing my MCA and looking for the next team to grow with.',
    panel: {
      about: {
        intro: profile.intro,
        lead: 'Motivated MCA student with strong skills in Full-Stack Development, UI/UX Design and Data Analytics.',
        education: [
          {
            label: 'CURRENT',
            degree: 'MCA — Master of Computer Applications',
            school: 'Holy Cross College',
            detail: 'Expected 2027 · 76%',
            note: 'Advanced computing, software engineering and applied data systems.',
          },
          {
            label: 'FOUNDATION',
            degree: 'BCA — Bachelor of Computer Applications',
            school: 'Undergraduate study',
            detail: 'Computer applications',
            note: 'The base for programming, databases and application development.',
          },
        ],
        pillars: [
          {
            title: 'Full-stack thinking',
            text: 'From database shape to the final pixel — I like owning the whole flow.',
          },
          {
            title: 'Human-centred interfaces',
            text: 'Wireframes, prototypes and flows that make the next step obvious.',
          },
          {
            title: 'Data-backed decisions',
            text: 'Turning raw numbers into clear stories and better product choices.',
          },
        ],
        languages: ['Tamil', 'English'],
        availability: profile.availability,
        links: [
          { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: 'mail' },
          { label: 'GitHub', value: 'priyankapandiyan2004-cmd', href: profile.github, icon: 'github' },
          { label: 'LinkedIn', value: 'Priyanka Sri Soundrapandiyan', href: profile.linkedin, icon: 'linkedin' },
        ],
      },
    },
  },
]
