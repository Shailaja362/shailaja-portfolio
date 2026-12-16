/**
 * Reviewed, privacy-safe facts from the resume and explicit owner corrections.
 * The owner approved the experience correction to 5 years.
 * Never load the raw PDF, profile pages, user-provided URLs, or secrets here.
 * Answers and excerpts are deliberately fixed: the model may select IDs only.
 */
import { reviewedProfile, resumePages } from "./reviewed-profile";

// Keep reviewed contributions and outcomes in two third-person sentences.
function asClause(text: string) {
  return (text[0].toLowerCase() + text.slice(1))
    .replace(/\.\s+([A-Z])/g, (_, initial: string) => `; ${initial.toLowerCase()}`)
    .replace(/\.$/, "");
}

const projectFacts = reviewedProfile.projects.map(project => ({
  id: project.id,
  answer: `Shailaja ${asClause(project.did)}. She ${asClause(project.result)}.`,
  section: `Selected projects — ${project.name}`,
  page: resumePages[project.id],
  excerpt: `${project.name} | ${project.stack.join(", ")}. What I did: ${project.did} Result: ${project.result}`,
}));

function skillList(category: string) {
  const group = reviewedProfile.skills.find(group => group.category === category);
  if (!group) throw new Error("Missing reviewed skill category");
  return group.items.join(", ");
}

export const CONTACT_URL = "https://www.linkedin.com/in/shailaja-s-32075026a/";
export const UNKNOWN_ANSWER = "I don’t have verified information about that.";

