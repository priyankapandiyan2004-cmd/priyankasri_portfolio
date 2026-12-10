import {
  portfolioKnowledge as kb,
  unrelatedReply,
  unavailableReply,
  privacyReply,
  getSuggestedQuestions,
} from '../data/chatbotKnowledge.js'

/**
 * Local, deterministic retrieval for Priyanka's portfolio assistant.
 *
 * The assistant is intentionally not a general-purpose chatbot. Every reply
 * either comes from the verified knowledge base or is one of the strict
 * refusal / unavailable messages. No external API is required.
 *
 * A small conversation state is kept so short follow-ups such as
 * "tell me more", "what are its features?" or "and the tech?" refer back to
 * the project or topic the visitor was just discussing. The active language
 * (English or Tamil) is remembered for the whole conversation.
 */

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

// Tamil questions are mapped onto the same English intents the matcher uses.
// This lets visitors type or dictate in Tamil while every answer stays verified.
const TAMIL_INTENT_HINTS = [
  [/(வணக்கம்|ஹலோ|ஹாய்)/g, ' hi '],
  [/(நன்றி|நன்னி)/g, ' thanks '],
  [/(பிரியங்காவை|பிரியங்காவின்|பிரியங்கா)\s*(பற்றி|பத்தி|யார்)/g, ' about priyanka '],
  [/(அவர்|அவளை|அவரை)\s*(யார்)/g, ' who is she '],
  [/(உங்களை|உங்கள்)\s*(பற்றி)/g, ' about you '],
  [/(பிரியங்காவை|பிரியங்காவின்|பிரியங்கா|பிரியங்காவிடம்)/g, ' priyanka '],
  [/(இதன்|அதன்)/g, ' its '],
  [/(இதில்|இது|இந்த|அதில்|அது|அந்த)/g, ' this '],
  [/(படிப்பு|கல்வி|படித்த|கல்லூரி|பாடம்|பட்டம்|படிக்கிறார்)/g, ' education '],
  [/(தொழில்நுட்பம்|திறன்|திறமை|திறன்கள்)/g, ' skills '],
  [/(திட்டங்கள்|திட்டம்|ப்ராஜெக்ட்)/g, ' projects '],
  [/(சான்றிதழ்கள்|சான்றிதழ்|சர்டிபிகேட்)/g, ' certifications '],
  [/(அனுபவம்|பயிற்சி|இன்டர்ன்ஷிப்)/g, ' experience '],
  [/(ஆராய்ச்சி|ஆய்வு)/g, ' research '],
  [/(தொடர்பு|மின்னஞ்சல்|மெயில்)/g, ' contact '],
  [/(வேலைவாய்ப்பு|வேலை|வாய்ப்பு|உத்யோகம்)/g, ' job opportunities '],
  [/(ஆர்வம்|ஆர்வங்கள்|விருப்பம்)/g, ' interests '],
  [/(பற்றி|விவரம்|சொல்லுங்கள்|கூறுங்கள்)/g, ' about '],
  [/(சமீபத்திய|புதிய|அண்மைய)/g, ' latest '],
  [/(எந்த|எது|எவை)/g, ' which '],
  [/(எத்தனை)/g, ' how many '],
  [/(என்ன)/g, ' what '],
  [/(எங்கு)/g, ' where '],
  [/(யார்)/g, ' who '],
  [/(ஏன்)/g, ' why '],
  [/(எப்படி)/g, ' how '],
  [/(தெரியுமா|பயன்படுத்துவீர்களா|பிடிக்குமா)/g, ' know '],
]

const applyTamilHints = (text) =>
  TAMIL_INTENT_HINTS.reduce((current, [pattern, replacement]) => current.replace(pattern, replacement), text)
    .replace(/\s+/g, ' ')
    .trim()

const hasPhrase = (text, phrases) => phrases.some((phrase) => text.includes(phrase))

const wordsOf = (text) => text.split(' ')

const hasWord = (text, words) => {
  const tokens = wordsOf(text)
  return words.some((word) => tokens.includes(word))
}

const hasAnyWord = (text, words) => hasWord(text, words)

const list = (items) => items.join(', ')

const dedupe = (items) => items.filter((value, index, all) => all.indexOf(value) === index)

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

const hobbiesPatterns = ['hobby', 'hobbies', 'free time', 'spare time', 'favourite movie', 'favorite movie']

const resumePatterns = [
  'her resume',
  'her cv',
  'download resume',
  'download her resume',
  'see her resume',
  'view her resume',
  'share her resume',
  'where is her resume',
  'resume link',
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
  'fire detection',
  'healthcare ai',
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
  'tata consultancy',
  'nptel',
  'simplilearn',
  'azure fundamentals',
  'data labeling',
  'data labelling',
  'idea pitching',
  'domestic it helpdesk',
  'helpdesk',
  'pmkvy',
  'mongodb certification',
  'next gen ai seminar',
  'next-gen ai seminar',
  'digital innovation summit',
  'linkedin learning',
]

const skillsPatterns = [
  'skill',
  'skills',
  'technical',
  'technologies',
  'technology',
  'tech stack',
  'stack',
  'proficient',
  'expertise',
  'familiar',
  'programming language',
  'programming languages',
  'capabilities',
  'good at',
  'what can she do',
]

const toolsPatterns = ['tool', 'tools', 'software', 'applications', 'platform', 'platforms', 'environment']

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

