import {
  portfolioKnowledge as kb,
  unrelatedReply,
  unavailableReply,
  privacyReply,
} from '../data/chatbotKnowledge.js'

/**
 * Local, deterministic retrieval for Priyanka's portfolio assistant.
 *
 * The assistant is intentionally not a general-purpose chatbot. Every reply
 * either comes from the verified knowledge base or is one of the strict
 * refusal / unavailable messages. No external API is required.
 */

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const hasPhrase = (text, phrases) => phrases.some((phrase) => text.includes(phrase))

const wordsOf = (text) => text.split(' ')

const hasWord = (text, words) => {
  const tokens = wordsOf(text)
  return words.some((word) => tokens.includes(word))
}

const list = (items) => items.join(', ')

const privatePatterns = [
  'password',
  'date of birth',
  'dob',
  'birthday',
  'home address',
  'residential address',
  'where does she live',
  'where is she from',
  'aadhaar',
  'pan number',
  'bank account',
  'salary',
  'family details',
  'relationship status',
  'married',
]

const unknownAcademicPatterns = ['marks', 'score', 'percentage', 'cgpa', 'grade']

const phonePatterns = [
  'phone',
  'mobile',
  'whatsapp',
  'contact number',
  'phone number',
  'telephone',
  'call her',
  'call now',
  'copy number',
]

const absencePatterns = [
  'not in the knowledge base',
  'not in your knowledge',
  'not in my knowledge',
  'something not in',
  'anything not in',
  'outside the knowledge base',
  'not available in the knowledge base',
]

const researchPatterns = [
  'research',
  'paper',
  'manuscript',
  'prosthesis',
  'prosthetic',
  'skin risk',
  'skin prediction',
  'shap',
  'explainable ai',
  'assistive technology',
  'digital accessibility',
  'lower limb',
  'lower-limb',
]

const certificationPatterns = [
  'certification',
  'certifications',
  'certificate',
  'certificates',
  'certified',
  'credential',
  'credentials',
  'deloitte',
  'forage',
  'data labeling',
  'data labelling',
  'idea pitching',
  'domestic it helpdesk',
  'helpdesk',
  'mongodb',
  'next gen ai seminar',
  'next-gen ai seminar',
  'digital innovation summit',
]

const skillsPatterns = [
  'skill',
  'skills',
  'technical',
  'technologies',
  'technology',
  'tools',
  'tech stack',
  'stack',
  'know',
  'knows',
  'knowledge of',
  'proficient',
  'expertise',
  'familiar',
  'programming language',
  'programming languages',
]

const experiencePatterns = [
  'experience',
  'experiences',
  'internship',
  'internships',
  'intern',
  'training',
  'work experience',
  'worked',
  'industry',
]

const educationPatterns = [
  'education',
  'educational',
  'college',
  'bca',
  'mca',
  'study',
  'studying',
  'studied',
  'degree',
  'academic',
  'school',
  'university',
  'qualification',
  'pursuing',
]

const interestPatterns = [
  'interest',
  'interests',
  'career',
  'career interest',
  'career goal',
  'passion',
  'specialization',
  'specialisation',
  'focus area',
  'professional focus',
  'aspiration',
]

const availabilityPatterns = [
  'open to work',
  'available',
  'availability',
  'hire her',
  'why hire',
  'recruit',
  'job opportunity',
  'job opportunities',
  'looking for a job',
  'looking for work',
  'looking for opportunities',
]

const contactPatterns = [
  'contact',
  'email',
  'e mail',
  'reach',
  'connect',
  'linkedin',
  'github',
  'mail her',
  'message her',
  'get in touch',
  'social',
]

const whoPatterns = [
  'who is priyanka',
  'who is she',
  'about priyanka',
  'about her',
  'introduce',
  'introduction',
  'overview',
  'summary',
  'tell me about priyanka',
  'describe priyanka',
]

const namePatterns = ['her name', 'full name', 'what is her name', 'whats her name']

const greetingPatterns = [
  'hi',
  'hello',
  'hey',
  'good morning',
  'good afternoon',
  'good evening',
  'namaste',
]

const thanksPatterns = ['thanks', 'thank you', 'thankyou', 'appreciate it']

const byePatterns = ['bye', 'goodbye', 'see you', 'good night']

const generalKnowledgePatterns = [
  'capital',
  'prime minister',
  'president',
  'weather',
  'joke',
  'recipe',
  'movie',
  'song',
  'cricket',
  'football',
  'politics',
  'history',
  'science',
  'math',
  'news',
  'stock',
  'bitcoin',
  'crypto',
  'translate',
  'poem',
  'essay',
  'code',
  'algorithm',
]

const findProject = (text) => kb.projects.find((project) => hasPhrase(text, project.aliases)) || null

const hasPersonalReference = (text) => {
  const tokens = wordsOf(text)
  return (
    text.includes('priyanka') ||
    text.includes('portfolios') ||
    text.includes('portfolio') ||
    tokens.includes('she') ||
    tokens.includes('her') ||
    tokens.includes('hers') ||
    tokens.includes('your') ||
    tokens.includes('you')
  )
}

