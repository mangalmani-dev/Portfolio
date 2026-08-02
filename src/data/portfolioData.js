export const personalData = {
  name: "Mangalmani Tiwari",
  role: "Full Stack Engineer",
  roles: [
    "Full Stack Engineer",
    "Backend Engineer",
    "MERN Stack Developer",
    "AI & ML Enthusiast"
  ],
  headline: "Building scalable web applications, real-time systems, and AI-powered solutions.",
  shortIntro: "Computer Engineering student with strong DSA foundation (300+ LeetCode problems solved) and experience building full-stack applications with AI integrations and high-performance backend systems.",
  email: "mangalmani2131@gmail.com",
  github: "https://github.com/mangalmani-dev",
  linkedin: "https://www.linkedin.com/in/mangalmani-tiwari-75a96a2ba/",
  resumeUrl: "https://drive.google.com/file/d/1A226DT0VY6KjBtLQ2Fz7M0mwD6NpEsOs/view?usp=drive_link",
  location: "India",
  status: "Available for high-impact engineering roles"
};

export const aboutData = {
  heading: "Architecting End-to-End Digital Solutions",
  paragraphs: [
    "I am a Computer Engineering student specializing in full-stack web applications, scalable backend microservices, and AI feature integrations.",
    "With a solid Data Structures & Algorithms foundation (300+ problems solved on LeetCode), my engineering approach prioritizes writing clean, maintainable, type-safe code and optimizing query execution.",
    "From building DSA problem-solving platforms with Redis caching to real-time chat servers and AI-assisted e-commerce systems, I am dedicated to continuous learning and technical excellence."
  ],
  pillars: [
    {
      title: "Backend Systems",
      description: "Building scalable backends using Node.js, Express.js, and Redis caching for sub-100ms latency.",
      icon: "Server"
    },
    {
      title: "API Architecture",
      description: "Designing RESTful and real-time Socket.IO APIs using JWT authentication and Role-Based Access Control.",
      icon: "Code2"
    },
    {
      title: "Database Design",
      description: "Architecting relational & NoSQL databases using PostgreSQL, MongoDB, Redis, and Prisma ORM.",
      icon: "Database"
    },
    {
      title: "Security & Concepts",
      description: "Enforcing OOP principles, DBMS normalization, JWT session security, and RBAC authorization protocols.",
      icon: "ShieldCheck"
    },
    {
      title: "Algorithmic Problem Solving",
      description: "Solved 300+ DSA problems across LeetCode with optimal space/time computational complexity.",
      icon: "BrainCircuit"
    },
    {
      title: "AI Integration",
      description: "Integrating intelligent AI chatbots and Python machine learning models into web applications.",
      icon: "Sparkles"
    }
  ],
  stats: [
    { value: "300+", label: "LeetCode DSA Solved" },
    { value: "8.0", label: "Engineering CGPA" },
    { value: "4+", label: "Full-Stack Projects" },
    { value: "SIH", label: "Hackathon Participant" }
  ]
};

