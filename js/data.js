/**
 * ============================================================
 *  PORTFOLIO DATA — SARAVANAN R
 *  Edit this file to update your portfolio content.
 *  No need to touch HTML, CSS, or other JS files!
 * ============================================================
 */

const portfolioData = {

  // ─── PERSONAL INFO ────────────────────────────────────────
  personal: {
    name: "Saravanan R",
    role: "Software Developer",
    about: [
      "I'm a B.E. Electronics & Electrical Engineering student at Dr. N.G.P Institute of Technology, with a strong passion for software development and building real-world applications.",
      "My EEE background gives me a solid engineering foundation — I understand systems from hardware to software, which helps me write cleaner, more thoughtful code.",
      "I am self-driven and passionate about continuous learning. I show up, I build, and I deliver."
    ],
    email: "sara23vanan05@gmail.com",
    phone: "+91 8189889960", // replace with your actual number
    location: "Tamil Nadu, India",
    available: true,
    availableText: "Available for Internships & Full-Time Roles",
    links: {
      github: "https://github.com/SARAVANAN2308-R",
      linkedin: "https://www.linkedin.com/in/saravanan-r2305",
      leetcode: "https://leetcode.com/u/saravanan-23_05/",
      resume: "assets/resume/Saravanan_R_Resume.pdf"
    }
  },

  // ─── EDUCATION ────────────────────────────────────────────
  education: {
    degree: "Bachelor of Engineering — Electronics & Electrical Engineering",
    college: "Dr. N.G.P Institute of Technology",
    location: "Coimbatore, Tamil Nadu",
    duration: "2023 – 2027",
    cgpa: "8.40",
    semester: "5th Semester",
    relevantCourses: ["Java Programming", "Data Structures", "Database Management Systems", "Circuit Analysis", "Embedded Systems"],
    certifications: [
      { name: "NPTEL Certification", issuer: "NPTEL", icon: "🏛️" },
      { name: "LinkedIn Learning Certificates", issuer: "LinkedIn", icon: "💼" },
      { name: "Electric Vehicle Workshop", issuer: "Industry Workshop", icon: "⚡" },
      { name: "IoT Training", issuer: "Triox Technology", icon: "🔌" }
    ],
    highlight: "B.E. Electronics & Electrical Engineering"
  },

  // ─── SKILLS ───────────────────────────────────────────────
  // To add a new skill: copy any object and add it to the right category array
  skills: {
    categories: [
      {
        name: "Languages",
        icon: "💻",
        items: [
          { name: "Java" },
          { name: "JavaScript (Beginner)" },
          { name: "HTML5" },
          { name: "CSS3" },
          { name: "C" }
        ]
      },
      {
        name: "Frontend",
        icon: "🎨",
        items: [
          { name: "React.js" },
          { name: "HTML / CSS" },
          { name: "Responsive Design" }
        ]
      },
      {
        name: "Database & Tools",
        icon: "🗄️",
        items: [
          { name: "MySQL" },
          { name: "Git / GitHub" },
          { name: "VS Code" }
        ]
      },
      {
        name: "Hardware & AI Tools",
        icon: "🤖",
        items: [
          { name: "ESP32 / Arduino" },
          { name: "ChatGPT / Gemini" },
          { name: "GitHub Copilot" }
        ]
      }
    ]
  },

  // ─── PROJECTS ─────────────────────────────────────────────
  // To add a new project: copy any object below, fill it in, and add to this array
  projects: [
    {
      id: 1,
      title: "Helios V-Core Matrix",
      subtitle: "Smart Energy Dashboard for Trucks",
      description: "A real-time embedded energy monitoring system for trucks using dual energy sources — solar panels on the rooftop and inductive charging coils embedded in road infrastructure. Built an ESP32-powered dashboard showing live voltage, current, power ratings, and radar data.",
      problem: "Trucks rely solely on fuel, wasting energy from unused renewable sources during transit.",
      solution: "Combined solar + inductive energy harvesting with a live monitoring dashboard.",
      technologies: ["ESP32", "Arduino", "C (Embedded)", "HTML", "CSS", "WiFi Protocol"],
      category: "Hardware + Software",
      badge: "🏆 Showstopper",
      badgeColor: "#F59E0B",
      image: "assets/images/helios.jpg",
      github: "",
      demo: "",
      role: "Software Lead — Built the entire dashboard and ESP32 communication system",
      type: "Team Project",
      status: "Completed & Working",
      highlight: true // set to true for the featured project
    },
    {
      id: 2,
      title: "MyApp — Student Dashboard",
      subtitle: "All-in-One College Companion",
      description: "A unified web application built for college students to manage their academic life from a single dashboard. Features include exam timetable viewer, expense calculator, news feed, document storage, and personal notes — all in one place.",
      problem: "Students juggle multiple websites and apps for different needs — timetables, expenses, documents, news.",
      solution: "A single, beautifully designed dashboard that brings everything together.",
      technologies: ["HTML", "CSS", "JavaScript", "Supabase"],
      category: "Full Stack Web App",
      badge: "⚡ Live Project",
      badgeColor: "#22D3EE",
      image: "assets/images/myapp.png",
      github: "https://github.com/SARAVANAN2308-R",
      demo: "",
      role: "Solo Developer — Design, frontend, backend integration",
      type: "Individual Project",
      status: "Completed",
      highlight: false
    },
    {
      id: 3,
      title: "Solar + Piezoelectric Street Light",
      subtitle: "Hybrid Renewable Energy System",
      description: "A hybrid energy harvesting system for street lighting that combines solar panels with piezoelectric crystals embedded in road surfaces. Optimized with MPPT (Maximum Power Point Tracking) for maximum energy efficiency.",
      problem: "Street lights consume significant grid power, especially in areas with uneven sunlight availability.",
      solution: "Harvest both solar energy and mechanical vibration energy from vehicle movement to power lights autonomously.",
      technologies: ["MPPT", "Solar PV", "Piezoelectric Crystals", "Circuit Design"],
      category: "Hardware / EEE",
      badge: "🌱 Green Tech",
      badgeColor: "#10B981",
      image: "assets/images/solar.png",
      github: "",
      demo: "",
      role: "Circuit Design & Hardware Connections",
      type: "Team Project",
      status: "Completed — Output Achieved",
      highlight: false
    }
    // ── ADD NEW PROJECTS BELOW ──
    // {
    //   id: 4,
    //   title: "Your New Project",
    //   subtitle: "Short description",
    //   description: "Full description...",
    //   problem: "What problem does it solve?",
    //   solution: "How does it solve it?",
    //   technologies: ["Tech1", "Tech2"],
    //   category: "Category",
    //   badge: "🚀 New",
    //   badgeColor: "#8B5CF6",
    //   image: "assets/images/your-project.png",
    //   github: "https://github.com/...",
    //   demo: "https://...",
    //   role: "Your role",
    //   type: "Team / Individual",
    //   status: "Completed / In Progress",
    //   highlight: false
    // }
  ],

  // ─── EXPERIENCE ───────────────────────────────────────────
  experience: [
    {
      title: "IoT Training Intern",
      company: "Triox Technology",
      type: "Internship",
      duration: "2024",
      description: "Hands-on training with IoT products and embedded systems. Gained practical exposure to sensor integration and hardware programming.",
      icon: "🔌",
      tags: ["IoT", "Embedded Systems", "Hardware"]
    },
    {
      title: "Software Lead",
      company: "Helios Project Team",
      type: "Project Leadership",
      duration: "2024–2025",
      description: "Led all software development for the Helios energy dashboard — ESP32 communication, real-time data visualization, and WiFi integration.",
      icon: "⚡",
      tags: ["Leadership", "ESP32", "Dashboard", "C Programming"]
    },
    {
      title: "Student Coordinator",
      company: "Dr. N.G.P Institute of Technology — EEE Dept.",
      type: "Leadership",
      duration: "2024–2025",
      description: "Organized and coordinated department-level technical and non-technical events. Managed logistics and team coordination.",
      icon: "🎓",
      tags: ["Event Management", "Leadership", "Coordination"]
    },
    {
      title: "Road Safety Club Member",
      company: "Dr. N.G.P Institute of Technology",
      type: "Volunteer",
      duration: "2023–Present",
      description: "Active member promoting road safety awareness within the campus community.",
      icon: "🛡️",
      tags: ["Community", "Volunteer", "Awareness"]
    }
    // ── ADD NEW EXPERIENCE BELOW ──
  ],

  // ─── CERTIFICATIONS ──────────────────────────────────────
  // Add your certificate details, links, or images here!
  certificationsList: [
    {
      id: 1,
      title: "NPTEL Certification",
      issuer: "NPTEL",
      year: "2024",
      icon: "🏛️",
      category: "Online Course",
      description: "Completed NPTEL certification course, demonstrating dedication to structured engineering and technical domain learning.",
      link: "", // Add URL to certificate view/download or verification link
      image: "" // Add asset image path if available, e.g. "assets/images/nptel.jpg"
    },
    {
      id: 2,
      title: "LinkedIn Learning Certificates",
      issuer: "LinkedIn",
      year: "2024",
      icon: "💼",
      category: "Self-Paced Learning",
      description: "Earned certifications covering modern web development, software engineering practices, and core programming skills.",
      link: "",
      image: ""
    },
    {
      id: 3,
      title: "Electric Vehicle Workshop",
      issuer: "Industry Workshop",
      year: "2024",
      icon: "⚡",
      category: "Hands-on Workshop",
      description: "Participated in an inter-college Electric Vehicle workshop gaining practical insight into EV architecture and clean energy technology.",
      link: "",
      image: ""
    },
    {
      id: 4,
      title: "IoT Training Certification",
      issuer: "Triox Technology",
      year: "2024",
      icon: "🔌",
      category: "Industrial Training",
      description: "Completed hands-on IoT training focusing on microcontrollers, sensor integration, embedded systems, and real-time data connectivity.",
      link: "",
      image: ""
    }
    // ── ADD NEW CERTIFICATE BELOW ──
    // {
    //   id: 5,
    //   title: "Your Certificate Name",
    //   issuer: "Issuing Organization",
    //   year: "2024",
    //   icon: "📜",
    //   category: "Category Name",
    //   description: "Brief summary of what you learned or achieved...",
    //   link: "https://certificate-link.com",
    //   image: "assets/images/certificate.jpg"
    // }
  ],

  // ─── ACHIEVEMENTS ─────────────────────────────────────────
  achievements: [
    {
      title: "Best Student of the Year",
      description: "Awarded Best Student of the Year at school level — recognized for academic excellence and overall contribution.",
      icon: "⭐",
      color: "#8B5CF6",
      year: "School"
    },
    {
      title: "Hackathon Finalist",
      description: "Reached the finals as a team member in a competitive hackathon, demonstrating strong problem-solving and teamwork under pressure.",
      icon: "🚀",
      color: "#22D3EE",
      year: "2024"
    },
    {
      title: "Paper Presentation",
      description: "Presented a technical paper at Karpagam College, representing Dr. N.G.P Institute of Technology in inter-college academic competition.",
      icon: "📄",
      color: "#10B981",
      year: "2024"
    },
    {
      title: "NPTEL Certified",
      description: "Completed NPTEL certification, demonstrating commitment to structured, high-quality learning beyond the college curriculum.",
      icon: "🏛️",
      color: "#F97316",
      year: "2024"
    },
    {
      title: "EV Workshop Participant",
      description: "Attended an inter-college Electric Vehicle workshop, gaining industry-level knowledge in sustainable transportation technology.",
      icon: "⚡",
      color: "#6366F1",
      year: "2024"
    }
    // ── ADD NEW ACHIEVEMENTS BELOW ──
  ],

  // ─── TESTIMONIALS ─────────────────────────────────────────
  testimonials: [
    {
      name: "Add Your First Testimonial",
      role: "Professor / Mentor / Colleague",
      message: "Ask a professor, teammate, or mentor to give you a quote and add it here. Even one genuine testimonial adds massive credibility.",
      avatar: "👤",
      real: false
    }
    // ── ADD REAL TESTIMONIALS BELOW ──
    // {
    //   name: "Dr. Someone",
    //   role: "Professor, Dr. N.G.P IT",
    //   message: "Saravanan is one of the most self-driven students I have mentored...",
    //   avatar: "👨‍🏫",
    //   real: true
    // }
  ],

  // ─── JOURNEY TIMELINE ─────────────────────────────────────
  timeline: [
    {
      year: "2022",
      title: "Best Student — School",
      description: "Awarded Best Student of the Year at school. First spark of ambition ignited.",
      icon: "⭐",
      side: "left"
    },
    {
      year: "2023",
      title: "Joined Dr. N.G.P IT",
      description: "Started B.E. EEE. Discovered a passion for coding and software development.",
      icon: "🎓",
      side: "right"
    },
    {
      year: "2024",
      title: "Self-Taught Web Development",
      description: "Independently learned HTML, CSS, JavaScript, and React while studying EEE.",
      icon: "💻",
      side: "left"
    },
    {
      year: "2024",
      title: "Built MyApp & Helios",
      description: "Launched two real-world projects — a student dashboard and an embedded energy system with live dashboard.",
      icon: "🚀",
      side: "right"
    },
    {
      year: "2025",
      title: "Hackathon Finalist & Paper Presentation",
      description: "Reached hackathon finals and presented research at Karpagam College.",
      icon: "🏆",
      side: "left"
    },
    {
      year: "2025–Now",
      title: "Actively Growing",
      description: "Deepening full-stack skills, exploring backend development, and building toward Software Developer roles.",
      icon: "⚡",
      side: "right"
    }
    // ── ADD NEW MILESTONES BELOW ──
  ],

  // ─── CHATBOT RESPONSES ────────────────────────────────────
  // Edit these to customize what the chatbot says
  chatbot: {
    greeting: "Hi! I'm Sara, Saravanan's AI assistant 👋 Ask me anything about his skills, projects, or experience!",
    fallback: "Great question! I'd recommend connecting with Saravanan directly on LinkedIn or via the contact form below. He'd love to chat! 😊",
    quickReplies: [
      "Tell me about your projects",
      "What are your top skills?",
      "Are you available to hire?",
      "What makes you different?"
    ]
  }

};
