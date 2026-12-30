// Logos for the skills strip. Brand logos come from simple-icons (CC0).
// Skills without a published logo get a small generic glyph or a text mark.
// Keys must match the skill names in content.ts exactly.
import {
  siClaude,
  siCss,
  siDocker,
  siDotnet,
  siExpo,
  siExpress,
  siFastapi,
  siGit,
  siGithubactions,
  siHtml5,
  siHuggingface,
  siJavascript,
  siJsonwebtokens,
  siKubernetes,
  siLinux,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siPytorch,
  siQualtrics,
  siReact,
  siRender,
  siSelenium,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";

export type Glyph =
  | "cloud"
  | "code"
  | "api"
  | "flow"
  | "check"
  | "shield"
  | "chart"
  | "table"
  | "layers"
  | "brain"
  | "users"
  | "doc"
  | "search"
  | "terminal";

export type SkillIcon =
  | { kind: "brand"; icon: SimpleIcon }
  | { kind: "glyph"; glyph: Glyph }
  | { kind: "text"; text: string };

const brand = (icon: SimpleIcon): SkillIcon => ({ kind: "brand", icon });
const glyph = (g: Glyph): SkillIcon => ({ kind: "glyph", glyph: g });
const text = (t: string): SkillIcon => ({ kind: "text", text: t });

export const skillIcons: Record<string, SkillIcon> = {
  // Languages
  Python: brand(siPython),
  TypeScript: brand(siTypescript),
  "JavaScript (ES6+)": brand(siJavascript),
  Java: text("J"),
  "C#": text("C#"),
  SQL: glyph("table"),
  PHP: brand(siPhp),
  HTML5: brand(siHtml5),
  CSS3: brand(siCss),
  // Front end and mobile
  React: brand(siReact),
  "React Native": brand(siReact),
  Expo: brand(siExpo),
  "Expo Router": brand(siExpo),
  "Tailwind CSS": brand(siTailwindcss),
  WordPress: brand(siWordpress),
  // Back end and APIs
  "Node.js": brand(siNodedotjs),
  "Express.js": brand(siExpress),
  FastAPI: brand(siFastapi),
  ".NET": brand(siDotnet),
  "REST APIs": glyph("api"),
  "Serverless functions": glyph("cloud"),
  "JWT authentication": brand(siJsonwebtokens),
  // Cloud and DevOps
  "AWS (Lambda, S3, EC2, RDS, IAM)": text("aws"),
  Docker: brand(siDocker),
  Kubernetes: brand(siKubernetes),
  "GitHub Actions CI/CD": brand(siGithubactions),
  Vercel: brand(siVercel),
  Render: brand(siRender),
  Git: brand(siGit),
  "Linux (SSH)": brand(siLinux),
  // Databases
  PostgreSQL: brand(siPostgresql),
  MySQL: brand(siMysql),
  "MongoDB (geospatial queries)": brand(siMongodb),
  Supabase: brand(siSupabase),
  // Testing
  "Unit and integration testing": glyph("check"),
  "Automated API testing": glyph("api"),
  Postman: brand(siPostman),
  Selenium: brand(siSelenium),
  // AI and ML
  "Claude Code": brand(siClaude),
  "MCP tool connections": brand(siModelcontextprotocol),
  "LLM APIs": glyph("brain"),
  "Tool calling": glyph("terminal"),
  PyTorch: brand(siPytorch),
  TensorFlow: brand(siTensorflow),
  "Hugging Face": brand(siHuggingface),
  BERT: glyph("brain"),
  RoBERTa: glyph("brain"),
  // Salesforce: development
  "Apex (triggers, batch, queueable, test classes)": glyph("code"),
  "Lightning Web Components": glyph("layers"),
  SOQL: glyph("table"),
  SOSL: glyph("search"),
  Visualforce: glyph("layers"),
  "Salesforce CLI": glyph("terminal"),
  // Salesforce: administration
  "Flows (record-triggered, scheduled)": glyph("flow"),
  "Approval Processes": glyph("check"),
  "Validation rules": glyph("shield"),
  "Custom objects and fields": glyph("table"),
  "Page layouts": glyph("layers"),
  Profiles: glyph("users"),
  Roles: glyph("users"),
  "Permission sets": glyph("shield"),
  "Sharing rules": glyph("shield"),
  // Salesforce: data and reporting
  "Salesforce reports and dashboards": glyph("chart"),
  "Power BI": glyph("chart"),
  Excel: glyph("table"),
  Qualtrics: brand(siQualtrics),
  "Data validation": glyph("check"),
  "Data migration": glyph("cloud"),
};
