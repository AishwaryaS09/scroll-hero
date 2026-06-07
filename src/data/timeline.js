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

export const skills = [
  {
    category: "Programming",
    items: [
      { name: "C++", level: 90 },
      { name: "Java", level: 85 },
      { name: "Python", level: 80 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "Tailwind", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "React", level: 85 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "REST APIs", level: 85 },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", level: 80 },
      { name: "MySQL", level: 78 },
      { name: "Oracle", level: 70 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS", level: 70 },
      { name: "Docker", level: 65 },
      { name: "CI/CD", level: 72 },
      { name: "Vercel", level: 85 },
      { name: "Render", level: 80 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "EDUTrack",
    subtitle: "Smart Attendance Management System",
    description:
      "A comprehensive attendance management system with authentication, role-based access, REST APIs, and analytics dashboard. Built for educational institutions to streamline attendance tracking.",
    tech: ["React", "Node", "Express", "PostgreSQL"],
    highlights: ["Authentication", "Role Based Access", "REST APIs", "Analytics Dashboard"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    id: 2,
    title: "Tile Merge 2048",
    subtitle: "Classic Puzzle Game",
    description:
      "A fully functional 2048 game built with vanilla JavaScript. Features dynamic grid logic, state management, smooth animations, and responsive design for all screen sizes.",
    tech: ["HTML", "CSS", "JavaScript", "Node"],
    highlights: ["Dynamic Grid Logic", "State Management", "Animations"],
    liveUrl: "https://tile-merge-2048-game.onrender.com/",
    githubUrl: "https://github.com/AishwaryaS09/MINI_PROJECT",
    gradient: "from-purple-600 to-pink-500",
  },
  {
    id: 3,
    title: "Echo Tunes",
    subtitle: "Music Streaming Platform",
    description:
      "A music streaming platform with playlist management, user authentication, and RESTful APIs. Users can discover, create, and share music playlists seamlessly.",
    tech: ["React", "Node", "Express", "MySQL"],
    highlights: ["Music Streaming", "Playlist Management", "Authentication", "REST APIs"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: 4,
    title: "CodeAtlas",
    subtitle: "Software Service Registry Platform",
    description:
      "A full-stack Software Service Registry platform that helps development teams manage software services, APIs, dependencies, ownership, documentation, and version history in a centralized system. Features JWT authentication and role-based access control.",
    tech: ["React", "Node.js", "Express.js", "MySQL", "Swagger", "JWT", "RBAC"],
    highlights: [
      "JWT Authentication",
      "Role Based Access",
      "Service Lifecycle",
      "API Tracking",
      "Dependency Mapping",
      "Version History",
    ],
    liveUrl: "https://learning-dashboard-10.vercel.app/",
    githubUrl: "https://github.com/AishwaryaS09/CodeAtlas",
    gradient: "from-rose-600 to-orange-500",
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