const internshipEmployerPatterns = [
  'ilife',
  'ailaysa',
  'hitakey',
  'mets',
  'hciict',
  'sensor technology',
  't4teq',
  't4 teq',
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
  'where did she study',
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
  'what roles',
  'which roles',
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

const hiringPatterns = [
  'why should we hire',
  'why should i hire',
  'why hire her',
  'why hire',
  'why priyanka',
  'good fit',
  'right fit',
  'suitable',
  'strong candidate',
  'her strengths',
  'what makes her',
  'reason to hire',
  'what does she bring',
  'should we hire',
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
  'about yourself',
  'about you',
  'tell me about you',
  'introduce',
  'introduction',
  'overview',
  'summary',
  'tell me about priyanka',
  'describe priyanka',
  'background',
  'what does she do',
  'what does priyanka do',
  'what is her role',
  'what is her profession',
  'her profession',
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

const latestProjectPatterns = [
  'latest project',
  'newest project',
  'recent project',
  'most recent project',
  'last project',
  'latest build',
  'newest build',
  'new project',
  'newest work',
  'what has she built recently',
  'what did she build recently',
  'which project is new',
]

const roundsPatterns = [
  'four rounds',
  'four preparation rounds',
  'preparation rounds',
  'assessment rounds',
  'what rounds',
  'which rounds',
  'how many rounds',
  'fourth round',
  'final round',
  'extra round',
  'additional round',
  'technical round',
  'hr round',
  'aptitude round',
  'coding round',
  'programming round',
]

const projectRoundPatterns = ['round', 'rounds', 'stages', 'assessments']

const awardPatterns = ['award', 'awards', 'achievement', 'achievements', 'prize', 'won', 'winner']

const languagePatterns = ['language', 'languages', 'speak']

const jobPatterns = ['current job', 'current company', 'where does she work', 'employed', 'full time', 'full-time', 'job now']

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
  'algorithm',
]

const findProject = (text) =>
  kb.projects.find((project) => hasPhrase(text, project.aliases)) || null

const projectById = (id) => kb.projects.find((project) => project.id === id) || null

const hasPersonalReference = (text) => {
  const tokens = wordsOf(text)
  return (
    text.includes('priyanka') ||
    text.includes('portfolio') ||
    tokens.includes('she') ||
    tokens.includes('her') ||
    tokens.includes('hers') ||
    tokens.includes('your') ||
    tokens.includes('you')
  )
}

const wantsRepo = (text) => hasPhrase(text, ['github', 'repository', 'repo', 'source code', 'code base', 'codebase'])

const wantsDemo = (text) =>
  hasPhrase(text, ['demo', 'live link', 'live url', 'live site', 'deployed', 'deployment', 'try it'])

const wantsRounds = (text) => hasAnyWord(text, projectRoundPatterns) || hasPhrase(text, roundsPatterns)

const wantsFeatures = (text) => hasPhrase(text, ['features', 'feature', 'what does it do', 'how does it work', 'what can it do'])

const wantsProblem = (text) => hasPhrase(text, ['problem', 'why did she build', 'why was it built', 'pain point', 'challenge'])

const wantsObjectives = (text) => hasPhrase(text, ['objective', 'objectives', 'goal', 'goals', 'aim'])

const wantsTech = (text) =>
  hasPhrase(text, ['tech', 'stack', 'technologies', 'technology', 'built with', 'made with', 'framework', 'frameworks'])

const wantsContribution = (text) =>
  hasPhrase(text, ['contribution', 'her role', 'what did she do', 'what she did', 'built by', 'who built'])

const wantsRoleTracks = (text) => hasPhrase(text, ['roles', 'role tracks', 'job roles', 'target roles', 'which roles'])

// ---------------------------------------------------------------------------
// Language helpers
// ---------------------------------------------------------------------------

const isTamil = (lang) => lang === 'ta'

// The engine is synchronous and single-threaded: each call sets the active
// language before building a reply, so answer builders can stay parameter-free.
let currentLang = 'en'
const ta = () => currentLang === 'ta'
const say = (en, tam) => (ta() ? tam : en)

const unrelated = () =>
  say(
    unrelatedReply,
    'மன்னிக்கவும், பிரியங்காவின் profile, education, skills, projects, internships, certifications, research மற்றும் தொழில்முறை அனுபவம் தொடர்பான கேள்விகளுக்கு மட்டுமே என்னால் பதிலளிக்க முடியும்.',
  )

const unavailable = () => say(unavailableReply, 'இந்த தகவல் என்னிடம் இப்போது இல்லை.')

const privacy = () =>
  say(
    privacyReply,
    'இந்த தகவல் என்னிடம் இப்போது இல்லை. நான் தொழில்முறை portfolio தகவல்களை மட்டுமே பகிர்கிறேன், தனிப்பட்ட தகவல்களை அல்ல.',
  )

const localizedProject = (project) => (ta() && project?.ta ? project.ta : null)

// ---------------------------------------------------------------------------
// Answer builders
// ---------------------------------------------------------------------------

const roundsAnswer = (project = projectById(kb.latestProjectId)) => {
  if (!project?.rounds) return unavailable()
  return say(
    `${project.title} has four preparation rounds:\n${project.rounds
      .map((round, index) => `${index + 1}. ${round.name} — ${round.detail}`)
      .join('\n')}\n\nAll four are available immediately and can be attempted independently.`,
    `${project.title}-ல் நான்கு preparation rounds உள்ளன:\n${project.rounds
      .map((round, index) => `${index + 1}. ${round.name} — ${round.detailTa || round.detail}`)
      .join('\n')}\n\nநான்கு rounds-ம் உடனடியாக கிடைக்கும்; தனித்தனியாக முயற்சி செய்யலாம்.`,
  )
}

const mayaAnswer = () =>
  say(
    'Maya is the HR interviewer inside Priyanka’s JobSim portal. She runs the fourth round: 15 role-based HR questions in text or camera/microphone mode, with feedback and follow-up questions. Maya is an interface assistant, not a separate product.',
    'Maya என்பது பிரியங்காவின் JobSim portal-ல் உள்ள HR interviewer. அவர் நான்காவது round-ஐ நடத்துகிறார்: 15 role-based HR கேள்விகள் text அல்லது camera/microphone mode-ல், feedback மற்றும் follow-up கேள்விகளுடன். Maya ஒரு interface assistant, தனி product அல்ல.',
  )

const projectAnswer = (project, text) => {
  const local = localizedProject(project)
  const subtitle = local?.subtitle || project.subtitle
  const summaryBase = local?.summary || project.summary
  const features = local?.features || project.features
  const objectives = local?.objectives || project.objectives
  const problem = local?.problem || project.problem
  const contribution = local?.contribution || project.contribution
  const highlights = local?.highlights || project.highlights

  if (wantsRounds(text) && project.rounds) return roundsAnswer(project)
  if (wantsRoleTracks(text) && project.roleTracks) {
    return say(
      `${project.title} supports four role tracks: ${list(project.roleTracks)}. ${summaryBase}`,
      `${project.title} நான்கு role tracks-ஐ ஆதரிக்கிறது: ${list(project.roleTracks)}. ${summaryBase}`,
    )
  }
  if (wantsProblem(text) && problem) {
    return say(`The problem: ${problem}`, `சிக்கல்: ${problem}`)
  }
  if (wantsObjectives(text) && objectives) {
    return say(
      `${project.title} objectives:\n${objectives.map((item) => `• ${item}`).join('\n')}`,
      `${project.title} objectives:\n${objectives.map((item) => `• ${item}`).join('\n')}`,
    )
  }
  if (wantsFeatures(text) && features) {
    return say(
      `${project.title} features:\n${features.map((item) => `• ${item}`).join('\n')}`,
      `${project.title} features:\n${features.map((item) => `• ${item}`).join('\n')}`,
    )
  }
  if (wantsContribution(text) && contribution) {
    return contribution
  }
  if (wantsRepo(text)) {
    return project.repo
      ? say(
          `The source code is on GitHub: ${project.repo}`,
          `Source code GitHub-ல் உள்ளது: ${project.repo}`,
        )
      : say(
          'No separate repository URL is listed in the portfolio for this project. You can ask about the build or request a walkthrough by email.',
          'இந்த project-க்கு portfolio-ல் தனி repository URL இல்லை. Build பற்றி கேட்கலாம் அல்லது மின்னஞ்சல் மூலம் walkthrough கேட்கலாம்.',
        )
  }
  if (wantsDemo(text)) {
    const repoNote = project.repo
      ? say(` The source code is at ${project.repo}.`, ` Source code: ${project.repo}.`)
      : ''
    return say(
      `No public live demo URL is listed in the portfolio for this project.${repoNote} You can also request a walkthrough by email.`,
      `இந்த project-க்கு portfolio-ல் public live demo URL இல்லை.${repoNote} மின்னஞ்சல் மூலம் walkthrough கேட்கலாம்.`,
    )
  }
  if (wantsTech(text)) {
    return say(
      `${project.title} is built with ${list(project.tech)}.`,
      `${project.title} இவற்றைப் பயன்படுத்தி உருவாக்கப்பட்டுள்ளது: ${list(project.tech)}.`,
    )
  }

  const summary = summaryBase.startsWith(`${project.title} is `)
    ? summaryBase.slice(project.title.length + 4)
    : summaryBase

  let answer = `${project.title} (${subtitle}): ${summary}`

  if (project.rounds) {
    answer += say(
      `\n\nIt runs four rounds: ${project.rounds.map((round) => round.name).join(', ')}.`,
      `\n\nஇதில் நான்கு rounds: ${project.rounds.map((round) => round.name).join(', ')}.`,
    )
    answer += say(`\nRole tracks: ${list(project.roleTracks)}.`, `\nRole tracks: ${list(project.roleTracks)}.`)
  }
  if (highlights?.length) {
    answer += `\n\n${say('Highlights:', 'முக்கிய அம்சங்கள்:')}\n${highlights
      .map((item) => `• ${item}`)
      .join('\n')}`
  }

  answer += say(`\n\nTechnologies: ${list(project.tech)}.`, `\n\nTechnologies: ${list(project.tech)}.`)
  if (project.repo) answer += say(`\nRepository: ${project.repo}`, `\nRepository: ${project.repo}`)
  if (!project.demo) answer += say('\nNo live demo URL is listed in the portfolio.', '\nPortfolio-ல் live demo URL இல்லை.')
  return answer
}

const latestProjectAnswer = () => {
  const project = projectById(kb.latestProjectId)
  if (!project) return unavailable()
  const local = localizedProject(project)
  const summaryBase = local?.summary || project.summary
  const summary = summaryBase.startsWith(`${project.title} is `)
    ? summaryBase.slice(project.title.length + 4)
    : summaryBase
  return say(
    `${project.title} is her latest project — ${summary}\n\nIt has four rounds: Aptitude, Programming, Technical interview and a Maya-led HR interview. Technologies: ${list(project.tech)}.${project.repo ? `\nRepository: ${project.repo}` : ''}\nNo live demo URL is listed in the portfolio.`,
    `${project.title} பிரியங்காவின் சமீபத்திய project — ${summary}\n\nஇதில் நான்கு rounds: Aptitude, Programming, Technical interview மற்றும் Maya நடத்தும் HR interview. Technologies: ${list(project.tech)}.${project.repo ? `\nRepository: ${project.repo}` : ''}\nPortfolio-ல் live demo URL இல்லை.`,
  )
}

const projectsAnswer = () =>
  say(
    `Priyanka has five featured projects:\n${kb.projects
      .map((project, index) => `${index + 1}. ${project.title} — ${project.subtitle}. Tech: ${list(project.tech)}.`)
      .join('\n')}\n\nAsk me about any project for more detail.`,
    `பிரியங்காவிடம் ஐந்து முக்கிய projects உள்ளன:\n${kb.projects
      .map((project, index) => `${index + 1}. ${project.title} — ${project.ta?.subtitle || project.subtitle}. Tech: ${list(project.tech)}.`)
      .join('\n')}\n\nஎந்த project பற்றியும் விவரம் கேட்கலாம்.`,
  )

const skillsAnswer = () =>
  say(
    `Priyanka's technical skills are:\n${kb.skillGroups
      .map((group) => `• ${group.category}: ${list(group.items)}`)
      .join('\n')}\n\nNode.js, MongoDB and NLP appear in project technology stacks rather than her standalone skills list.`,
    `பிரியங்காவின் தொழில்நுட்ப திறன்கள்:\n${kb.skillGroups
      .map((group) => `• ${group.category}: ${list(group.items)}`)
      .join('\n')}\n\nNode.js, MongoDB மற்றும் NLP அவரது தனி skills list-ல் இல்லாமல் project technology stacks-ல் உள்ளன.`,
  )

const toolsAnswer = () =>
  say(
    `Priyanka's tools and environment: ${list(kb.tools)}. She uses Git and GitHub for version control, VS Code and Linux for development, Figma for UI/UX work, and Excel and Power BI for data work.`,
    `பிரியங்காவின் tools மற்றும் environment: ${list(kb.tools)}. Version control-க்கு Git, GitHub; development-க்கு VS Code, Linux; UI/UX-க்கு Figma; data work-க்கு Excel, Power BI பயன்படுத்துகிறார்.`,
  )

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
  'figma',
  'prompt engineering',
  'generative ai',
  'artificial intelligence',
  'python',
  'react',
  'react js',
  'node',
  'node js',
  'nodejs',
  'mongodb',
  'nlp',
  'express',
  'jwt',
]