export const skillsData = [
  {
    category: "Languages & Concepts",
    description: "Core programming languages and computer science foundations.",
    skills: [
      { name: "JavaScript", level: 92, icon: "SiJavascript", color: "#F7DF1E" },
      { name: "Java", level: 85, icon: "FaJava", color: "#007396" },
      { name: "Python", level: 82, icon: "SiPython", color: "#3776AB" },
      { name: "SQL", level: 88, icon: "SiPostgresql", color: "#4169E1" },
      { name: "DSA & OOP", level: 92, icon: "TbBrain", color: "#A855F7" }
    ]
  },
  {
    category: "Frontend",
    description: "Building reactive, accessible, and ultra-responsive user interfaces.",
    skills: [
      { name: "React.js", level: 90, icon: "SiReact", color: "#61DAFB" },
      { name: "Next.js", level: 85, icon: "SiNextdotjs", color: "#FFFFFF" },
      { name: "CSS3", level: 90, icon: "SiCss3", color: "#1572B6" },
      { name: "Tailwind CSS", level: 92, icon: "SiTailwindcss", color: "#06B6D4" },
      { name: "HTML5", level: 95, icon: "SiHtml5", color: "#E34F26" }
    ]
  },
  {
    category: "Backend",
    description: "Designing resilient microservices and performant server architectures.",
    skills: [
      { name: "Node.js", level: 88, icon: "SiNodedotjs", color: "#339933" },
      { name: "Express.js", level: 88, icon: "SiExpress", color: "#FFFFFF" },
      { name: "REST APIs", level: 92, icon: "TbApi", color: "#38BDF8" },
      { name: "Socket.IO", level: 85, icon: "SiSocketdotio", color: "#010101" },
      { name: "JWT & RBAC", level: 90, icon: "SiJsonwebtokens", color: "#000000" }
    ]
  },
  {
    category: "Databases & Caching",
    description: "Structuring high-throughput data schemas and in-memory caches.",
    skills: [
      { name: "MongoDB", level: 86, icon: "SiMongodb", color: "#47A248" },
      { name: "PostgreSQL", level: 85, icon: "SiPostgresql", color: "#4169E1" },
      { name: "Redis", level: 82, icon: "SiRedis", color: "#DC382D" },
      { name: "Prisma ORM", level: 85, icon: "SiPrisma", color: "#2D3748" }
    ]
  },
  {
    category: "Tools & DevOps",
    description: "Streamlining CI/CD pipelines, containerized environments, and hosting.",
    skills: [
      { name: "Git", level: 90, icon: "SiGit", color: "#F05032" },
      { name: "GitHub", level: 92, icon: "SiGithub", color: "#FFFFFF" },
      { name: "Docker", level: 82, icon: "SiDocker", color: "#2496ED" },
      { name: "Postman", level: 88, icon: "SiPostman", color: "#FF6C37" },
      { name: "Vercel", level: 90, icon: "SiVercel", color: "#FFFFFF" },
      { name: "Render", level: 85, icon: "SiRender", color: "#46E3B7" }
    ]
  }
];

export const projectsData = [
  {
    id: "cropmitra",
    title: "Crop Mitra",
    subtitle: "Agricultural E-Commerce & AI Advisory Platform",
    featured: true,
    description: "A full-stack agricultural marketplace with JWT authentication, role-based access, cart management, payment integration, order tracking, and an integrated AI chatbot assistant.",
    longDescription: "Empowering agricultural commerce through technology. Features full-stack marketplace workflows, admin approval dashboard, AI-driven crop advisory chatbot assistant, and real-time order tracking.",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1200&auto=format&fit=crop",
    techStack: ["React", "Node.js", "Express", "MongoDB", "AI Chatbot", "JWT"],
    features: [
      "Full-stack marketplace with JWT authentication & role-based access",
      "Cart management, checkout system, payment integration & order tracking",
      "Integrated AI-based chatbot feature to assist users within platform",
      "Developed admin dashboard for crop approval & order management"
    ],
    githubUrl: "https://github.com/mangalmani-dev/Cropmitra-agrocommerce.git",
    liveUrl: "https://cropmitra-agrocommerce.vercel.app/"
  },
  {
    id: "codemani",
    title: "CodeMani",
    subtitle: "DSA Problem Solver & Online Execution Platform",
    featured: false,
    description: "A coding platform supporting problem creation, dynamic solution execution, playlist management, Redis caching, and containerized Docker execution.",
    longDescription: "Built for competitive programming enthusiasts. Allows users to upload problems, solve DSA challenges, manage custom playlists, track progress, and run code in isolated Docker environments with Redis caching.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Node.js", "PostgreSQL", "Redis", "Docker", "Express", "React"],
    features: [
      "Problem creation, solving, playlist management & progress tracking",
      "Enabled users to become problem uploaders & contribute challenges",
      "Redis in-memory caching for high-speed dynamic problem retrieval",
      "Containerized microservice execution using Docker"
    ],
    githubUrl: "https://github.com/mangalmani-dev/LEETCODE.git",
    liveUrl: null
  },
  {
    id: "chatapp",
    title: "ChatApp",
    subtitle: "Real-Time Instant Messaging System",
    featured: false,
    description: "A modern real-time chat application featuring instant messaging, secure authentication, responsive interface, and scalable backend architecture using WebSockets.",
    longDescription: "Built for instant communication with zero latency. Supports private one-on-one rooms, online user status tracking, media uploads, message persistence in MongoDB, and fluid UI animations.",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=1200&auto=format&fit=crop",
    techStack: ["React", "Node.js", "Express", "Socket.IO", "MongoDB", "JWT"],
    features: [
      "Real-time bidirectional WebSocket communication via Socket.IO",
      "Online/offline status indicators & instant typing feedback",
      "Encrypted message payloads & JWT session management",
      "Responsive glassmorphism chat workspace"
    ],
    githubUrl: "https://github.com/mangalmani-dev/CHAT-APP.git",
    liveUrl: "https://chat-app-bhiv.onrender.com/"
  },
  {
    id: "finance-backend",
    title: "Finance Dashboard Backend",
    subtitle: "High-Performance Financial Analytics & Microservice API",
    featured: false,
    description: "A robust backend architecture for financial dashboards providing real-time data aggregation, transaction analytics, secure authentication, and financial metrics processing.",
    longDescription: "Engineered high-concurrency microservice APIs for financial analytics. Features dynamic transaction reporting, aggregated expense metrics, Prisma ORM schema design with PostgreSQL, and JWT role-based access control.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Node.js", "Express", "PostgreSQL", "Prisma ORM", "JWT", "Docker"],
    features: [
      "Real-time transaction data aggregation & reporting",
      "High-performance relational SQL query optimization with Prisma",
      "JWT-based security authentication with RBAC protocols",
      "Containerized microservices API architecture"
    ],
    githubUrl: "https://github.com/mangalmani-dev/Finance-Dashboard-backend.git",
    liveUrl: "https://github.com/mangalmani-dev/Finance-Dashboard-backend.git"
  }
];

