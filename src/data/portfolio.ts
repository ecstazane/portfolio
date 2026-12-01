export type Project = {
  id: string
  title: string
  category: string
  summary: string
  role: string
  focus: string
  tags: string[]
  highlights: string[]
  link?: string
  embedUrl?: string
}

export type CaseStudy = {
  id: string
  projectId: string
  title: string
  summary: string
  type: string
  context: string
  problem: string
  task: string
  result: string
  steps: { title: string; detail: string }[]
  screens: string[]
}

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  highlights: string[]
}

export const portfolio = {
  name: "Kirk Zane Fernando",
  eyebrow: "Portfolio 2026",
  roles: ["Web Developer", "Database Administrator", "IT Graduate"],
  impactLine:
    "Currently maintaining production databases at Accenture after building JavaScript and MongoDB applications at Gallium31.",
  tagline:
    "Web developer and database administrator building responsive JavaScript applications, secure APIs, and dependable data solutions.",
  location: "Binangonan, Calabarzon, Philippines",
  email: "kirkzanemf@gmail.com",
  openTo: "Web development and database opportunities",
  availability: {
    status: "Working at Accenture",
    statusDetail: "Database Administrator, September 2026 - Present.",
    currentWindow: "September 2026 - Present",
    ojtWindow: "January - May 2026",
    ojtDetail: "Developer at Gallium31, building JavaScript and MongoDB web application features.",
    graduationTarget: "BS Information Technology, 2026",
  },
  about:
    "I am Kirk Zane Fernando, an Information Technology graduate and web developer with hands-on experience across responsive frontends, JavaScript applications, MongoDB-backed APIs, JWT authentication, and production database administration. I enjoy working at the data layer behind applications, turning requirements into reliable solutions, and improving performance, security, and maintainability.",
  education: {
    school: "STI College",
    detail: "Bachelor of Science in Information Technology | 2022 - 2026",
    points: [
      "Completed a Bachelor of Science in Information Technology.",
      "Built practical experience across frontend development, backend APIs, and database systems.",
      "Applied classroom foundations in professional web development and production database work.",
    ],
  },
  focus: [
    "Building responsive JavaScript applications and REST APIs",
    "Designing MongoDB data models and optimizing database queries",
    "Securing applications with JWT authentication and access control",
  ],
  stackGroups: {
    "Web Development": ["JavaScript", "HTML5", "CSS3", "Frontend Development", "Responsive Design", "REST APIs"],
    "Backend & Databases": ["MongoDB", "Data Modeling", "Query Optimization", "Database Administration", "Backup & Recovery"],
    "Security & Tools": ["JWT Authentication", "Access Control", "Git"],
  },
  experience: [
    {
      company: "Accenture in the Philippines",
      role: "Database Administrator",
      period: "September 2026 - Present",
      location: "Philippines",
      highlights: [
        "Maintain production databases that power client applications, ensuring availability, data integrity, and performance.",
        "Troubleshoot data-layer issues and optimize queries to keep dependent applications fast and reliable.",
        "Manage access, backups, and migrations while working with developers to turn requirements into solid data solutions.",
      ],
    },
    {
      company: "Gallium31 Corporation",
      role: "Developer",
      period: "January - May 2026",
      location: "Makati, Philippines",
      highlights: [
        "Built and maintained web application features using JavaScript and MongoDB.",
        "Implemented secure authentication and protected routes with JSON Web Tokens (JWT).",
        "Designed database schemas and API endpoints, and debugged issues to improve stability.",
      ],
    },
    {
      company: "Assumpta Dog and Cat Clinic - Cainta",
      role: "Frontend Developer",
      period: "October 2024 - April 2025",
      location: "Philippines",
      highlights: [
        "Designed and developed responsive, user-friendly web interfaces for a veterinary clinic.",
        "Turned client requirements into functional, cross-browser and mobile-friendly pages, and maintained the site based on feedback.",
      ],
    },
  ] as Experience[],
  projects: [
    {
      id: "gallium",
      title: "Gallium31 Web Application",
      category: "Professional",
      summary:
        "Built and maintained JavaScript web application features backed by MongoDB, with secure JWT authentication and reliable API endpoints.",
      role: "Developer",
      focus: "JavaScript features, secure authentication, database-backed APIs",
      tags: ["JavaScript", "MongoDB", "REST APIs", "JWT", "Data Modeling"],
      highlights: [
        "Built and maintained web application features using JavaScript and MongoDB.",
        "Implemented secure authentication and protected routes with JSON Web Tokens.",
        "Designed database schemas and API endpoints, then debugged issues to improve stability.",
      ],
    },
    {
      id: "assumpta",
      title: "Assumpta Dog and Cat Clinic Website",
      category: "Client Project",
      summary:
        "Designed and developed responsive, user-friendly web interfaces for a veterinary clinic, translating client requirements into functional pages.",
      role: "Frontend Developer",
      focus: "Responsive design, cross-browser support, client feedback",
      tags: ["JavaScript", "HTML5", "CSS3", "Responsive Design", "Frontend Development"],
      highlights: [
        "Designed responsive and user-friendly interfaces for the clinic.",
        "Delivered cross-browser and mobile-friendly pages from client requirements.",
        "Maintained and refined the website based on stakeholder feedback.",
      ],
    },
    {
      id: "monostock",
      title: "MonoStock Inventory Dashboard",
      category: "Personal",
      summary:
        "A minimalist CRUD inventory dashboard for creating, editing, searching, and tracking products with persistent browser storage.",
      role: "Frontend Developer",
      focus: "CRUD workflows, local persistence, responsive data UI",
      tags: ["JavaScript", "CRUD", "LocalStorage", "Responsive UI", "Accessibility"],
      highlights: [
        "Built complete create, read, update, and delete workflows for inventory records.",
        "Added product search, low-stock indicators, and live inventory statistics.",
        "Designed a clean responsive interface that works without a backend or installation.",
      ],
      link: "https://ecstazane.github.io/minimal-crud-dashboard/",
      embedUrl: "https://ecstazane.github.io/minimal-crud-dashboard/",
    },
    {
      id: "ctrl-glow",
      title: "CTRL+GLOW Y2K Storefront",
      category: "Personal",
      summary:
        "A playful Y2K-inspired ecommerce concept with product filters, a persistent shopping cart, and a responsive editorial storefront.",
      role: "Frontend Developer + UI Designer",
      focus: "Ecommerce interactions, visual direction, responsive shopping flow",
      tags: ["JavaScript", "Ecommerce", "LocalStorage", "Y2K UI", "Responsive Design"],
      highlights: [
        "Created a distinctive Y2K visual system with expressive typography, chrome details, and bold product cards.",
        "Implemented category filtering, cart quantity controls, and live subtotal calculations.",
        "Persisted cart state in the browser and optimized the experience for desktop and mobile.",
      ],
      link: "https://ecstazane.github.io/y2k-ecommerce/",
      embedUrl: "https://ecstazane.github.io/y2k-ecommerce/",
    },
    {
      id: "zgarage",
      title: "zGarage Interactive Web Experience",
      category: "Personal",
      summary: "A live interactive garage-themed web experience deployed on GitHub Pages for hands-on browsing.",
      role: "Frontend + interaction design",
      focus: "Interactive UI, animation polish, embed readiness",
      tags: ["JavaScript", "Interactive UI", "GitHub Pages", "Web Animation"],
      highlights: [
        "Built as a browser-first interactive experience with user-driven controls and dynamic visual states.",
        "Published with zero-install access so reviewers can test it instantly from any device.",
        "Embedded directly in this portfolio for in-page live interaction.",
      ],
      link: "https://ecstazane.github.io/zGarage/",
      embedUrl: "https://ecstazane.github.io/zGarage/",
    },
  ] as Project[],
  legacyCaseStudies: [
    {
      id: "gallium-search-flow",
      projectId: "gallium",
      title: "Role-Based Search & Pagination Reliability",
      summary: "Unified search, sort, and pagination behavior across role dashboards.",
      type: "NDA-safe Case Study",
      context:
        "Internal logistics admin platform with a React + MUI frontend, NestJS API (Sequelize + MariaDB), and an Nginx router for UI/API paths and websocket traffic.",
      problem:
        "Search, filter, and sort states behaved inconsistently across role-based screens, causing confusing empty results, mismatched pagination counts, or fallback data.",
      task:
        "Align UI search/sort/filter logic across role-based pages while preserving the existing UX and delivery timeline.",
      result:
        "Delivered consistent search/sort behavior with accurate row counts and pagination, improving trust in filtered results and reducing operator confusion.",
      steps: [
        {
          title: "Audit existing search behavior",
          detail:
            "Mapped where modules used conditional result selection and identified mismatches between filtered output, pagination, and default data rendering.",
        },
        {
          title: "Standardize filter + sort checks",
          detail:
            "Applied consistent filter-state checks and sorting so view layers switch cleanly between default datasets and processed datasets.",
        },
        {
          title: "Validate responsive layouts",
          detail:
            "Verified the same search + table behavior on mobile breakpoints to keep cards, tables, and dialogs consistent across screen sizes.",
        },
        {
          title: "Improve empty-state feedback",
          detail:
            "Adjusted screen feedback text to clearly distinguish 'no records' from 'no matching results' for faster operator decisions.",
        },
        {
          title: "Cross-role validation",
          detail:
            "Verified behavior across multiple role pages and data table/card variants to avoid regressions before handoff.",
        },
      ],
      screens: ["Search input and table state transition", "Role dashboard list view with filtered state", "No matching results feedback card"],
    },
    {
      id: "gallium-company-lifecycle",
      projectId: "gallium",
      title: "Company Deactivation Safety",
      summary: "Prevented orphaned access by aligning profile archival with user deactivation.",
      type: "NDA-safe Case Study",
      context:
        "Admin tooling for managing company profiles and member access in a multi-tenant logistics platform.",
      problem:
        "Removing a company risked leaving member profiles and user access active, creating inconsistent access states.",
      task:
        "Implement a safe deactivation flow that archives member profiles and deactivates users only when no active profiles remain.",
      result:
        "Delivered a predictable deactivation flow that keeps company membership and user access aligned after removals, reducing the chance of orphaned access.",
      steps: [
        {
          title: "Identify impacted profiles",
          detail:
            "Queried company member profiles and tracked user IDs tied to the company being removed.",
        },
        {
          title: "Archive member profiles",
          detail:
            "Soft-deleted member profiles to preserve history while removing active access.",
        },
        {
          title: "Deactivate users without active profiles",
          detail:
            "Checked for remaining active profiles before disabling user access to avoid unintended lockouts.",
        },
        {
          title: "Finalize removal",
          detail:
            "Completed the company removal after dependent profiles and access states were handled.",
        },
      ],
      screens: ["Company member listing", "Archive status indicators", "Admin removal workflow"],
    },
    {
      id: "assumpta-employee-system",
      projectId: "assumpta",
      title: "Clinic Employee Management Capstone",
      summary: "Centralized attendance, payroll, and leave handling into one system.",
      type: "Academic Case Study",
      context:
        "4th-year capstone for Assumpta Dog & Cat Clinic Cainta branch, where payroll and employee records were previously managed manually in spreadsheets.",
      problem:
        "Manual payroll preparation caused delays and errors, while attendance, leave, and payslip handling required heavy admin effort.",
      task:
        "Build a web-based payroll management system with role-based access for admins and employees, including attendance, payroll, and leave modules.",
      result:
        "Delivered a centralized platform that improved payroll accuracy, attendance visibility, and leave processing based on testing with clinic staff.",
      steps: [
        {
          title: "Mapped clinic policies and roles",
          detail:
            "Translated clinic rules for employee types, payroll periods, and leave handling into clear admin and employee permissions.",
        },
        {
          title: "Implemented attendance and payroll modules",
          detail:
            "Built QR-based time in/time out attendance capture, payroll computations, and digital payslip generation in one web flow.",
        },
        {
          title: "Implemented leave and overtime workflows",
          detail:
            "Added leave request/approval handling and overtime-aware records so payroll adjustments could be processed consistently.",
        },
        {
          title: "Validated through alpha and beta testing",
          detail:
            "Tested login roles, attendance capture, payroll output, and leave transitions with clinic-side users before final turnover.",
        },
      ],
      screens: [
        "Admin dashboard with employee, attendance, and payroll overview",
        "Employee dashboard with attendance, leave, overtime, and payslip access",
        "Leave request and approval/decline workflow pages",
      ],
    },
  ] as CaseStudy[],
  caseStudies: [] as CaseStudy[],
  socialLinks: [
    { label: "GitHub", url: "https://github.com/ecstazane" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/kirk-zanefernando-6613b6387/" },
    { label: "Gallium31", url: "https://www.gallium31.com/" },
  ],
}