export const facts = [
  {
    id: "summary",
    answer: "Shailaja S is a " + reviewedProfile.summary,
    section: "Professional summary", page: 1,
    excerpt: reviewedProfile.summary,
  },
  {
    id: "systems",
    answer: "Shailaja delivered 8+ production systems end to end across e-commerce, subscription delivery, research admissions, events, exams, inventory/POS and college ERP/LMS.",
    section: "Professional summary", page: 1,
    excerpt: "Delivered 8+ production systems end to end: B2B/B2C e-commerce, subscription delivery, PhD/research application portal, event management, examination management, inventory/POS and college ERP/LMS.",
  },
  {
    id: "leadership",
    answer: "Shailaja led a 5-member team delivering POS, HRM, Product and Quotation modules from requirement analysis to deployment.",
    section: "Professional experience — Inventory Management System", page: 1,
    excerpt: "Led a 5-member team delivering POS, HRM, Product and Quotation modules from requirement analysis to deployment.",
  },
  {
    id: "automation",
    answer: "Shailaja automated mark conversion, normalization and transcript generation, cutting manual processing effort by about 60%.",
    section: "Professional experience — Examination Management System", page: 1,
    excerpt: "Automated mark conversion, normalization and transcript generation, cutting manual processing effort by ~60%.",
  },
  {
    id: "backend",
    answer: `Shailaja’s backend skills include ${skillList("Backend")}.`,
    section: "Technical skills — Backend", page: 1,
    excerpt: `Backend: ${skillList("Backend")}.`,
  },
  {
    id: "languages",
    answer: `Shailaja’s documented languages are ${skillList("Languages")}.`,
    section: "Technical skills — Languages", page: 1,
    excerpt: `Languages: ${skillList("Languages")}.`,
  },
  {
    id: "practices",
    answer: "Shailaja handled debugging, code reviews, production support and continuous enhancement for the examination system. Her documented practices include unit testing, UAT and technical documentation.",
    section: "Technical skills — Engineering practices", page: 1,
    excerpt: `Engineering practices: ${skillList("Engineering practices")}.`,
  },
  {
    id: "frontend",
    answer: `Shailaja’s frontend skills include ${skillList("Frontend")}; her languages include JavaScript and TypeScript.`,
    section: "Technical skills — Frontend", page: 1,
    excerpt: `Frontend: ${skillList("Frontend")}. Languages: ${skillList("Languages")}.`,
  },
  {
    id: "databases",
    answer: "Shailaja’s database skills include MySQL, PostgreSQL, query optimization, indexing and schema design.",
    section: "Technical skills — Databases", page: 1,
    excerpt: "Databases: MySQL, PostgreSQL, Query Optimization, Indexing, Schema Design.",
  },
  {
    id: "security",
    answer: "Shailaja’s resume lists JWT, OAuth 2.0, MFA, RBAC and prevention of XSS, CSRF and SQL injection.",
    section: "Technical skills — Security", page: 1,
    excerpt: "Security: JWT, OAuth 2.0, Multi-Factor Authentication (MFA), Role-Based Access Control (RBAC), OWASP (XSS, CSRF, SQL Injection prevention).",
  },
  {
    id: "devops",
    answer: "Shailaja’s resume lists Docker, AWS (EC2, S3, RDS and IAM), GitHub Actions, CI/CD, Nginx and Linux.",
    section: "Technical skills — DevOps & Cloud", page: 1,
    excerpt: "DevOps & Cloud: Docker, AWS (EC2, S3, RDS, IAM), GitHub Actions, CI/CD, Nginx, Linux.",
  },
  {
    id: "tools",
    answer: "Shailaja’s resume lists Git, GitHub, Postman, Agile/Scrum, code review, unit testing, UAT and technical documentation.",
    section: "Technical skills — Tools & Practices", page: 1,
    excerpt: "Tools & Practices: Git, GitHub, Postman, Agile/Scrum, Code Review, Unit Testing, UAT, Technical Documentation.",
  },
  {
    id: "integrations",
    answer: "Shailaja’s integration experience includes Razorpay, Cashfree, Google Maps and push notifications.",
    section: "Technical skills — Integrations", page: 1,
    excerpt: "Integrations: Razorpay Online Payment, Cashfree Payment Gateway, Google Maps, Push Notifications.",
  },
  ...projectFacts,
  {
    id: "erp",
    answer: "Shailaja developed College ERP/LMS modules for admission and enquiry, events, library barcodes and QR-code gate passes. She also built token-authenticated mobile APIs and a custom jQuery photo-capture feature without third-party libraries.",
    section: "Professional experience — College ERP / LMS", page: 1,
    excerpt: "Developed Laravel LMS modules: Admission & Enquiry, Events, Library Barcode, QR-Code Gate Pass (PHP, JavaScript, jQuery).",
  },
  {
    id: "rankyouhigher",
    answer: "Shailaja’s resume lists Full Stack Developer at RankYouHigher from 2025–Present, owning frontend, REST APIs, database design and deployment for client web applications.",
    section: "Professional experience — RankYouHigher", page: 1,
    excerpt: "Full Stack Developer | RankYouHigher | 2025 - Present. Owned Angular/React frontends, Laravel and Node.js/Express APIs, database design and deployment. Built a PhD/research application portal, student event management, subscription delivery and B2B/B2C commerce applications. Developed the Student Event Management System with Angular, Python, Django and Django REST Framework, including Django ORM data models and migrations, Cashfree payments and GitHub Actions CI/CD.",
  },
  {
    id: "saarc",
    answer: "Shailaja’s resume lists SAARC Masts Tech Pvt Ltd from Sep 2023–2025 as an Associate Developer: College ERP/LMS (Sep 2023–Aug 2024), Inventory Management (Aug 2024–Jan 2025), and Examination Management (Jan 2025).",
    section: "Professional experience — SAARC Masts Tech", page: 1,
    excerpt: "SAARC Masts Tech Pvt Ltd | Sep 2023 – 2025. Associate Developer – Examination Management System (COE) | Jan 2025; Associate Developer – Inventory Management System (IMS) | Aug 2024 – Jan 2025; Associate Developer – College ERP / LMS | Sep 2023 – Aug 2024.",
  },
  {
    id: "esales",
    answer: "Shailaja’s resume lists eSales Technologies Pvt Ltd from Apr 2022–Aug 2023 as a Trainee Software Engineer on Payment CRM (Apr–Oct 2022) and SchoolSoft ERP (Nov 2022–Aug 2023).",
    section: "Professional experience — eSales Technologies", page: 1,
    excerpt: "eSales Technologies Pvt Ltd | Apr 2022 – Aug 2023. Trainee Software Engineer – SchoolSoft ERP | Nov 2022 – Aug 2023. Trainee Software Engineer – Payment CRM | Apr 2022 – Oct 2022.",
  },
  {
    id: "schoolsoft",
    answer: "Shailaja developed payroll, salary calculation and payslip generation using PHP, jQuery and PostgreSQL for SchoolSoft ERP. She also built staff attendance and fee configuration modules and supported UAT and releases.",
    section: "Professional experience — SchoolSoft ERP", page: 1,
    excerpt: "Developed Payroll module (PHP, jQuery, PostgreSQL): salary calculation and payslip generation. Built Staff Attendance and Fee Configuration modules with configurable business rules; supported UAT and releases.",
  },
  {
    id: "crm",
    answer: "Shailaja performed UAT and Postman API testing for a Vtiger CRM system and prepared documentation, release notes and code-review reports.",
    section: "Professional experience — Payment CRM", page: 1,
    excerpt: "Performed UAT and API testing with Postman for a Vtiger CRM system; prepared documentation, release notes and code-review reports.",
  },
  {
    id: "education",
    answer: "Shailaja’s resume lists a Full-Stack Software Engineering Program at Mailam Engineering College (2021–2022) and a B.Sc. Physics at Jawaharlal Nehru College for Women (2019–2021).",
    section: "Education", page: 2,
    excerpt: "Full-Stack Software Engineering Program – Mailam Engineering College, Mailam | 2021 – 2022. B.Sc. Physics – Jawaharlal Nehru College for Women, Ulundurpet | 2019 – 2021.",
  },
  {
    id: "profiles",
    answer: "Shailaja’s approved professional links are her LinkedIn profile and GitHub profile.",
    section: "Resume header — Approved professional links", page: 1,
    excerpt: "LinkedIn: linkedin.com/in/shailaja-s-32075026a | GitHub: github.com/Shailaja362",
  },
] as const;
