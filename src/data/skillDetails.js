/**
 * Verified, percentage-free skill descriptions.
 * Proof lines only reference work that already appears in the portfolio data.
 */

export const itemInfo = {
  HTML: {
    desc: 'Semantic page structure, accessible markup and content hierarchy.',
    proof: 'Real Estate Website · this portfolio',
  },
  CSS: {
    desc: 'Responsive layouts with flexbox, grid, transitions and CSS 3D transforms.',
    proof: 'Real Estate Website · this portfolio',
  },
  JavaScript: {
    desc: 'DOM interaction, events and small interface behaviours.',
    proof: 'Real Estate Website',
  },
  'React.js': {
    desc: 'Component-driven interfaces, state, hooks and reusable UI patterns.',
    proof: 'On-Road Vehicle Breakdown Analysis · DocuClean AI · AI Resume Screener · this portfolio',
  },
  'Java (Basic)': {
    desc: 'OOP fundamentals, classes, control flow and small console programs.',
    proof: 'METS Computer Education — Java with OOPs certification training',
  },
  Python: {
    desc: 'Scripting and data-oriented workflows for AI-assisted tools.',
    proof: 'DocuClean AI',
  },
  SQL: {
    desc: 'Selecting, filtering, sorting and joining relational data.',
    proof: 'ILIFE Technology internship — PHP with MySQL',
  },
  MySQL: {
    desc: 'Relational tables, queries and backend data storage.',
    proof: 'ILIFE Technology internship — PHP with MySQL',
  },
  DBMS: {
    desc: 'Relational modelling, keys and normalisation fundamentals.',
    proof: 'Applied through the ILIFE Technology PHP + MySQL internship',
  },
  'MS Excel': {
    desc: 'Spreadsheets, formulas, sorting and basic data cleaning.',
    proof: 'Practised alongside the Deloitte Data Analytics Job Simulation',
  },
  'MS Office': {
    desc: 'Documents, spreadsheets and presentations for everyday project work.',
    proof: 'Academic and project documentation',
  },
  'Power BI': {
    desc: 'Dashboards and visual data storytelling — an active learning focus.',
    proof: 'Building dashboard skills alongside data-analytics study',
  },
  Git: {
    desc: 'Version control with commits, branches and clean history.',
    proof: 'This portfolio is versioned with Git',
  },
  GitHub: {
    desc: 'Repositories, remotes and publishing project work.',
    proof: 'This portfolio repository',
  },
  'VS Code': {
    desc: 'Primary editor for React, CSS and web project work.',
    proof: 'This portfolio and the four project builds',
  },
  Linux: {
    desc: 'Basic command-line navigation and terminal workflow.',
    proof: 'Learning focus — comfortable with everyday commands',
  },
  'UI/UX Design': {
    desc: 'Wireframes, layout hierarchy, interaction states and usable flows.',
    proof: 'This portfolio · Real Estate Website',
  },
  Figma: {
    desc: 'Interface mockups and prototyping — an active design learning focus.',
    proof: 'Interface and layout exploration',
  },
  'Artificial Intelligence': {
    desc: 'Core AI concepts and practical use of generative models.',
    proof: 'DocuClean AI · this portfolio assistant · healthcare AI research',
  },
  'Generative AI': {
    desc: 'Using generative models for document, text and assistant workflows.',
    proof: 'DocuClean AI · this portfolio assistant',
  },
  'Prompt Engineering': {
    desc: 'Structuring instructions and context for clearer, more reliable output.',
    proof: 'DocuClean AI · this portfolio assistant',
  },
  'Node.js': {
    desc: 'Server-side JavaScript for API and data flows.',
    proof: 'On-Road Vehicle Breakdown Analysis · AI Resume Screener',
  },
}

export const groupInfo = {
  Programming: {
    blurb: 'Core language fundamentals and clean, readable logic.',
    use: 'Java basics from METS certification · Python in DocuClean AI · JavaScript in the Real Estate Website.',
  },
  'Web Development': {
    blurb: 'Responsive interfaces built with HTML, CSS and React.',
    use: 'Real Estate Website · On-Road Vehicle Breakdown Analysis · this portfolio.',
  },
  'Frontend Development': {
    blurb: 'Responsive interfaces built with HTML, CSS and React.',
    use: 'Real Estate Website · On-Road Vehicle Breakdown Analysis · this portfolio.',
  },
  'Database & Data': {
    blurb: 'Relational data plus spreadsheet and BI analysis.',
    use: 'SQL and MySQL in the ILIFE Technology internship · Excel and Power BI as an analytics learning focus.',
  },
  Database: {
    blurb: 'Relational modelling, queries and data integrity.',
    use: 'SQL and MySQL in the ILIFE Technology internship · DBMS fundamentals through academic study.',
  },
  'Data Analytics': {
    blurb: 'Cleaning, exploring and visualising data.',
    use: 'Practised alongside the Deloitte Data Analytics Job Simulation · Power BI as an active learning focus.',
  },
  'Tools & Environment': {
    blurb: 'The daily workflow around building and shipping.',
    use: 'Git and GitHub for this portfolio · VS Code as the main editor · Linux and MS Office for everyday work.',
  },
  'UI/UX Design': {
    blurb: 'Wireframes, prototypes and flows that make the next step obvious.',
    use: 'This portfolio · Real Estate Website.',
  },
  'AI & Prompt Engineering': {
    blurb: 'Practical AI use with structured, reliable instructions.',
    use: 'DocuClean AI · this portfolio assistant · healthcare AI research.',
  },
  'Artificial Intelligence': {
    blurb: 'Practical use of modern generative AI models.',
    use: 'DocuClean AI · this portfolio assistant.',
  },
  'Prompt Engineering': {
    blurb: 'Structuring instructions for clear, reliable output.',
    use: 'DocuClean AI · this portfolio assistant.',
  },
}

export function getItemInfo(name) {
  return (
    itemInfo[name] || {
      desc: 'Part of the current toolkit — described honestly, without invented proficiency scores.',
      proof: null,
    }
  )
}

export function getGroupInfo(title) {
  return (
    groupInfo[title] || {
      blurb: 'A working area of the toolkit, practised through study and project work.',
      use: null,
    }
  )
}
