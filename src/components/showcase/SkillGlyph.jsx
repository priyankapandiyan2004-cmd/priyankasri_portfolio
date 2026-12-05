import {
  Atom,
  BarChart3,
  Braces,
  Brain,
  Code2,
  Coffee,
  Database,
  FileCode2,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Layers,
  MessageSquare,
  Monitor,
  Palette,
  PenTool,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { GithubIcon } from '../BrandIcons.jsx'

const ICONS = {
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Braces,
  'React.js': Atom,
  'Java (Basic)': Coffee,
  Python: Code2,
  SQL: Database,
  MySQL: Database,
  DBMS: Layers,
  'MS Excel': FileSpreadsheet,
  'MS Office': FileText,
  'Power BI': BarChart3,
  Git: GitBranch,
  GitHub: GithubIcon,
  'VS Code': Monitor,
  Linux: Terminal,
  'UI/UX Design': PenTool,
  Figma: Palette,
  'Artificial Intelligence': Brain,
  'Generative AI': Sparkles,
  'Prompt Engineering': MessageSquare,
  'Node.js': Server,
}

/** Recognisable glyph per skill, with a neutral fallback. */
export default function SkillGlyph({ name, size = 15 }) {
  const Icon = ICONS[name] || Code2
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />
}
