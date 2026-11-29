/**
 * All portfolio content lives here, so updating the site never means touching components.
 * TODO(Harsh): fill in `email` and `linkedin`. Empty values are hidden automatically.
 */

export const profile = {
  name: 'Harsh Metrey',
  role: 'Senior Frontend & Cross-Platform Engineer',
  location: 'Gurugram, India',
  headline: 'I build React and React Native apps, and the components other teams build on.',
  intro:
    'Eight years shipping production web and mobile software. I currently lead a cross-platform team at Accenture, mentor engineers, and publish open-source tools for the React ecosystem.',
  availability: 'Open to senior / lead roles and select freelance projects',
  email: '', // e.g. 'harsh@yourdomain.com'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  github: 'https://github.com/harshmetrey',
  npm: 'https://www.npmjs.com/~harsh_metrey',
};

export interface Package {
  name: string;
  tagline: string;
  description: string;
  points: string[];
  install: string;
  npm: string;
  repo: string;
  stack: string[];
  demo?: 'carousel';
}

export const packages: Package[] = [
  {
    name: 'universal-headless-carousel',
    tagline: 'One carousel API for React and React Native',
    description:
      'A framework-agnostic state engine with two renderers: CSS Scroll Snap on the web and FlatList physics on native. Use the drop-in component, or take the headless hooks and own every pixel.',
    points: [
      'Shared core state machine, separate web and native engines',
      'Loop, autoplay, custom arrows, dots and card sizing',
      'Keyboard and screen-reader support built in',
      'Turborepo monorepo with CI-driven npm publishing',
    ],
    install: 'npm i universal-headless-carousel',
    npm: 'https://www.npmjs.com/package/universal-headless-carousel',
    repo: 'https://github.com/harshmetrey/universal-headless-carousel',
    stack: ['TypeScript', 'React', 'React Native', 'tsup', 'Turborepo'],
    demo: 'carousel',
  },
  {
    name: '@harsh_metrey/code-standard',
    tagline: 'Zero-config linting and formatting for React teams',
    description:
      'One dev dependency gives a whole organisation the same ESLint and Prettier rules. A CLI detects the project type and sets up configs, VS Code auto-fix and pre-commit hooks in one command.',
    points: [
      'Presets for TypeScript, React and React Native',
      'Custom AST rule that enforces design-system imports',
      'CLI provisions VS Code settings, Husky and lint-staged',
      'Rule tests run against real syntax trees',
    ],
    install: 'npx @harsh_metrey/code-standard init',
    npm: 'https://www.npmjs.com/package/@harsh_metrey/code-standard',
    repo: 'https://github.com/harshmetrey/code-standard',
    stack: ['Node.js', 'ESLint', 'Prettier', 'AST', 'CLI'],
  },
];

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  link?: { label: string; href: string };
  status?: string;
}

export const projects: Project[] = [
  {
    name: 'FinTrack',
    summary:
      'A personal-finance platform for salaried professionals in India: a React web dashboard for tax, investments and net worth, and an offline-first Expo app, sharing one tested TypeScript core.',
    stack: ['React 19', 'React Native', 'Expo Router', 'SQLite', 'Turborepo'],
    status: 'Source going public soon',
  },
];

export const experience = [
  {
    org: 'Accenture',
    role: 'Team Lead, Senior Frontend & Cross-Platform Developer',
    detail:
      'Lead mobile development for an enterprise client: React Native architecture, code reviews and delivery. Mentor engineers through the internal mentor–mentee programme.',
  },
  {
    org: 'Accenture',
    role: 'Application Development Senior Analyst',
    detail: 'Built enterprise React web applications and guided a small team of developers.',
  },
  {
    org: 'Technoarch Softwares, Noida',
    role: 'Software Developer',
    detail: 'Built web applications for clients with React, Redux and Node.js.',
  },
];

export const services = [
  { title: 'Web applications', detail: 'Dashboards, portals and product UIs in React and Next.js, built to be fast and maintainable.' },
  { title: 'Mobile apps', detail: 'iOS and Android from one React Native / Expo codebase, from MVP to store release.' },
  { title: 'Component libraries', detail: 'Shared UI kits and design systems that web and mobile teams can both use.' },
  { title: 'Code-quality and performance audits', detail: 'A written review of your React codebase with prioritised fixes.' },
];

export const skills = [
  'React', 'React Native', 'TypeScript', 'Next.js', 'Expo', 'Redux', 'Node.js',
  'Vite', 'Turborepo', 'Jest', 'Accessibility', 'CI/CD',
];

export const credentials = [
  'B.Tech, Computer Science, Rajasthan Technical University',
  'Google AI Essentials and Google AI Professional certificates',
];
