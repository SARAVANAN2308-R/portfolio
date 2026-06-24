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
    role: "Full Stack Developer & Software Engineer",
    about: [
      "I'm a B.E. Electronics & Electrical Engineering student at Dr. N.G.P Institute of Technology — and the only student from my department selected for the Advanced IT Training Batch.",
      "While most developers only see screens, I see the full system — from circuit boards to user interfaces. My EEE background gives me a unique engineering mindset that I bring to every line of code I write.",
      "I am self-driven, passionate, and I don't need anyone to monitor my work. I show up, I build, and I deliver."
    ],
    email: "saravanan2305r@gmail.com", // update with real email
    location: "Tamil Nadu, India",
    available: true,
    availableText: "Available for Internships & Full-Time Roles",
    links: {
      github: "https://github.com/SARAVANAN2308-R",
      linkedin: "https://www.linkedin.com/in/saravanan-r2305",
      leetcode: "https://leetcode.com/u/saravanan-23_05/",
      resume: "assets/resume/Saravanan_R_Resume.pdf" // add your resume PDF here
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
    highlight: "Only EEE student selected for the Advanced IT Training Batch"
  },

  // ─── SKILLS ───────────────────────────────────────────────
  // To add a new skill: copy any object and add it to the right category array
  skills: {
    categories: [
      {
        name: "Languages",
        icon: "💻",
        items: [
          { name: "Java", level: 90, color: "#F59E0B" },
          { name: "JavaScript", level: 70, color: "#EAB308" },
          { name: "C (Embedded)", level: 65, color: "#6366F1" },
          { name: "HTML5", level: 75, color: "#F97316" },
          { name: "CSS3", level: 75, color: "#3B82F6" }
        ]
      },
      {
        name: "Frontend",
        icon: "🎨",
        items: [
          { name: "React.js", level: 50, color: "#22D3EE" },
          { name: "HTML / CSS", level: 75, color: "#8B5CF6" },
          { name: "JavaScript (DOM)", level: 70, color: "#EAB308" },
          { name: "Responsive Design", level: 70, color: "#10B981" }
        ]
      },
      {
        name: "Database & Tools",
        icon: "🗄️",
        items: [
          { name: "MySQL", level: 80, color: "#06B6D4" },
          { name: "Supabase", level: 65, color: "#10B981" },
          { name: "Git / GitHub", level: 60, color: "#F97316" },
          { name: "VS Code", level: 85, color: "#3B82F6" }
        ]
      },
      {
        name: "AI & Hardware",
        icon: "🤖",
        items: [
          { name: "ESP32 / Arduino", level: 75, color: "#8B5CF6" },
          { name: "ChatGPT / Gemini", level: 80, color: "#10B981" },
          { name: "GitHub Copilot", level: 70, color: "#6366F1" },
          { name: "MPPT Systems", level: 70, color: "#F59E0B" }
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
      image: "assets/images/helios.png",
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
      image: "",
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

  // ─── ACHIEVEMENTS ─────────────────────────────────────────
  achievements: [
    {
      title: "Only EEE Student in Advanced IT Batch",
      description: "Selected as the sole Electronics student for the college's advanced IT training program, competing among CS and IT peers.",
      icon: "🏅",
      color: "#F59E0B",
      year: "2024"
    },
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
      year: "2021",
      title: "Best Student — School",
      description: "Awarded Best Student of the Year. First spark of ambition ignited.",
      icon: "⭐",
      side: "left"
    },
    {
      year: "2023",
      title: "Joined Dr. N.G.P IT",
      description: "Started B.E. EEE. Discovered a passion for coding beyond circuits.",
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
      title: "Advanced IT Batch — Only EEE Student",
      description: "Selected for the college's Advanced IT training program — the only student from EEE department.",
      icon: "🏅",
      side: "right"
    },
    {
      year: "2024",
      title: "Built MyApp & Helios",
      description: "Launched two real-world projects — a student dashboard and an embedded energy system with live dashboard.",
      icon: "🚀",
      side: "left"
    },
    {
      year: "2024",
      title: "Hackathon Finalist & Paper Presentation",
      description: "Reached hackathon finals and presented research at Karpagam College.",
      icon: "🏆",
      side: "right"
    },
    {
      year: "2025–Now",
      title: "Actively Growing",
      description: "Deepening full-stack skills, exploring backend development, and building toward Software Engineering roles.",
      icon: "⚡",
      side: "left"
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
