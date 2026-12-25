/**
 * Centralized static content for PlaceMate's public marketing & info pages.
 * Edit text, team members, FAQs, resources, and sample feedback here
 * without touching component code.
 */

export const SITE_INFO = {
  name: "PlaceMate",
  tagline: "Smart campus placement tracking for students and placement cells.",
  universityCredit:
    "© 2026 PlaceMate. Built as a B.Tech project at Rayat Bahra Professional University.",
  studentProjectNote:
    "PlaceMate is a student-built project presented as a startup-style product.",
  contactEmail: "placemate.project@example.com",
  githubUrl: "https://github.com/",
  linkedinUrl: "https://www.linkedin.com/",
};

export const PUBLIC_NAV_LINKS = [
  { label: "Features", to: "/features" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Home", to: "/" },
      { label: "Features", to: "/features" },
      { label: "Log In", to: "/login" },
      { label: "Sign Up", to: "/signup" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Student Portal", to: "/dashboard" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Placement Guides", to: "/resources" },
      { label: "FAQ & Help", to: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Use", to: "/terms" },
    ],
  },
];

export const TECH_STACK = [
  { name: "React 19", role: "Frontend UI" },
  { name: "Tailwind CSS", role: "Responsive Styling" },
  { name: "Express.js", role: "REST API" },
  { name: "MongoDB", role: "Database" },
  { name: "JWT Auth", role: "Role-Based Security" },
  { name: "Recharts", role: "Placement Analytics" },
  { name: "Cloudinary", role: "Resume Storage" },
  { name: "Nodemailer", role: "Password Recovery" },
];

export const HONEST_HIGHLIGHTS = [
  { label: "Role-Based Access", value: "Student & Admin" },
  { label: "Application Pipeline", value: "5 Live Stages" },
  { label: "Reporting", value: "1-Click CSV Export" },
  { label: "Resume Handling", value: "Cloud Hosted" },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Build Your Placement Profile",
    description:
      "Students sign up, add academic details like branch and CGPA, and upload their resume securely.",
  },
  {
    step: "02",
    title: "Browse Verified Campus Drives",
    description:
      "Filter active job and internship openings by employment type, package, skills, and deadline.",
  },
  {
    step: "03",
    title: "Track Rounds & Export Insights",
    description:
      "Follow every application from Applied to Selected while placement admins monitor analytics and export CSV reports.",
  },
];

export const CORE_FEATURES = [
  {
    id: "dashboards",
    eyebrow: "Role-Based Experience",
    title: "Dedicated Student & Admin Dashboards",
    description:
      "Students see upcoming drives, application status breakdowns, and quick actions. Placement coordinators get full visibility into student readiness, active companies, and recruitment progress.",
    highlights: [
      "Interactive Recharts status distribution chart",
      "Quick filters for full-time and internship drives",
      "Real-time notifications for new drives and applications",
    ],
  },
  {
    id: "drives",
    eyebrow: "Opportunity Management",
    title: "Centralized Company & Job Drive Directory",
    description:
      "No more scattered spreadsheet links or lost messages. Every campus hiring drive lives in one searchable directory with eligibility criteria, CTC/stipend info, and application deadlines.",
    highlights: [
      "Search and filter by job type and company",
      "Detailed modal view with role requirements",
      "Admin tools to create, edit, and manage job postings",
    ],
  },
  {
    id: "tracking",
    eyebrow: "Pipeline Clarity",
    title: "End-to-End Application Status Tracking",
    description:
      "Track every candidate across five clear stages: Applied, Shortlisted, Interview, Selected, and Rejected—keeping both students and placement officers aligned.",
    highlights: [
      "One-click student application workflow",
      "Coordinator status updates with instant UI sync",
      "Filterable application history table",
    ],
  },
  {
    id: "reports",
    eyebrow: "Campus Insights",
    title: "Analytics & One-Click CSV Reports",
    description:
      "Placement cells can inspect drive-level statistics and download clean CSV exports of student placement records for department reviews and NAAC/university documentation.",
    highlights: [
      "Visual pipeline breakdown by application stage",
      "Backend-generated CSV export via json2csv",
      "Student directory management for admins",
    ],
  },
];

export const SAMPLE_FEEDBACK = [
  {
    quote:
      "Having all campus drives, eligibility criteria, and my application status in one dashboard is much easier than checking multiple PDFs.",
    author: "Aarav Sharma (Sample Student)",
    role: "B.Tech CSE · Final Year",
    badge: "Sample feedback",
  },
  {
    quote:
      "Filtering applicants by stage and exporting placement data to CSV saves hours of manual spreadsheet formatting during drive season.",
    author: "Placement Coordinator (Demo)",
    role: "Training & Placement Cell",
    badge: "Sample feedback",
  },
  {
    quote:
      "The clean status badges and chart breakdown make it immediately obvious which drives are open and where each application stands.",
    author: "Priya Verma (Sample Student)",
    role: "B.Tech ECE · Pre-Final Year",
    badge: "Sample feedback",
  },
];