const verifiedSkillTokens = new Set([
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
  'figma',
  'prompt engineering',
  'generative ai',
  'artificial intelligence',
  'python',
  'react',
  'react js',
])

const projectTechTokens = new Set(['node', 'node js', 'nodejs', 'mongodb', 'nlp', 'express', 'jwt'])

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
  figma: 'Figma',
  'prompt engineering': 'Prompt Engineering',
  'generative ai': 'Generative AI',
  'artificial intelligence': 'Artificial Intelligence',
  python: 'Python',
  react: 'React.js',
  'react js': 'React.js',
  node: 'Node.js',
  'node js': 'Node.js',
  nodejs: 'Node.js',
  mongodb: 'MongoDB',
  nlp: 'NLP',
  express: 'Express',
  jwt: 'JWT',
}

const specificSkillQuestion = (text) => {
  const asksAboutSkill =
    hasPhrase(text, [
      'do you know',
      'does she know',
      'does priyanka know',
      'is she good at',
      'can she use',
      'can she work with',
      'has she used',
      'experience with',
      'familiar with',
      'proficient in',
      'knowledge of',
      'does she use',
      'has she worked with',
      'what about',
      'how about',
    ]) ||
    (hasAnyWord(text, ['know', 'knows', 'use', 'uses', 'learned', 'learnt']) &&
      hasAnyWord(text, ['python', 'react', 'java', 'javascript', 'typescript', 'node', 'mongodb', 'figma', 'sql', 'power']))

  if (!asksAboutSkill) return null

  const mentioned = dedupe(knownSkillTokens.filter((token) => text.includes(token)))
  if (mentioned.length === 0) return null

  const verified = mentioned.filter((token) => verifiedSkillTokens.has(token))
  const projectOnly = mentioned.filter((token) => projectTechTokens.has(token))

  const label = (tokens) =>
    dedupe(tokens.map((token) => skillDisplayNames[token] || token)).join(ta() ? ' மற்றும் ' : ' and ')

  if (verified.length > 0 && projectOnly.length === 0) {
    return say(
      `Yes — ${label(verified)} ${verified.length > 1 ? 'are' : 'is'} listed in Priyanka's verified skills.`,
      `ஆம் — ${label(verified)} பிரியங்காவின் verified skills-ல் ${verified.length > 1 ? 'உள்ளன' : 'உள்ளது'}.`,
    )
  }
  if (projectOnly.length > 0 && verified.length === 0) {
    return say(
      `${label(projectOnly)} appears in Priyanka's project technology stacks, not as a standalone skill in her verified profile. Her projects use it, so ask about the relevant build if you want details.`,
      `${label(projectOnly)} பிரியங்காவின் project technology stacks-ல் உள்ளது; தனி verified skill ஆக இல்லை. தொடர்புடைய build பற்றி கேட்டால் விவரம் சொல்ல முடியும்.`,
    )
  }
  if (verified.length > 0) {
    return say(
      `From Priyanka's verified profile: ${label(verified)} ${verified.length > 1 ? 'are' : 'is'} listed in her skills. ${label(projectOnly)} appears in project technology stacks.`,
      `பிரியங்காவின் verified profile-ல்: ${label(verified)} skills-ல் உள்ளன. ${label(projectOnly)} project technology stacks-ல் உள்ளது.`,
    )
  }
  return null
}