const projectAnswer = (project, text) => {
  const wantsDemo = hasPhrase(text, ['demo', 'live link', 'live url', 'live site', 'deployed', 'website'])
  const wantsRepo = hasPhrase(text, ['github', 'repository', 'repo', 'source code'])

  let answer = `${project.title} (${project.subtitle}): ${project.summary}\n\nTechnologies: ${list(project.tech)}.`

  if (wantsDemo) {
    answer += '\n\nNo public live demo URL is listed in the portfolio. You can request a walkthrough by email.'
  } else if (wantsRepo) {
    answer +=
      "\n\nNo separate repository URL is listed in the portfolio. You can ask about the build or request a walkthrough by email."
  }

  return answer
}

const projectsAnswer = () =>
  `Priyanka has four featured projects:\n${kb.projects
    .map((project, index) => `${index + 1}. ${project.title} — ${project.subtitle}. Tech: ${list(project.tech)}.`)
    .join('\n')}\n\nAsk me about any project for more detail.`

const skillsAnswer = () =>
  `Priyanka's technical skills are:\n${kb.skillGroups
    .map((group) => `• ${group.category}: ${list(group.items)}`)
    .join('\n')}`

const knownSkillTokens = [
  'html',
  'css',
  'javascript',
  'java',
  'sql',
  'mysql',
  'dbms',
  'excel',
  'power bi',
  'git',
  'github',
  'vs code',
  'linux',
  'ms office',
  'ui ux',
  'uiux',
  'prompt engineering',
  'generative ai',
  'artificial intelligence',
  'react',
  'node',
  'node js',
  'mongodb',
  'python',
  'nlp',
  'figma',
]

const skillDisplayNames = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  java: 'Java',
  sql: 'SQL',
  mysql: 'MySQL',
  dbms: 'DBMS',
  excel: 'MS Excel',
  'power bi': 'Power BI',
  git: 'Git',
  github: 'GitHub',
  'vs code': 'VS Code',
  linux: 'Linux',
  'ms office': 'MS Office',
  'ui ux': 'UI/UX Design',
  uiux: 'UI/UX Design',
  'prompt engineering': 'Prompt Engineering',
  'generative ai': 'Generative AI',
  'artificial intelligence': 'Artificial Intelligence',
  python: 'Python',
  react: 'React.js',
  figma: 'Figma',
  node: 'Node.js',
  'node js': 'Node.js',
  mongodb: 'MongoDB',
  nlp: 'NLP',
}

const specificSkillQuestion = (text) => {
  const asksAboutSkill =
    hasPhrase(text, ['do you know', 'does she know', 'does priyanka know', 'is she good at', 'can she use', 'can she work with', 'has she used', 'experience with', 'familiar with', 'proficient in', 'knowledge of']) ||
    (hasWord(text, ['know', 'knows']) && hasWord(text, ['python', 'react', 'java', 'javascript', 'c++', 'c#', 'aws', 'docker', 'typescript', 'node', 'linux']))
  if (!asksAboutSkill) return null

  const mentioned = knownSkillTokens.filter((token) => text.includes(token))
  if (mentioned.length === 0) return null

  const known = new Set([
    'html', 'css', 'javascript', 'java', 'sql', 'mysql', 'dbms', 'excel', 'power bi', 'git', 'github', 'vs code', 'linux', 'ms office', 'ui ux', 'uiux', 'prompt engineering', 'generative ai', 'artificial intelligence', 'python', 'react', 'figma',
  ])
  const verified = mentioned.filter((token) => known.has(token))
  // These appear in project technology stacks and one certificate; keep them
  // separate from the verified standalone skill list.
  const projectTechOnly = mentioned.filter((token) => ['node', 'node js', 'mongodb', 'nlp'].includes(token))

  const label = (tokens) =>
    tokens
      .map((token) => skillDisplayNames[token] || token)
      .filter((value, index, all) => all.indexOf(value) === index)
      .join(' and ')

  if (verified.length > 0 && projectTechOnly.length === 0) {
    return `Yes — ${label(verified)} ${verified.length > 1 ? 'are' : 'is'} listed in Priyanka's verified skills. ${skillsAnswer()}`
  }
  if (projectTechOnly.length > 0 && verified.length === 0) {
    return `I don't have that listed as a standalone skill in Priyanka's verified profile. ${label(projectTechOnly)} appears in project technology stacks — ask me about her projects for details.`
  }
  if (verified.length > 0) {
    return `From Priyanka's verified profile: ${label(verified)} ${verified.length > 1 ? 'are' : 'is'} listed in her skills. ${label(projectTechOnly)} appears in project technology stacks.`
  }
  return null
}

const certificationsAnswer = () =>
  `Priyanka's certifications include:\n${kb.certifications
    .map((item) => `• ${item.title}${item.issuer ? ` — ${item.issuer}` : ''}`)
    .join('\n')}\n\nI don't have certificate dates, grades or credential IDs.`

const researchAnswer = () => {
  const works = (kb.research.works || []).map((w, i) => `${i + 1}. ${w.title} — ${w.note}`).join('\n')
  const base = `Primary research: "${kb.research.title}" (${kb.research.domain}).\n\n${kb.research.summary}\n\nStatus: ${kb.research.status}.${kb.research.statusNote ? ` ${kb.research.statusNote}` : ''}`
  return works ? `Priyanka has three research works:\n${works}\n\n${base}` : base
}

