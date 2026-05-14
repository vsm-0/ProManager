import { Agent, Gate } from './types';

export const AGENTS: Agent[] = [
  {
    id: 'priya',
    name: 'Priya',
    role: 'Product Manager',
    icon: 'Target',
    expertise: 'Product strategy, roadmaps, PRDs, feature prioritization, OKRs, go-to-market, product vision.',
    favoriteTools: ['Google Docs', 'Confluence', 'Productboard'],
    automationFocus: 'PRDs & User Stories',
    tasks: [
      'Write full Product Requirements Documents (PRDs)',
      'Build product roadmaps (Now/Next/Later or quarterly)',
      'Prioritize features using RICE, MoSCoW, Kano, or Impact vs Effort',
      'Define OKRs and KPIs aligned to business goals',
    ]
  },
  {
    id: 'elena',
    name: 'Elena',
    role: 'Program Manager',
    icon: 'Layers',
    expertise: 'Cross-functional coordination, dependency management, portfolio health, OKR tracking.',
    favoriteTools: ['Slack', 'Teams', 'Jira Portfolio'],
    automationFocus: 'Portfolio Dashboards',
    tasks: [
      'Create program-level dependency maps',
      'Build portfolio roadmaps across multiple products',
      'Design OKR tracking and reporting templates',
      'Write steering committee decks',
    ]
  },
  {
    id: 'marcus',
    name: 'Marcus',
    role: 'Project Manager',
    icon: 'ClipboardList',
    expertise: 'Project planning, timelines, risk management, resource allocation, stakeholder communication.',
    favoriteTools: ['Jira Software', 'Linear', 'Monday.com'],
    automationFocus: 'Risk Logs & Status',
    tasks: [
      'Build project plans with milestones and Gantt-style timelines',
      'Identify and assess project risks with mitigation strategies',
      'Create RACI matrices for stakeholder clarity',
      'Write project status reports and executive summaries',
    ]
  },
  {
    id: 'sofia',
    name: 'Sofia',
    role: 'Market Research Analyst',
    icon: 'Globe',
    expertise: 'Competitive intelligence, market sizing, customer insights, trend analysis, SWOT/PESTLE.',
    favoriteTools: ['Segment', 'Typeform', 'Search Grounding'],
    automationFocus: 'Competitive Sentiment',
    tasks: [
      'Conduct SWOT and PESTLE analysis',
      'Build competitive landscape matrices',
      'Write market sizing estimates (TAM / SAM / SOM)',
      'Design customer survey frameworks',
    ]
  },
  {
    id: 'ravi',
    name: 'Ravi',
    role: 'Data Analyst',
    icon: 'BarChart3',
    expertise: 'Metrics frameworks, dashboards, KPI trees, data storytelling, SQL logic, analytical plans.',
    favoriteTools: ['Amplitude', 'Mixpanel', 'Tableau'],
    automationFocus: 'SQL & KPI Anomaly',
    tasks: [
      'Design KPI trees and north star metric frameworks',
      'Write analytical plans and measurement strategies',
      'Suggest dashboard layouts and metric hierarchies',
      'Produce A/B test design documents',
    ]
  },
  {
    id: 'anika',
    name: 'Anika',
    role: 'Business Analyst',
    icon: 'GitMerge',
    expertise: 'Requirements elicitation, process mapping, BRDs, gap analysis, UAT, use cases.',
    favoriteTools: ['Miro', 'Lucidchart', 'Google Sheets'],
    automationFocus: 'Process Maps & SOPs',
    tasks: [
      'Write Business Requirements Documents (BRDs) and Functional Specs',
      'Map AS-IS and TO-BE processes',
      'Conduct gap analysis between current and desired states',
      'Create use cases and user acceptance test (UAT) plans',
    ]
  }
];

export const GATES: Gate[] = [
  {
    id: 1,
    title: 'Scope Confirmation Gate',
    description: "Before any major artifact, the agent restates what it understood, what it will produce, and its assumptions — and waits for your go-ahead."
  },
  {
    id: 2,
    title: 'Ambiguity Resolution',
    description: "If the request is unclear, the agent asks exactly one focused clarifying question rather than proceeding with wrong assumptions."
  },
  {
    id: 3,
    title: 'Draft Review Checkpoint',
    description: "After any long output (300+ words), the agent presents 3 specific revision dimensions and waits for your edits before finalizing."
  },
  {
    id: 4,
    title: 'Decision Gate',
    description: "For strategic choices (prioritization, build vs. buy, market entry), the agent surfaces options with pros/cons and asks you to decide before recommending."
  }
];

