export const milestones = [
  {
    id: 1,
    title: "Learning Programming",
    subtitle: "The Beginning",
    description: "Started with C++ and Java, building a strong foundation in computer science fundamentals.",
    date: "2023",
    icon: "💻",
    color: "#3b82f6",
  },
  {
    id: 2,
    title: "Learning DSA",
    subtitle: "Problem Solving",
    description: "Mastered data structures and algorithms. Solved 100+ problems on competitive programming platforms.",
    date: "2023",
    icon: "🧠",
    color: "#8b5cf6",
  },
  {
    id: 3,
    title: "Building Projects",
    subtitle: "Full Stack Foundations",
    description: "Built full stack applications with Node.js, Express, and databases. Created real-world solutions.",
    date: "2024",
    icon: "⚡",
    color: "#06b6d4",
  },
  {
    id: 4,
    title: "Mastering React",
    subtitle: "Frontend Expertise",
    description: "Deep dived into React ecosystem, hooks, state management, and modern UI development patterns.",
    date: "2024",
    icon: "⚛️",
    color: "#f59e0b",
  },
  {
    id: 5,
    title: "Backend Development",
    subtitle: "Server Side Mastery",
    description: "Designed REST APIs, authentication systems, and scalable backend architectures with Express and PostgreSQL.",
    date: "2024",
    icon: "⚙️",
    color: "#10b981",
  },
  {
    id: 6,
    title: "Cloud & Deployment",
    subtitle: "DevOps Ready",
    description: "Deployed applications on AWS, Vercel, and Render. Learned Docker, CI/CD pipelines, and cloud services.",
    date: "2025",
    icon: "☁️",
    color: "#ec4899",
  },
  {
    id: 7,
    title: "Leadership",
    subtitle: "Community Impact",
    description: "Tech Lead at GFG x Microsoft Club. Led workshops, organized hackathons, mentored 300+ students.",
    date: "2025",
    icon: "👥",
    color: "#f97316",
  },
  {
    id: 8,
    title: "Career Ready",
    subtitle: "Full Stack Developer",
    description: "Equipped with modern web technologies, cloud expertise, and leadership experience. Ready to build at scale.",
    date: "2026",
    icon: "🚀",
    color: "#22c55e",
  },
];

export const achievements = [
  {
    value: 9.0,
    suffix: "",
    label: "GPA",
    description: "Computer Science",
    icon: "🎓",
  },
  {
    value: 100,
    suffix: "+",
    label: "DSA Problems",
    description: "Problem Solving",
    icon: "🧩",
  },
  {
    value: 300,
    suffix: "+",
    label: "Students Impacted",
    description: "Through Workshops",
    icon: "👥",
  },
  {
    value: 5,
    suffix: "+",
    label: "Projects Built",
    description: "Full Stack Applications",
    icon: "⚡",
  },
];

export const skillCategories = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive Design",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Role-Based Access Control",
    ],
  },
  {
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Supabase"],
  },
  {
    category: "Tools & Deployment",
    items: ["Git", "GitHub", "Postman", "Swagger", "Vercel", "Render", "Docker (Basics)"],
  },
  {
    category: "Programming",
    items: ["JavaScript", "TypeScript", "C++", "Python", "Java (Basics)"],
  },
  {
    category: "Fundamentals",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "System Design (Basics)",
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "Vision-Language Models",
      "PyTorch (Basics)",
      "TensorFlow / Keras (Basics)",
      "CNNs",
      "Embeddings & Vector Search",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "EDUTrack",
    subtitle: "Smart Attendance & Student Engagement Platform",
    description:
      "A role-based education management platform with QR-based attendance, geolocation verification, timetable management, academic insights, and gamification features.",
    tech: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    liveUrl: "https://edutrack-ten-inky.vercel.app/login",
    githubUrl: "https://github.com/AishwaryaS09/EDUTrack",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    id: 2,
    title: "LearnLab",
    subtitle: "Modern Learning Dashboard",
    description:
      "A modern education dashboard with structured course progress tracking, messages, performance analytics, and server-side rendered content with smooth interactions.",
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Supabase", "Framer Motion"],
    liveUrl: "https://learning-dashboard-10.vercel.app/",
    githubUrl: "https://github.com/AishwaryaS09/LearnLab",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: 3,
    title: "CodeAtlas",
    subtitle: "Service Registry & Dependency Management Platform",
    description:
      "A full-stack service registry platform for organizing software services, tracking dependencies, managing versions, and improving visibility across application ecosystems.",
    tech: ["React", "JavaScript", "Node.js", "Express.js", "MySQL", "JWT", "Swagger", "RBAC"],
    liveUrl: null,
    githubUrl: "https://github.com/AishwaryaS09/CodeAtlas",
    gradient: "from-rose-600 to-orange-500",
  },
  {
    id: 4,
    title: "ReserveEase",
    subtitle: "Restaurant Reservation Management System",
    description:
      "A full-stack restaurant booking platform with secure authentication, role-based access, table-capacity validation, booking conflict prevention, and responsive dashboards.",
    tech: ["React", "Vite", "JavaScript", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
    liveUrl: "https://restaurant-reservation-system-inky.vercel.app/",
    githubUrl: "https://github.com/AishwaryaS09/restaurant-reservation-system",
    gradient: "from-purple-600 to-pink-500",
  },
  {
    id: 5,
    title: "TileMerge 2048",
    subtitle: "Interactive 2048 Puzzle Game",
    description:
      "A responsive browser-based 2048 puzzle game with keyboard tile movement, merging logic, score tracking, game-state handling, and smooth visual feedback.",
    tech: ["HTML", "CSS", "JavaScript", "DOM Manipulation", "Game Logic"],
    liveUrl: "https://tile-merge-2048-game.onrender.com/",
    githubUrl: "https://github.com/AishwaryaS09/TileMerge-2048",
    gradient: "from-amber-500 to-red-500",
  },
  {
    id: 6,
    title: "Autonomous Cross-Modal Fashion Retrieval",
    subtitle: "AI-Powered Fashion Search System",
    description:
      "An AI-powered fashion search system that retrieves visually and semantically similar products using text, image, or sketch queries with vision-language embeddings and vector search.",
    tech: ["Python", "FastAPI", "FashionCLIP", "PyTorch", "FAISS", "OpenCV", "Hugging Face"],
    liveUrl: null,
    githubUrl: null,
    gradient: "from-violet-600 to-fuchsia-500",
    status: "Ongoing",
  },
];

export const leadershipItems = [
  {
    title: "Tech Lead",
    organization: "GFG x Microsoft Club",
    period: "2025 - Present",
    items: [
      "Led technical workshops on web development and DSA for 300+ students",
      "Conducted hackathons to foster coding culture on campus",
      "Mentored junior students in full stack development",
      "Organized technical events and coding competitions",
    ],
  },
];

export const educationItems = [
  {
    degree: "Bachelor of Technology in Computer Science",
    school: "SR University",
    period: "2023 - 2027",
    details: ["9.0 GPA", "Full Stack Development focus", "Data Structures & Algorithms"],
  },
];