const certificationsAnswer = () => {
  const categoryOrder = [
    'AI & Technology',
    'Data Analytics',
    'Internship & Training',
    'Workshops & Conferences',
    'Professional Development',
  ]
  const groups = categoryOrder
    .map((category) => ({
      category,
      items: kb.certifications.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length)

  return say(
    `Priyanka has ${kb.certifications.length} certificates:\n${groups
      .map(
        (group) =>
          `${group.category}\n${group.items
            .map((item) => `• ${item.title} — ${item.issuer} (${item.date})`)
            .join('\n')}`,
      )
      .join('\n\n')}\n\nI don't have certificate grades or credential IDs.`,
    `பிரியங்காவிடம் ${kb.certifications.length} certificates உள்ளன:\n${groups
      .map(
        (group) =>
          `${group.category}\n${group.items
            .map((item) => `• ${item.title} — ${item.issuer} (${item.date})`)
            .join('\n')}`,
      )
      .join('\n\n')}\n\nCertificate grades அல்லது credential IDs என்னிடம் இல்லை.`,
  )
}

const latestCertificationAnswer = () =>
  say(
    'The latest dated certificate in the portfolio is the GenAI Powered Data Analytics Job Simulation from Tata Consultancy Services · Forage, dated 29 November 2026. The full portfolio lists 16 certificates.',
    'Portfolio-ல் சமீபத்திய தேதியுள்ள certificate: Tata Consultancy Services · Forage-ன் GenAI Powered Data Analytics Job Simulation, 29 November 2026. மொத்தம் 16 certificates உள்ளன.',
  )

const researchAnswer = () => {
  const works = kb.research.works
    .map((work, index) => `${index + 1}. ${work.title} — ${ta() && work.noteTa ? work.noteTa : work.note}`)
    .join('\n')
  const base = say(
    `Primary research: "${kb.research.title}" (${kb.research.domain}).\n\n${kb.research.summary}\n\nStatus: ${kb.research.status}. ${kb.research.statusNote}`,
    `முதன்மை ஆராய்ச்சி: "${kb.research.title}" (${kb.research.domain}).\n\n${kb.research.summaryTa}\n\nநிலை: ${kb.research.status}. இது ஒரு design proposal. இன்னும் dataset சேகரிக்கப்படவில்லை; model train, test அல்லது evaluate செய்யப்படவில்லை.`,
  )
  return say(
    `Priyanka has three research works:\n${works}\n\n${base}`,
    `பிரியங்காவிடம் மூன்று research works உள்ளன:\n${works}\n\n${base}`,
  )
}

const experienceAnswer = () =>
  say(
    `Priyanka's internships and training include:\n${kb.internships
      .map((item) => `• ${item.title} — ${item.detail}`)
      .join('\n')}`,
    `பிரியங்காவின் internships மற்றும் training:\n${kb.internships
      .map((item) => `• ${item.title} — ${item.detailTa || item.detail}`)
      .join('\n')}`,
  )

const wantsDesign = (text) =>
  hasPhrase(text, ['ui ux', 'uiux', 'frontend', 'front end']) ||
  (hasAnyWord(text, ['design', 'designer']) &&
    hasPhrase(text, ['interest', 'experience', 'skill', 'skills', 'work', 'role', 'background']))

// Focused answer for UI/UX and frontend questions so they do not fall through
// to the generic internship list or the full skills dump.
const designAnswer = () =>
  say(
    'Priyanka lists Frontend Development and UI/UX Design among her professional interests. Her verified frontend and design skills are HTML, CSS, JavaScript, React.js, UI/UX Design and Figma. Frontend technologies appear in On-Road Vehicle Breakdown Analysis, Real Estate Website, DocuClean AI, AI Resume Screener and JobSim, and her training includes frontend development at METS Computer Education.',
    'பிரியங்கா Frontend Development மற்றும் UI/UX Design-ஐ தொழில்முறை ஆர்வங்களாக பட்டியலிடுகிறார். அவரது verified frontend மற்றும் design skills: HTML, CSS, JavaScript, React.js, UI/UX Design மற்றும் Figma. Frontend technologies இவற்றில் உள்ளன: On-Road Vehicle Breakdown Analysis, Real Estate Website, DocuClean AI, AI Resume Screener மற்றும் JobSim. METS Computer Education-ல் frontend development training-ம் முடித்துள்ளார்.',
  )

const employerAnswer = (text) => {
  const employers = {
    ilife: 'ilife',
    ailaysa: 'ailaysa',
    hitakey: 'hitakey',
    mets: 'mets',
    hciict: 'sensor technology',
    'sensor technology': 'sensor technology',
    t4teq: 't4teq',
    't4 teq': 't4teq',
  }
  const key = Object.keys(employers).find((token) => text.includes(token))
  if (!key) return experienceAnswer()
  const matches = kb.internships.filter((item) => item.title.toLowerCase().includes(employers[key]))
  if (!matches.length) return experienceAnswer()
  return say(
    `${matches.map((item) => `${item.title}\n${item.detail}`).join('\n\n')}\n\nHer full internship and training list is available if you want the others.`,
    `${matches.map((item) => `${item.title}\n${item.detailTa || item.detail}`).join('\n\n')}\n\nமற்ற internships பற்றியும் கேட்கலாம்.`,
  )
}

const academicAnswer = () =>
  say(
    `Priyanka's current MCA score is ${kb.education.mca.score}, with graduation expected in ${kb.education.mca.expected.replace('Expected ', '')}. The portfolio does not list BCA marks, CGPA or grades.`,
    `பிரியங்காவின் தற்போதைய MCA score ${kb.education.mca.score}; graduation ${kb.education.mca.expected.replace('Expected ', '')}-ல் எதிர்பார்க்கப்படுகிறது. Portfolio-ல் BCA மதிப்பெண்கள், CGPA அல்லது grades இல்லை.`,
  )

const educationAnswer = () => say(kb.education.summary, kb.education.summaryTa || kb.education.summary)

const interestsAnswer = () =>
  say(
    `Priyanka's professional interests are:\n${kb.interests.map((item) => `• ${item}`).join('\n')}\n\nShe is building toward ${list(kb.roles)} roles.`,
    `பிரியங்காவின் தொழில்முறை ஆர்வங்கள்:\n${(kb.interestsTa || kb.interests)
      .map((item) => `• ${item}`)
      .join('\n')}\n\nஅவர் ${list(kb.roles)} roles நோக்கி பயணிக்கிறார்.`,
  )

const availabilityAnswer = () =>
  say(
    `Yes — Priyanka is open to work. She is interested in ${list(kb.interests)}, and is building toward ${list(kb.roles)} roles.`,
    `ஆம் — பிரியங்கா வேலைக்கு தயாராக உள்ளார். அவர் ${list(kb.interestsTa || kb.interests)} ஆகியவற்றில் ஆர்வமாக உள்ளார்; ${list(kb.roles)} roles நோக்கி பயணிக்கிறார்.`,
  )

const hiringAnswer = () => {
  const data = kb.hiring
  return say(
    `${data.headline}\n\n${data.reasons.map((reason) => `• ${reason}`).join('\n')}`,
    `${data.headlineTa || data.headline}\n\n${(data.reasonsTa || data.reasons)
      .map((reason) => `• ${reason}`)
      .join('\n')}`,
  )
}

const contactAnswer = () =>
  say(
    `You can reach Priyanka at:\n• Email: ${kb.contact.email}\n• LinkedIn: ${kb.contact.linkedin}\n• GitHub: ${kb.contact.github}\n\nYou can use the Send Email or Copy Email options in the Contact section. Phone and other private personal details are not shared in chat.`,
    `பிரியங்காவை இவ்வாறு தொடர்பு கொள்ளலாம்:\n• Email: ${kb.contact.email}\n• LinkedIn: ${kb.contact.linkedin}\n• GitHub: ${kb.contact.github}\n\nContact section-ல் Send Email அல்லது Copy Email விருப்பங்களைப் பயன்படுத்தலாம். தொலைபேசி மற்றும் தனிப்பட்ட விவரங்கள் chat-ல் பகிரப்படுவதில்லை.`,
  )

const phoneAnswer = () =>
  say(
    `I don't have that information available right now. Phone details are not shared. You can reach Priyanka by email at ${kb.contact.email}, on LinkedIn (${kb.contact.linkedin}), or on GitHub (${kb.contact.github}).`,
    `இந்த தகவல் என்னிடம் இப்போது இல்லை. தொலைபேசி விவரங்கள் பகிரப்படுவதில்லை. பிரியங்காவை மின்னஞ்சல் ${kb.contact.email}, LinkedIn (${kb.contact.linkedin}) அல்லது GitHub (${kb.contact.github}) மூலம் தொடர்பு கொள்ளலாம்.`,
  )

const whoAnswer = () => say(kb.identity.summary, kb.identity.summaryTa || kb.identity.summary)

const nameAnswer = () => say(`Her full name is ${kb.identity.name}.`, `அவரது முழுப் பெயர் ${kb.identity.name}.`)

const awardAnswer = () =>
  say(
    'Priyanka won 1st Prize in Idea Pitching at Web Scintillators ’25, Holy Cross College. The portfolio lists this as her main award.',
    'Web Scintillators ’25, Holy Cross College-ல் நடந்த Idea Pitching-ல் பிரியங்கா 1st Prize வென்றார். Portfolio-ல் இது முக்கிய award ஆக பட்டியலிடப்பட்டுள்ளது.',
  )

const languagesAnswer = () =>
  say(
    `Priyanka speaks ${list(kb.identity.languages)}.`,
    `பிரியங்கா ${list(kb.identity.languages)} பேசுவார்.`,
  )

const resumeAnswer = () =>
  say(
    'You can download Priyanka’s resume from the Download Resume button in the portfolio header. It is the latest PDF resume, not a chatbot-generated summary.',
    'Portfolio-ன் header-ல் உள்ள Download Resume பொத்தானைப் பயன்படுத்தி பிரியங்காவின் resume PDF-ஐ பதிவிறக்கம் செய்யலாம். இது சமீபத்திய PDF resume, chatbot உருவாக்கிய சுருக்கம் அல்ல.',
  )

const jobAnswer = () =>
  say(
    'Priyanka is currently an MCA student and is open to work. Her portfolio lists internships and training rather than a current full-time employer. She is interested in full-stack, UI/UX and data roles.',
    'பிரியங்கா தற்போது MCA மாணவி, வேலைக்கு தயாராக உள்ளார். Portfolio-ல் தற்போதைய full-time employer இல்லை; internships மற்றும் training உள்ளன. அவர் full-stack, UI/UX மற்றும் data roles-ல் ஆர்வமாக உள்ளார்.',
  )

const assistantAnswer = () =>
  say(
    "I'm Priyanka's AI Portfolio Assistant. I answer questions about her profile, education, skills, projects, internships, certifications and research using a verified local knowledge base.",
    'நான் பிரியங்காவின் AI Portfolio Assistant. verified local knowledge base பயன்படுத்தி அவரது profile, education, skills, projects, internships, certifications மற்றும் research பற்றிய கேள்விகளுக்கு பதிலளிக்கிறேன்.',
  )

const greetingAnswer = () =>
  say(
    "Hi! 👋 I'm Priyanka's AI Portfolio Assistant. Ask me about her latest project, skills, education, internships, certifications or research.",
    'வணக்கம்! 👋 நான் பிரியங்காவின் AI Portfolio Assistant. அவரது சமீபத்திய project, skills, education, internships, certifications அல்லது research பற்றி கேளுங்கள்.',
  )

const thanksAnswer = () =>
  say(
    "You're welcome! 😊 Ask me anything else about Priyanka's profile.",
    'மகிழ்ச்சி! 😊 பிரியங்காவின் profile பற்றி வேறு எதுவும் கேட்கலாம்.',
  )

const byeAnswer = () =>
  say(
    "Goodbye! Thanks for visiting Priyanka's portfolio. 👋",
    'பிரியங்காவின் portfolio-க்கு வந்ததற்கு நன்றி! 👋',
  )

const clarifyAnswer = () =>
  say(
    "I can help with questions about Priyanka's profile, education, skills, projects, internships, certifications, research and contact details. Try one of the suggested questions below.",
    'பிரியங்காவின் profile, education, skills, projects, internships, certifications, research மற்றும் contact details பற்றி உதவ முடியும். கீழே உள்ள பரிந்துரைக்கப்பட்ட கேள்விகளை முயற்சி செய்யுங்கள்.',
  )

const isGeneralKnowledgeQuestion = (text) => {
  if (hasPhrase(text, generalKnowledgePatterns)) return true
  return /^(what|who|where|when|why|how|which|tell me|explain|define|is|are|do|does|can|could|should|will|would)\b/.test(text)
}

const isFollowUp = (text) => {
  const tokens = wordsOf(text)
  return (
    hasPhrase(text, [
      'tell me more',
      'more details',
      'more about',
      'what about',
      'how about',
      'what else',
      'the same',
      'this project',
      'that project',
      'the project',
      'the portal',
      'this portal',
      'that portal',
      'its features',
      'its tech',
      'its rounds',
      'the tech',
      'the stack',
      'the repo',
      'the source',
      'live demo',
      'how many rounds',
      'what rounds',
    ]) ||
    tokens.includes('it') ||
    tokens.includes('its') ||
    tokens.includes('this') ||
    tokens.includes('that')
  )
}

const contextualAnswer = (text, state) => {
  const project = projectById(state.projectId)
  if (project) {
    const local = localizedProject(project)
    if (wantsRounds(text) && project.rounds) return roundsAnswer(project)
    if (wantsRoleTracks(text) && project.roleTracks) {
      return say(
        `${project.title} supports: ${list(project.roleTracks)}.`,
        `${project.title} ஆதரிக்கும் roles: ${list(project.roleTracks)}.`,
      )
    }
    if (wantsFeatures(text) && (local?.features || project.features)) {
      const features = local?.features || project.features
      return say(
        `${project.title} features:\n${features.map((item) => `• ${item}`).join('\n')}`,
        `${project.title} features:\n${features.map((item) => `• ${item}`).join('\n')}`,
      )
    }
    if (wantsProblem(text) && (local?.problem || project.problem)) {
      const problem = local?.problem || project.problem
      return say(`The problem: ${problem}`, `சிக்கல்: ${problem}`)
    }
    if (wantsObjectives(text) && (local?.objectives || project.objectives)) {
      const objectives = local?.objectives || project.objectives
      return say(
        `${project.title} objectives:\n${objectives.map((item) => `• ${item}`).join('\n')}`,
        `${project.title} objectives:\n${objectives.map((item) => `• ${item}`).join('\n')}`,
      )
    }
    if (wantsContribution(text) && (local?.contribution || project.contribution)) {
      return local?.contribution || project.contribution
    }
    if (wantsTech(text)) {
      return say(
        `${project.title} is built with ${list(project.tech)}.`,
        `${project.title} இவற்றைப் பயன்படுத்தி உருவாக்கப்பட்டுள்ளது: ${list(project.tech)}.`,
      )
    }
    if (wantsRepo(text)) {
      return project.repo
        ? say(`The source code is on GitHub: ${project.repo}`, `Source code GitHub-ல் உள்ளது: ${project.repo}`)
        : say(
            'No separate repository URL is listed in the portfolio for this project.',
            'இந்த project-க்கு portfolio-ல் தனி repository URL இல்லை.',
          )
    }
    if (wantsDemo(text)) {
      return project.repo
        ? say(
            `No public live demo URL is listed. The source code is at ${project.repo}.`,
            `Public live demo URL இல்லை. Source code: ${project.repo}.`,
          )
        : say(
            'No public live demo URL is listed in the portfolio for this project.',
            'இந்த project-க்கு portfolio-ல் public live demo URL இல்லை.',
          )
    }
    if (isFollowUp(text)) return projectAnswer(project, text)
  }

  if (!isFollowUp(text)) return null

  switch (state.topic) {
    case 'projects':
      return projectsAnswer()
    case 'certifications':
      return certificationsAnswer()
    case 'skills':
      return skillsAnswer()
    case 'tools':
      return toolsAnswer()
    case 'experience':
      return experienceAnswer()
    case 'education':
      return educationAnswer()
    case 'interests':
      return interestsAnswer()
    case 'research':
      return researchAnswer()
    case 'hiring':
      return hiringAnswer()
    case 'contact':
      return contactAnswer()
    case 'availability':
      return availabilityAnswer()
    case 'profile':
      return whoAnswer()
    case 'award':
      return awardAnswer()
    default:
      return null
  }
}

const techProjectQuestion = (text) => {
  const tokens = dedupe(
    ['react', 'node', 'mongodb', 'python', 'sql', 'javascript', 'express', 'jwt', 'nlp'].filter((token) =>
      text.includes(token),
    ),
  )
  if (!tokens.length) return null
  if (!hasPhrase(text, ['which project', 'what project', 'where is', 'where does', 'used in'])) return null

  const matches = kb.projects.filter((project) =>
    tokens.some((token) => project.tech.join(' ').toLowerCase().includes(token)),
  )
  if (!matches.length) return null
  const names = matches.map((project) => project.title).join(', ')
  const techNames = tokens.map((token) => skillDisplayNames[token] || token).join(ta() ? ' மற்றும் ' : ' and ')
  return say(
    `${names} ${matches.length > 1 ? 'use' : 'uses'} ${techNames} in the portfolio.`,
    `இந்த portfolio-ல் ${techNames} பயன்படுத்தும் projects: ${names}.`,
  )
}

/**
 * Small context-aware follow-up chips shown under the latest answer.
 * They are plain next questions that the engine already understands.
 */
const followUpsFor = (state = {}, query = '') => {
  const tamil = ta()
  const project = projectById(state.projectId)
  const asked = applyTamilHints(normalize(query))

  if (project) {
    const items = []
    if (!wantsFeatures(asked)) {
      items.push(tamil ? 'இதன் features என்ன?' : 'What are its features?')
    }
    if (!wantsTech(asked)) {
      items.push(tamil ? 'இது எந்த technologies பயன்படுத்துகிறது?' : 'What technologies does it use?')
    }
    if (project.rounds && !wantsRounds(asked)) {
      items.push(tamil ? 'இதில் எத்தனை rounds உள்ளன?' : 'How many rounds does it have?')
    }
    if (project.repo && !wantsRepo(asked)) {
      items.push(tamil ? 'Source code கிடைக்குமா?' : 'Is the source code available?')
    }
    items.push(tamil ? 'இந்த project-ஐ பற்றி மேலும் சொல்லுங்கள்.' : 'Tell me more about this project.')
    return dedupe(items).slice(0, 3)
  }

  const byTopic = {
    projects: tamil
      ? ['சமீபத்திய project எது?', 'Job Simulation portal பற்றி சொல்லுங்கள்.', 'அவரது technical skills என்ன?']
      : ['What is her latest project?', 'Tell me about the Job Simulation portal.', 'What are her technical skills?'],
    certifications: tamil
      ? ['சமீபத்திய certificate எது?', 'அவரது internships பற்றி சொல்லுங்கள்.']
      : ['What is her latest certificate?', 'Tell me about her internships.'],
    skills: tamil
      ? ['எந்த projects React.js பயன்படுத்துகின்றன?', 'Figma தெரியுமா?', 'அவரது கல்வி பின்னணி என்ன?']
      : ['Which projects use React.js?', 'Does she know Figma?', 'What is her educational background?'],
    experience: tamil
      ? ['அவர் எந்த projects செய்துள்ளார்?', 'அவரிடம் என்ன certifications உள்ளன?']
      : ['What projects has she built?', 'What certifications does she have?'],
    education: tamil
      ? ['அவரது career interests என்ன?', 'அவர் எந்த projects செய்துள்ளார்?']
      : ['What are her career interests?', 'What projects has she built?'],
    interests: tamil
      ? ['அவர் எந்த roles-ல் ஆர்வம் கொண்டுள்ளார்?', 'அவரது projects பற்றி சொல்லுங்கள்.']
      : ['Which roles interest her?', 'Tell me about her projects.'],
    research: tamil
      ? ['சமீபத்திய project எது?', 'அவரது technical skills என்ன?']
      : ['What is her latest project?', 'What are her technical skills?'],
    contact: tamil
      ? ['அவர் வேலைக்கு தயாரா?', 'அவர் எந்த projects செய்துள்ளார்?']
      : ['Is she open to work?', 'What projects has she built?'],
    hiring: tamil
      ? ['அவர் எந்த projects செய்துள்ளார்?', 'அவரது technical skills என்ன?']
      : ['What projects has she built?', 'What are her technical skills?'],
    availability: tamil
      ? ['அவர் எந்த projects செய்துள்ளார்?', 'அவரது career interests என்ன?']
      : ['What projects has she built?', 'What are her career interests?'],
    profile: tamil
      ? ['அவரது கல்வி பின்னணி என்ன?', 'அவர் எந்த projects செய்துள்ளார்?', 'அவரிடம் என்ன certifications உள்ளன?']
      : ['What is her educational background?', 'What projects has she built?', 'What certifications does she have?'],
    award: tamil
      ? ['அவர் எந்த projects செய்துள்ளார்?', 'அவரது technical skills என்ன?']
      : ['What projects has she built?', 'What are her technical skills?'],
  }

  const dropAsked = (items) =>
    items.filter((item) => {
      const next = applyTamilHints(normalize(item))
      if (hasPhrase(asked, ['latest certificate', 'latest certification']) && next.includes('certificate')) return false
      if (hasPhrase(asked, latestProjectPatterns) && next.includes('project') && next.includes('latest')) return false
      if (wantsFeatures(asked) && wantsFeatures(next)) return false
      if (wantsTech(asked) && wantsTech(next)) return false
      if (wantsRounds(asked) && wantsRounds(next)) return false
      if (wantsRepo(asked) && wantsRepo(next)) return false
      if (hasPhrase(asked, interestPatterns) && hasPhrase(next, interestPatterns)) return false
      if (
        hasPhrase(asked, ['know', 'knows']) &&
        hasPhrase(next, ['know', 'knows']) &&
        knownSkillTokens.some((token) => asked.includes(token) && next.includes(token))
      ) {
        return false
      }
      return true
    })

  if (byTopic[state.topic]) return dropAsked(byTopic[state.topic])
  return dropAsked(getSuggestedQuestions(tamil ? 'ta' : 'en').slice(0, 3))
}

/**
 * Internal stateful answer. Returns both the reply text and the next context.
 *
 * @param {string} input
 * @param {{ topic?: string, projectId?: string }} state
 * @param {'en'|'ta'} lang
 * @returns {{ text: string, state: { topic?: string, projectId?: string } }}
 */
function answer(input, state = {}, lang = 'en') {
  currentLang = isTamil(lang) ? 'ta' : 'en'
  const text = applyTamilHints(normalize(input))

  if (!text) return { text: clarifyAnswer(), state: {} }

  if (hasPhrase(text, absencePatterns)) return { text: unavailable(), state: {} }

  if (hasPhrase(text, phonePatterns)) return { text: phoneAnswer(), state: {} }

  if (hasPhrase(text, privatePatterns)) return { text: privacy(), state: {} }

  if (hasPhrase(text, ['how old']) || hasAnyWord(text, ['age'])) {
    return { text: privacy(), state: {} }
  }

  if (hasPhrase(text, resumePatterns)) return { text: resumeAnswer(), state: {} }

  if (hasPhrase(text, hobbiesPatterns)) {
    return {
      text: say(
        "I don't have hobby information in the verified portfolio. I can tell you about her professional interests, projects, skills, education and experience.",
        'தனிப்பட்ட பொழுதுபோக்கு விவரங்கள் verified portfolio-ல் இல்லை. அவரது தொழில்முறை interests, projects, skills, education மற்றும் experience பற்றி சொல்ல முடியும்.',
      ),
      state: {},
    }
  }

  if (
    hasPhrase(text, ['who is maya', 'what is maya', 'maya hr', 'hr interviewer', 'tell me about maya', 'what does maya do', 'how does maya work']) ||
    (hasWord(text, ['maya']) && !hasPhrase(text, ['jobsim', 'job sim', 'project', 'portal']))
  ) {
    return { text: mayaAnswer(), state: { topic: 'project', projectId: kb.latestProjectId } }
  }

  if (hasPhrase(text, awardPatterns)) return { text: awardAnswer(), state: { topic: 'award' } }

  if (hasPhrase(text, languagePatterns) && !hasPhrase(text, ['programming language', 'programming languages'])) {
    return { text: languagesAnswer(), state: {} }
  }

  if (hasPhrase(text, ['latest certificate', 'latest certification', 'newest certificate', 'newest certification', 'most recent certificate'])) {
    return { text: latestCertificationAnswer(), state: { topic: 'certifications' } }
  }

  if (hasPhrase(text, researchPatterns)) {
    return { text: researchAnswer(), state: { topic: 'research' } }
  }

  const techQuestion = techProjectQuestion(text)
  if (techQuestion) return { text: techQuestion, state: { topic: 'projects' } }

  if (hasPhrase(text, latestProjectPatterns)) {
    return { text: latestProjectAnswer(), state: { topic: 'project', projectId: kb.latestProjectId } }
  }

  const project = findProject(text)
  if (project) {
    return { text: projectAnswer(project, text), state: { topic: 'project', projectId: project.id } }
  }

  if (wantsRounds(text)) {
    return { text: roundsAnswer(), state: { topic: 'project', projectId: kb.latestProjectId } }
  }

  // "Tell me more about this project" / "and the portal?" stay on the project
  // the visitor is already discussing instead of listing every project.
  if (
    state.topic === 'project' &&
    state.projectId &&
    isFollowUp(text) &&
    hasPhrase(text, ['project', 'projects', 'portal'])
  ) {
    const activeProject = projectById(state.projectId)
    if (activeProject) return { text: projectAnswer(activeProject, text), state }
  }

  if (
    hasPhrase(text, [
      'project',
      'projects',
      'what has she built',
      'what did she build',
      'what else has she built',
      'what else did she build',
      'other projects',
      'other builds',
      'case study',
      'builds',
    ])
  ) {
    return { text: projectsAnswer(), state: { topic: 'projects' } }
  }

  if (hasPhrase(text, certificationPatterns)) {
    return { text: certificationsAnswer(), state: { topic: 'certifications' } }
  }

  const skillReply = specificSkillQuestion(text)
  if (skillReply) return { text: skillReply, state: { topic: 'skills' } }

  if (hasPhrase(text, toolsPatterns)) return { text: toolsAnswer(), state: { topic: 'tools' } }

  // Follow-ups such as "and the technologies?" keep the active project's stack
  // instead of falling through to the general skills answer.
  if (
    state.topic === 'project' &&
    state.projectId &&
    isFollowUp(text) &&
    wantsTech(text) &&
    !hasPhrase(text, ['skill', 'skills'])
  ) {
    const activeProject = projectById(state.projectId)
    if (activeProject) {
      return {
        text: say(
          `${activeProject.title} is built with ${list(activeProject.tech)}.`,
          `${activeProject.title} இவற்றைப் பயன்படுத்தி உருவாக்கப்பட்டுள்ளது: ${list(activeProject.tech)}.`,
        ),
        state,
      }
    }
  }

  if (hasPhrase(text, skillsPatterns)) return { text: skillsAnswer(), state: { topic: 'skills' } }

  if (hasPhrase(text, hiringPatterns)) return { text: hiringAnswer(), state: { topic: 'hiring' } }

  if (hasPhrase(text, availabilityPatterns)) {
    return { text: availabilityAnswer(), state: { topic: 'availability' } }
  }

  if (hasPhrase(text, jobPatterns)) return { text: jobAnswer(), state: { topic: 'experience' } }

  if (hasPhrase(text, internshipEmployerPatterns)) {
    return { text: employerAnswer(text), state: { topic: 'experience' } }
  }

  if (wantsDesign(text)) {
    return { text: designAnswer(), state: { topic: 'interests' } }
  }

  if (hasPhrase(text, experiencePatterns)) {
    return { text: experienceAnswer(), state: { topic: 'experience' } }
  }

  if (hasAnyWord(text, ['marks', 'score', 'percentage', 'cgpa', 'grade', 'grades'])) {
    return { text: academicAnswer(), state: { topic: 'education' } }
  }

  if (hasPhrase(text, educationPatterns)) {
    return { text: educationAnswer(), state: { topic: 'education' } }
  }

  if (hasPhrase(text, interestPatterns)) {
    return { text: interestsAnswer(), state: { topic: 'interests' } }
  }

  if (hasPhrase(text, contactPatterns)) {
    return { text: contactAnswer(), state: { topic: 'contact' } }
  }

  if (hasPhrase(text, ['who are you', 'what are you', 'are you a bot', 'are you human'])) {
    return { text: assistantAnswer(), state: {} }
  }

  if (hasPhrase(text, whoPatterns)) return { text: whoAnswer(), state: { topic: 'profile' } }

  if (hasPhrase(text, namePatterns)) return { text: nameAnswer(), state: { topic: 'profile' } }

  if (hasPhrase(text, thanksPatterns)) return { text: thanksAnswer(), state: {} }

  if (
    wordsOf(text).length <= 4 &&
    greetingPatterns.some((phrase) => (phrase.includes(' ') ? text.includes(phrase) : hasWord(text, [phrase])))
  ) {
    return { text: greetingAnswer(), state: {} }
  }

  if (hasPhrase(text, byePatterns)) return { text: byeAnswer(), state: {} }

  const contextual = contextualAnswer(text, state)
  if (contextual) return { text: contextual, state }

  if (hasPersonalReference(text)) return { text: unavailable(), state: {} }

  if (isGeneralKnowledgeQuestion(text)) return { text: unrelated(), state: {} }

  return { text: clarifyAnswer(), state: {} }
}

/** Stateless reply used for one-off answers and tests. */
export function getChatbotReply(input, lang = 'en') {
  return answer(input, {}, lang).text
}

/**
 * Stateful conversation helper used by the chatbot component. It remembers
 * the last project or topic so follow-up questions stay in context, and it
 * remembers the visitor's selected language.
 */
export function createChatbotSession() {
  let state = {}
  let lang = 'en'
  return {
    reply(input, options = {}) {
      if (options.lang) lang = options.lang === 'ta' ? 'ta' : 'en'
      const result = answer(input, state, lang)
      state = result.state || {}
      return {
        text: result.text,
        suggestions: followUpsFor(state, input),
        lang,
      }
    },
    setLanguage(next) {
      lang = next === 'ta' ? 'ta' : 'en'
    },
    getLanguage() {
      return lang
    },
    reset() {
      state = {}
    },
    getState() {
      return { ...state }
    },
  }
}

export { unrelatedReply, unavailableReply }