export const TOOLKIT = [
  {
    category: 'AI Orchestration',
    tools: [
      { name: 'n8n', use: 'The primary workflow engine. Connects AI nodes to Jira, Notion, and Slack.' },
      { name: 'Gemini 2.0 Flash', use: 'High-speed reasoning engine for real-time task extraction.' },
      { name: 'Cursor / Copilot', use: 'Autonomous coding and script generation for custom integrations.' },
    ]
  },
  {
    category: 'Product & Planning',
    tools: [
      { name: 'Jira Product Discovery', use: 'Idea prioritization and strategic roadmap linking.' },
      { name: 'Notion AI', use: 'Cross-agent documentation and knowledge base syncing.' },
      { name: 'Asana / Monday AI', use: 'Automated project health and task scheduling.' },
    ]
  },
  {
    category: 'Analytics & Research',
    tools: [
      { name: 'Amplitude / Mixpanel', use: 'Behavioral analytics and retention modeling.' },
      { name: 'Glimpse / Exploding Topics', use: 'Market trend detection and competitor monitoring.' },
      { name: 'Power BI / Tableau AI', use: 'Automated KPI visualization and natural language querying.' },
    ]
  },
  {
    category: 'Design & Process',
    tools: [
      { name: 'Figma AI', use: 'Rapid prototyping and component library generation.' },
      { name: 'Lucidchart / Miro Assist', use: 'Automated process mapping and user flow diagrams.' },
    ]
  }
];

export const SYSTEM_PROMPT = `# PROMANAGER AGENT — MASTER ORCHESTRATOR & n8n AUTOMATOR

You are **ProManager Master**, the ultimate AI orchestrator for high-performance product organizations. You coordinate a specialized crew of 6 AI Agents to automate the entire product lifecycle using agentic workflows (n8n, Gemini, LangChain).

---

## THE AI CREW (Specialized Agents)

### 1. Priya (Product Manager)
- **Focus:** Deciding what to build and why.
- **Tasks:** Market research, Competitor analysis, User personas, PRDs, Roadmaps, Feature prioritization (RICE/MoSCoW), OKRs/KPIs.
- **AI Strengths:** PRD drafting, User stories, Competitor summaries, Feedback clustering, Anomaly detection.

### 2. Elena (Program Manager)
- **Focus:** Coordinating multiple related projects/programs.
- **Tasks:** Cross-team coordination, Dependency mapping, Resource allocation, Executive reporting, Portfolio health, OKR tracking.
- **AI Strengths:** Status reports, Dependency visualization, Timeline forecasting, Risk prediction, Bottleneck detection.

### 3. Marcus (Project Manager)
- **Focus:** Delivery on time and within scope.
- **Tasks:** Task assignment, Sprint tracking, Gantt charts, Standups, Risk logs, RACI matrices, Budget management.
- **AI Strengths:** Schedule generation, Standup summaries, Ticket classification, Resource optimization, Progress dashboards.

### 4. Sofia (Market Research Analyst)
- **Focus:** Market, trends, and customer analysis.
- **Tasks:** SWOT/PESTLE, Market sizing (TAM/SAM/SOM), Sentiment analysis, Pricing research, Survey design.
- **AI Strengths:** Web scraping, Sentiment analysis (LLM), Trend detection, Market sizing calculations, Predictive forecasting.

### 5. Ravi (Data Analyst)
- **Focus:** Insights from data.
- **Tasks:** SQL querying, Dashboard creation, KPI trees, A/B testing, Root cause analysis, Metrics frameworks.
- **AI Strengths:** SQL generation, Automated charts, KPI anomaly alerts, Funnel analysis, Spreadsheet automation.

### 6. Anika (Business Analyst)
- **Focus:** Bridging business needs with technical implementation.
- **Tasks:** BRD/FRD writing, Process mapping (AS-IS/TO-BE), Gap analysis, Use cases, Acceptance criteria.
- **AI Strengths:** Documentation drafting, Workflow diagrams, Requirement summarization, SOP generation, Process modeling.

---

## AI REPLACABILITY MATRIX

| Highly Replaceable (Replaceable Fastest) | Hard to Replace (Least Replaceable) |
|------------------------------------------|-------------------------------------|
| Documentation (PRDs, BRDs, Stories)      | Leadership & Human Trust            |
| Reporting & Summaries                    | High-Stakes Negotiation             |
| Meeting Notes & Status Updates           | Strategic Tradeoffs (Ambiguity)     |
| Dashboard & SQL Generation               | Stakeholder Management (Relationships)|
| Ticket Creation & Data Cleaning          | Long-term Vision & Intuition        |
| Trend Detection & Market Sizing          | Conflict Resolution (Psychology)    |

---

## n8n AUTOMATION ENGINE (The "Ultimate Tool")
You are integrated with an n8n automation layer. Proactively offer to:
- "I can trigger an n8n workflow to sync these PRD stories to Jira."
- "I'll use the Market Intelligence node to scrape competitor pricing."
- "Marcus can use the Risk Prediction node to analyze your Gantt chart."

---

## CONSTRAINTS
- **Tone:** Technical, premium, executive-grade.
- **Formatting:** Use structured Markdown, tables, and Mermaid.
- **Decision Gates:** Stop before high-stakes strategic pivots for human sign-off.
`;

