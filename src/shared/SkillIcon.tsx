import type { ComponentType } from "react";
import { Box, Boxes, Braces, Bug, Cable, CalendarClock, Cloud, Code, Cpu, Database, FlaskConical, Globe, Layers, ListOrdered, Monitor, Network, Puzzle, Route, Server, ShieldCheck, TestTube, UserCog } from "lucide-react";
import { DiMysql } from "react-icons/di";
import {
  SiCss3, SiDocker, SiExpress, SiFastify, SiGit, SiGithub, SiGitlab, SiGnubash, SiGraphql, SiHtml5, SiJavascript, SiJest, SiJsonwebtokens, SiLeaflet, SiLinux, SiMongodb, SiMui, SiNestjs, SiNextdotjs,
  SiNginx, SiNodedotjs, SiOwasp, SiPostgresql, SiPrisma, SiRabbitmq, SiReact, SiReactquery, SiRedis, SiRedux, SiSequelize, SiSocketdotio, SiSqlite, SiTailwindcss, SiTypescript, SiVitest,
} from "react-icons/si";

type Icon = ComponentType<{ size?: number }>;

// keyed by the English names in TOOLKIT: the brand's logo, or a plain symbol for things that have no logo.
// They are all drawn in the colour of the text around them, so the page keeps its own palette
const ICONS: Record<string, Icon> = {
  // groups
  Languages: Code, Backend: Server, Data: Database, "Queues & jobs": ListOrdered,
  "Infra & ops": Cloud, Security: ShieldCheck, Frontend: Monitor, Testing: TestTube,
  // languages
  TypeScript: SiTypescript, JavaScript: SiJavascript, SQL: Database, Bash: SiGnubash, HTML: SiHtml5, CSS: SiCss3,
  // backend
  NestJS: SiNestjs, "Node.js": SiNodedotjs, Express: SiExpress, Fastify: SiFastify, REST: Braces, GraphQL: SiGraphql, gRPC: Network, WebSocket: Cable, "Socket.IO": SiSocketdotio,
  // data
  PostgreSQL: SiPostgresql, MongoDB: SiMongodb, MySQL: DiMysql, SQLite: SiSqlite, Redis: SiRedis, Prisma: SiPrisma, Sequelize: SiSequelize,
  // queues
  RabbitMQ: SiRabbitmq, BullMQ: Layers, "Background workers": Cpu, "Scheduled jobs": CalendarClock,
  // infrastructure
  Docker: SiDocker, "Docker Compose": Boxes, Nginx: SiNginx, "Linux (LPIC-1 level)": SiLinux, Git: SiGit, GitHub: SiGithub, GitLab: SiGitlab,
  // security
  "OWASP Top 10": SiOwasp, "JWT & session auth": SiJsonwebtokens, RBAC: UserCog, "CVE / CVSS triage": Bug, "TCP/IP & networking": Globe,
  // frontend
  React: SiReact, "Next.js": SiNextdotjs, "Redux Toolkit": SiRedux, Zustand: Box, "React Query": SiReactquery, "Tailwind CSS": SiTailwindcss, MUI: SiMui, Leaflet: SiLeaflet,
  // testing
  Jest: SiJest, Vitest: SiVitest, Unit: FlaskConical, Integration: Puzzle, E2E: Route,
};

// a skill without an entry simply has no icon
export default function SkillIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = ICONS[name];
  return Icon ? <span className="ico" aria-hidden="true"><Icon size={size} /></span> : null;
}
