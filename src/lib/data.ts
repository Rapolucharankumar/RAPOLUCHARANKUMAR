export type Project = {
  slug: string;
  title: string;
  heroImage: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  challenges: string;
  screenshots: string[];
  liveDemo?: string;
  github?: string;
};

export type TimelineItem = {
  title: string;
  subtitle: string;
  date: string;
  type: 'experience' | 'education' | 'certification';
  description: string;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const personalInfo = {
  name: "Charan Kumar Rapolu",
  tagline: "AI & Full-Stack Developer",
  taglineSub: "building AI-powered products and clean, responsive UIs.",
  subtext: "Computer Science and Engineering (AI & ML) undergrad focused on AI tools, UI/UX, and rapid prototyping. Currently open to Software Engineer / Full-Stack / Frontend / AI-ML internship roles.",
  email: "rapolucharan5@gmail.com",
  linkedin: "https://linkedin.com/in/charan-kumar-rapolu",
  github: "https://github.com/Rapolucharankumar",
  location: "Hyderabad, India",
  phone: "+91-9014229165",
  resumeUrl: "/resume.pdf"
};

export const skillsData: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Java", "Python", "JavaScript", "SQL", "HTML", "CSS"]
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion"]
  },
  {
    category: "Backend",
    skills: ["Flask", "Node.js", "Express.js", "REST APIs"]
  },
  {
    category: "Database",
    skills: ["MongoDB", "SQLite", "Supabase"]
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Figma", "Postman", "Vercel"]
  },
  {
    category: "Cloud & OS",
    skills: ["AWS Cloud Practitioner", "Linux Basics"]
  }
];