export const experienceData = [
  {
    role: "Web Development Intern",
    company: "Compozent",
    location: "Remote",
    period: "1 Month",
    type: "Internship",
    description: "Worked on backend API integration, feature development, debugging, and git collaborative workflows.",
    achievements: [
      "Engineered modular backend API endpoints and client integration features.",
      "Collaborated in a team environment adhering to Git branch management & PR workflows.",
      "Implemented client-side form validation and interactive UI elements."
    ]
  },
  {
    role: "Full Stack & Freelance Web Developer",
    company: "Independent Engineering",
    location: "Remote",
    period: "2023 - Present",
    type: "Engineering",
    description: "Architecting custom full-stack web applications, REST APIs, microservices, and AI-enabled platforms.",
    achievements: [
      "Developed Crop Mitra e-commerce system with AI chatbot, payment workflows, and admin portals.",
      "Engineered CodeMani DSA execution engine using Redis caching & Docker containerization.",
      "Optimized web app performance for fast Core Web Vitals and 60fps animations."
    ]
  }
];

export const educationData = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Shree L.R. Tiwari College of Engineering, Mumbai University",
    period: "2023 – 2027",
    grade: "CGPA: 8.0 / 10",
    description: "Specialization in Computer Engineering, Data Structures & Algorithms, Database Management Systems, Computer Networks, and Web Technologies."
  },
  {
    degree: "HSC (Science)",
    institution: "Maharashtra State Board",
    period: "2021 – 2023",
    grade: "78.00%",
    description: "Physics, Chemistry, Mathematics, and Computer Science."
  },
  {
    degree: "SSC",
    institution: "Maharashtra State Board",
    period: "2021",
    grade: "78.20%",
    description: "Secondary School Certificate."
  }
];

export const achievementsData = [
  {
    title: "300+ Solved DSA Problems",
    organization: "LeetCode",
    description: "Demonstrated strong algorithmic problem solving across Data Structures & Algorithms."
  },
  {
    title: "Smart India Hackathon (SIH)",
    organization: "Hackathon Participant",
    description: "Participated in national-level competitive hackathons building innovative digital solutions."
  },
  {
    title: "Web Development & DSA Certifications",
    organization: "Professional Credentials",
    description: "Completed industry certifications in Full-Stack Web Development and Data Structures."
  }
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" }
];