export const PLACEMENT_RESOURCES = [
  {
    slug: "ats-friendly-resume-checklist",
    category: "Resume Prep",
    readTime: "4 min read",
    title: "ATS-Friendly Resume Checklist for B.Tech Freshers",
    summary:
      "A practical checklist for formatting technical projects, internships, and core skills so recruiters and screening tools read them cleanly.",
    points: [
      "Keep layout single-column with clear headings: Education, Skills, Projects, Experience.",
      "Quantify project outcomes (e.g., API response time, dataset size, or user workflow solved).",
      "Export as a clean text-selectable PDF before uploading to your PlaceMate profile.",
    ],
  },
  {
    slug: "campus-interview-round-guide",
    category: "Interview Prep",
    readTime: "5 min read",
    title: "Navigating Campus Placement Rounds Step by Step",
    summary:
      "Understand what recruiters look for across online assessments, technical interviews, and HR discussions.",
    points: [
      "Online Assessment: Focus on arrays, strings, hashing, and basic SQL/aptitude timing.",
      "Technical Round: Be ready to explain architecture, database schema, and trade-offs in your B.Tech projects.",
      "HR Round: Prepare concise stories around teamwork, debugging challenges, and role interest.",
    ],
  },
  {
    slug: "preparing-for-project-viva-and-demos",
    category: "Project Showcase",
    readTime: "3 min read",
    title: "How to Present Full-Stack Projects in Interviews",
    summary:
      "Turn your college capstone project into a strong engineering talking point with clear architecture explanations.",
    points: [
      "Start with the real problem statement and user roles (e.g., Student vs. Admin).",
      "Walk through authentication (JWT), data validation, and cloud file storage choices.",
      "Highlight one bug you diagnosed and how you verified the fix.",
    ],
  },
  {
    slug: "placement-season-etiquette",
    category: "Campus Drives",
    readTime: "3 min read",
    title: "Campus Drive Readiness & Application Etiquette",
    summary:
      "Simple habits to avoid missed deadlines, incomplete profiles, or last-minute resume errors during peak placement weeks.",
    points: [
      "Verify your CGPA, branch, and contact details before applying to eligibility-gated drives.",
      "Track shortlisted dates early and keep both digital and printed resume copies ready.",
      "Monitor status changes regularly inside the Applications tab.",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "What is PlaceMate?",
    answer:
      "PlaceMate is a full-stack campus placement management portal built as a B.Tech project at Rayat Bahra Professional University. It connects students and placement coordinators in one workflow.",
  },
  {
    question: "Who can use PlaceMate?",
    answer:
      "PlaceMate supports two roles: Students (who browse drives, upload resumes, apply, and track application statuses) and Admins / Placement Coordinators (who post drives, review applicants, manage students, and export CSV reports).",
  },
  {
    question: "How are resumes and account credentials handled?",
    answer:
      "Authentication uses hashed passwords (bcryptjs) and JSON Web Tokens (JWT), while uploaded resumes are stored via Cloudinary. Password reset links are delivered using Nodemailer.",
  },
  {
    question: "Is PlaceMate a commercial SaaS product?",
    answer:
      "No. PlaceMate is a student-built B.Tech project presented in a startup-style format to demonstrate real-world full-stack engineering and UI/UX design.",
  },
  {
    question: "Can placement coordinators export application data?",
    answer:
      "Yes. Logged-in admin users can export placement reports directly to CSV from the dashboard using the backend reporting endpoint.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Navtej Singh (Update Name)",
    role: "Full-Stack Developer & UI Architecture",
    bio: "Designed the React frontend, Express/MongoDB backend APIs, role-based authentication, and placement dashboard workflows.",
  },
  {
    name: "Teammate Name (Placeholder)",
    role: "Backend & Database Engineering",
    bio: "Contributed to schema design, application pipeline endpoints, validation middleware, and CSV report generation.",
  },
  {
    name: "Teammate Name (Placeholder)",
    role: "Testing & Documentation",
    bio: "Handled API testing, user flow verification, responsive QA, and B.Tech project report preparation.",
  },
];

export const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: 2026",
    sections: [
      {
        heading: "1. Purpose of This Project",
        body: "PlaceMate is an academic B.Tech project built at Rayat Bahra Professional University. Data entered during demonstrations is used strictly to showcase placement portal functionality.",
      },
      {
        heading: "2. Information Stored",
        body: "When you create an account, PlaceMate stores your name, email address, role, academic profile details, application records, and any resume file you choose to upload.",
      },
      {
        heading: "3. Authentication & Security",
        body: "Passwords are stored using cryptographic hashing, and sessions use JWT tokens. Please avoid entering sensitive personal or financial information during demo use.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    updated: "Last updated: 2026",
    sections: [
      {
        heading: "1. Educational Demonstration",
        body: "PlaceMate is provided as a student-built software project for educational evaluation and portfolio presentation, without commercial guarantees or SLA commitments.",
      },
      {
        heading: "2. Acceptable Use",
        body: "Users testing the application agree not to upload malicious files, attempt unauthorized admin access, or disrupt demo data for other reviewers.",
      },
      {
        heading: "3. Sample Content",
        body: "Marketing descriptions, sample feedback cards, and starter placement guides are demonstration content created for the project interface.",
      },
    ],
  },
};