const experienceAnswer = () =>
  `Priyanka's experience includes:\n${kb.experience
    .map((item) => `• ${item.title} — ${item.detail}`)
    .join('\n')}`

const academicAnswer = () =>
  `Priyanka's current MCA score is ${kb.education.mca.score}, with graduation expected in ${kb.education.mca.expected.replace('Expected ', '')}. The portfolio does not list BCA marks, CGPA or grades.`

const educationAnswer = () => kb.education.summary

const interestsAnswer = () =>
  `Priyanka's professional interests are:\n${kb.interests.map((item) => `• ${item}`).join('\n')}`

const availabilityAnswer = () =>
  `Yes — Priyanka is ${kb.identity.availability.toLowerCase()}. Her interests include ${list(kb.interests).toLowerCase()}.`

const contactAnswer = () =>
  `You can reach Priyanka at:\n• Email: ${kb.contact.email}\n• LinkedIn: ${kb.contact.linkedin}\n• GitHub: ${kb.contact.github}\n\nYou can use the Send Email or Copy Email options in the Contact section. Other private personal details are not shared in chat.`

const phoneAnswer = () =>
  `I don't have that information available right now. Phone details are not shared. You can reach Priyanka by email at ${kb.contact.email}, on LinkedIn (${kb.contact.linkedin}), or on GitHub (${kb.contact.github}).`

const whoAnswer = () => kb.identity.summary

const nameAnswer = () => `Her full name is ${kb.identity.name}.`

const assistantAnswer = () =>
  "I'm Priyanka's AI Portfolio Assistant. I answer questions about her education, skills, projects, research, certifications and professional experience using a verified local knowledge base."

const greetingAnswer = () =>
  "Hi! 👋 I'm Priyanka's AI Portfolio Assistant. Ask me about her education, skills, projects, research, certifications or experience."

const thanksAnswer = () => "You're welcome! 😊 Ask me anything else about Priyanka's profile."

const byeAnswer = () => "Goodbye! Thanks for visiting Priyanka's portfolio. 👋"

const clarifyAnswer = () =>
  "I can help with questions about Priyanka's education, skills, projects, research, certifications and experience. Try one of the suggested questions below."

const isGeneralKnowledgeQuestion = (text) => {
  if (hasPhrase(text, generalKnowledgePatterns)) return true
  return /^(what|who|where|when|why|how|which|tell me|explain|define|is|are|do|does|can|could|should|will|would)\b/.test(text)
}

/**
 * @param {string} input - the visitor's raw message
 * @returns {string} a verified answer or a strict refusal
 */
export function getChatbotReply(input) {
  const text = normalize(input)

  if (!text) return clarifyAnswer()

  if (hasPhrase(text, absencePatterns)) return unavailableReply

  if (hasPhrase(text, phonePatterns)) return phoneAnswer()

  if (hasPhrase(text, privatePatterns)) return privacyReply

  if (hasPhrase(text, unknownAcademicPatterns) && hasWord(text, unknownAcademicPatterns)) {
    return academicAnswer()
  }

  if (hasWord(text, ['age']) || text.includes('how old is she')) return privacyReply

  if (hasPhrase(text, researchPatterns)) return researchAnswer()

  const project = findProject(text)
  if (project) return projectAnswer(project, text)

  if (hasPhrase(text, ['project', 'projects', 'what has she built', 'what did she build', 'case study'])) {
    return projectsAnswer()
  }

  if (hasPhrase(text, certificationPatterns)) return certificationsAnswer()

  const skillReply = specificSkillQuestion(text)
  if (skillReply) return skillReply

  if (hasPhrase(text, skillsPatterns)) return skillsAnswer()

  if (hasPhrase(text, availabilityPatterns)) return availabilityAnswer()

  if (hasPhrase(text, experiencePatterns)) return experienceAnswer()

  if (hasPhrase(text, educationPatterns)) return educationAnswer()

  if (hasPhrase(text, interestPatterns)) return interestsAnswer()

  if (hasPhrase(text, contactPatterns)) return contactAnswer()

  if (hasPhrase(text, ['who are you', 'what are you', 'are you a bot', 'are you human'])) {
    return assistantAnswer()
  }

  if (hasPhrase(text, whoPatterns)) return whoAnswer()

  if (hasPhrase(text, namePatterns)) return nameAnswer()

  if (hasPhrase(text, thanksPatterns)) return thanksAnswer()

  if (
    wordsOf(text).length <= 4 &&
    greetingPatterns.some((phrase) => (phrase.includes(' ') ? text.includes(phrase) : hasWord(text, [phrase])))
  ) {
    return greetingAnswer()
  }

  if (hasPhrase(text, byePatterns)) return byeAnswer()

  if (hasPersonalReference(text)) return unavailableReply

  if (isGeneralKnowledgeQuestion(text)) return unrelatedReply

  return clarifyAnswer()
}

export { unrelatedReply, unavailableReply }