export const projectsData: Project[] = [
  {
    slug: "charvia",
    title: "Charvia",
    heroImage: "/projects/charvia-hero.jpg",
    description: "AI career platform offering ATS resume analysis, interview preparation, and AI-powered career assistance.",
    problem: "Job seekers struggle to optimize resumes for complex applicant tracking systems (ATS) and prepare effectively for role-specific interviews.",
    solution: "Built an intelligent scoring engine that evaluates resume keyword density and alignment, combined with a generative AI mock interview flow that asks dynamic questions and grades answers in real-time.",
    features: [
      "ATS Keyword Analysis & Resume Scoring",
      "Dynamic AI Interview Simulator with custom question generation",
      "Real-time feedback loops with action points",
      "Tailored career path recommendation module"
    ],
    techStack: ["Next.js", "TypeScript", "Gemini API", "Tailwind CSS", "Framer Motion"],
    challenges: "Handling streaming generative responses for large-scale feedback in real-time while maintaining UI responsiveness and layout stability.",
    screenshots: [],
    github: "https://github.com/Rapolucharankumar/Charvia"
  },
  {
    slug: "vibevault",
    title: "VibeVault",
    heroImage: "/projects/vibevault-hero.jpg",
    description: "A music and vibe curation web app designed to let users explore, create, and organize playlists that match their current emotional vibes.",
    problem: "Standard music platforms categorize playlists mostly by static genres rather than matching the user's specific, fluid emotional state and current ambiance.",
    solution: "Created a mood-to-playlist mapper using custom algorithms that match Spotify audio features (valence, energy, tempo) to curated emotional profiles.",
    features: [
      "Vibe & mood matching algorithms",
      "Playlist export and Spotify sync integration",
      "Interactive audio visualization visual elements",
      "Responsive aesthetic dashboard styled around current vibe"
    ],
    techStack: ["TypeScript", "React", "Tailwind CSS", "Spotify Web API"],
    challenges: "Synchronizing state across custom music player controls and Spotify SDK instances while managing token authentication lifecycles.",
    screenshots: [],
    github: "https://github.com/Rapolucharankumar/Vibe_Vault"
  },
  {
    slug: "one-piece-explorer",
    title: "One Piece Character Explorer",
    heroImage: "/projects/onepiece-hero.jpg",
    description: "Next.js application featuring optimized API integration and a responsive interface for searching and exploring One Piece characters and lore.",
    problem: "Anime fans lack a consolidated, fast, and interactive portal to search, filter, and study character statistics, affiliations, and story arcs.",
    solution: "Designed a Client-side searchable character encyclopedia using REST API pre-fetching and caching strategies, reducing loading times for image-heavy cards.",
    features: [
      "Fast client-side indexing and searching",
      "Detailed stats cards and visual character grids",
      "Dynamic filter categories by crew, bounty, and powers",
      "Fully responsive and immersive grid layout"
    ],
    techStack: ["Next.js", "TypeScript", "REST APIs", "Tailwind CSS"],
    challenges: "Dealing with inconsistent data schemas and pagination from public anime APIs while delivering a uniform card template.",
    screenshots: [],
    github: "https://github.com/Rapolucharankumar/ONE-PIECE"
  },
  {
    slug: "cherryquest-ai",
    title: "CherryQuest AI",
    heroImage: "/projects/cherryquest-hero.jpg",
    description: "AI learning platform built with Flask, REST APIs, and a modular backend architecture.",
    problem: "Traditional online learning systems rely on fixed, non-adaptive course pathways that fail to adjust to a student's personal strength and speed.",
    solution: "Developed a Python Flask modular backend that evaluates quiz performance on-the-fly and dynamically adjusts difficulty and content delivery.",
    features: [
      "Modular Python Flask server architecture",
      "Adaptive quiz generation based on user logs",
      "RESTful API design for separating backend logic and frontend templates",
      "Progressive visual learning paths"
    ],
    techStack: ["Flask", "Python", "REST APIs", "HTML5", "CSS3", "Tailwind CSS"],
    challenges: "Managing thread-safe database states in sqlite during concurrent session assessments while keeping latency below 150ms.",
    screenshots: []
  },
  {
    slug: "fandom-vibe",
    title: "FANDOM-VIBE",
    description: "A community portal connecting fans with interactive media, curated vibes, and public message boards.",
    problem: "Fandom groups suffer from fragmented social spaces, missing a specialized environment that merges community discussions and mood curation.",
    solution: "Synthesized a real-time discussion portal with multi-threaded post structures and real-time state synchronization.",
    features: [
      "Real-time message boards and chat sections",
      "Interactive media hubs for user content uploads",
      "Frictionless client authentication workflows"
    ],
    techStack: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS"],
    challenges: "Implementing optimized image compression on the client before uploading to storage to keep loading speeds fast.",
    heroImage: "/projects/fandomvibe-hero.jpg",
    screenshots: [],
    github: "https://github.com/Rapolucharankumar/FANDOM-VIBE"
  },
  {
    slug: "gym-system",
    title: "Gym Management System",
    heroImage: "/projects/gym-hero.jpg",
    description: "Full-stack Flask & SQLite app with authentication, CRUD functionality, and a BMI calculator.",
    problem: "Independent gym owners struggle with manual sheet logging or bloated expensive software to track memberships and fitness progress.",
    solution: "Provided a lightweight local dashboard with user validation, enabling staff to add, update, and terminate memberships easily.",
    features: [
      "Secure user login and admin registration controls",
      "Full database CRUD controls for membership lists",
      "Integrated BMI calculator utility for quick client diagnostics"
    ],
    techStack: ["Flask", "SQLite", "Python", "Tailwind CSS"],
    challenges: "Configuring relational constraints in SQLite to ensure active membership status deletes don't orphan transaction logs.",
    screenshots: []
  },
  {
    slug: "traceguard",
    title: "TraceGuard",
    heroImage: "/projects/traceguard-hero.jpg",
    description: "Cybersecurity visualization tool and asset tracking system monitoring network logs and anomaly alerts.",
    problem: "Security analysts are overloaded with rows of flat text logs, which obscure network trends and make active intrusion identification slow.",
    solution: "Engineered a responsive dashboard with graphical widgets that parse log levels and trigger alerts when traffic crosses safety limits.",
    features: [
      "Live parsed log tracking graph charts",
      "Color-coded warning systems based on threshold severity",
      "Interactive data tables filtering by IP and protocol type"
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js"],
    challenges: "Ensuring chart re-rendering executes efficiently without creating memory leaks in local React hook state.",
    screenshots: []
  }
];

export const timelineData: TimelineItem[] = [
  {
    title: "Visual Designer Intern",
    subtitle: "The Youth Prism",
    date: "May 2026 – Present",
    type: "experience",
    description: "Designing user interfaces, branding assets, and marketing layouts to establish cohesive digital themes and intuitive customer journeys."
  },
  {
    title: "Full Stack Java Developer Intern",
    subtitle: "The Developers Arena",
    date: "Nov 2025 – May 2026",
    type: "experience",
    description: "Built robust backends in Java and Spring Boot, developed responsive user interfaces, and integrated relational databases to deliver end-to-end features."
  },
  {
    title: "Full Stack Web Development Intern",
    subtitle: "CODTECH IT Solutions",
    date: "Sept 2025 – Oct 2025",
    type: "experience",
    description: "Assisted in writing clean, reusable React components, RESTful APIs, and configuring databases for fast prototype launches."
  },
  {
    title: "B.Tech, Artificial Intelligence & Machine Learning",
    subtitle: "St. Mary's Engineering College, JNTUH",
    date: "2022 – Expected 2026",
    type: "education",
    description: "Core academic tracks in Machine Learning algorithms, Data Structures, Web Technologies, and software engineering. Practical experience building 6+ real-world applications."
  },
  {
    title: "AWS Cloud Quest Certification",
    subtitle: "Amazon Web Services",
    date: "2025",
    type: "certification",
    description: "Earned AWS Cloud Practitioner status through hands-on virtual cloud environments, specializing in IAM, S3, EC2, and database solutions."
  },
  {
    title: "Full Stack Java Development Certification",
    subtitle: "JNTUH / Industry Partner",
    date: "2025",
    type: "certification",
    description: "Completed comprehensive practical training in core Java, JSP, Servlets, Hibernate, and Spring frameworks."
  },
  {
    title: "Winzara B2C Certification",
    subtitle: "Winzara",
    date: "2025",
    type: "certification",
    description: "Acquired certification in customer-focused digital solution strategies, emphasizing B2C UX/UI patterns."
  }
];
