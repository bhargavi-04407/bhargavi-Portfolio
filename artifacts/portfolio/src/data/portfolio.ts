import { Trophy, Medal, Star, GraduationCap, Code } from "lucide-react";

export const personalInfo = {
  name: "BHARGAVI G",
  lastName: "MUNAVALLI",
  title: "AI/ML Engineering Student",
  subtitle: "Building intelligent healthcare and productivity applications.",
  availability: "Available for opportunities",
  // Update this to your real photo URL. For example: "images/my-photo.jpg"
  // Make sure to put the image file inside the public/images folder.
  photoUrl: "images/bhargavi_pic.jpeg",
  aboutTexts: [
    "I am an AI/ML Engineering student with hands-on experience building intelligent healthcare and productivity applications. I am skilled in Python, TensorFlow, Scikit-learn, and data preprocessing with experience deploying MVP solutions.",
    "I am a National-level hackathon winner passionate about solving real-world problems using machine learning."
  ],
  stats: [
    { icon: GraduationCap, label: "B.E. CSE", value: "2027", sub: "AI & ML" },
    { icon: Trophy, label: "Hackathons", value: "Multiple", sub: "National & College Level" },
    { icon: Code, label: "Projects Built", value: "3+", sub: "AI/ML Applications" },
  ]
};

export const contactInfo = {
  location: "Hubballi, Karnataka, India",
  phone: "+91-9380408023",
  email: "bhargumunvalli@gmail.com",
  linkedin: {
    label: "linkedin.com/in/Bhargavi Munavalli",
    url: "https://www.linkedin.com/in/bhargavi-munavalli"
  },
  github: {
    label: "github.com/bhargavi-04407",
    url: "https://github.com/bhargavi-04407"
  }
};

export const skillsData = [
  {
    title: "Programming",
    skills: ["Python", "C"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Machine Learning", "NLP", "Artificial Intelligence", 
      "Scikit-learn", "TensorFlow", "NumPy", "Pandas", 
      "Matplotlib / Seaborn", "Supervised Learning", 
      "Model Evaluation", "Data Preprocessing"
    ],
  },
  {
    title: "Databases & Web",
    skills: ["HTML", "CSS", "Firebase", "Firebase Firestore", "MySQL"],
  },
  {
    title: "Tools & Others",
    skills: ["Git", "GitHub", "VS Code", "Antigravity"],
  },
];

export const projectsData = [
  {
    title: "Smart Study Planner AI",
    description: "Developed AI-powered personalized study planner using scheduling algorithms. Implemented adaptive prioritization improving task efficiency by 25% during testing. Designed productivity tracking dashboard for performance analytics.",
    tags: ["Python", "AI", "Scheduling Algorithms"],
    codeUrl: "https://github.com/bhargavi-04407",
    demoUrl: "",
  },
  {
    title: "Healthcare AI – Medical Assistant",
    description: "Built multilingual voice-enabled AI assistant for simplifying medical concepts. Integrated real-time response generation with Firebase backend. Reduced explanation time by 40% during user testing.",
    tags: ["Python", "Firebase", "AI APIs"],
    codeUrl: "https://github.com/bhargavi-04407",
    demoUrl: "",
  },
  {
    title: "Care Plus – Hospital Management System",
    description: "Developed web-based hospital management system with patient registration, billing, and appointment modules. Digitized hospital workflows improving record management efficiency.",
    tags: ["HTML", "CSS", "JavaScript", "MySQL"],
    codeUrl: "",
    demoUrl: "",
  },
];

export const achievementsData = [
  {
    icon: Medal,
    title: "2nd Prize – 24-Hour Hackathon",
    description: "Ethnotech Academy (2026). Collaborated with cross-functional teams to design system architecture and implement core logic.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Trophy,
    title: "Runner-up – College Hackathon",
    description: "Tontadarya College of Engineering (2025). Demonstrated leadership, innovation, and strong execution skills.",
    color: "text-slate-400",
    bgColor: "bg-slate-400/10",
  },
  {
    icon: Star,
    title: "Participant – National-Level Hackathons",
    description: "AGM College, KLE-CET, Malnad College of Engineering, VTU Belagavi TECHSPRINT. Presented technical solutions to expert panels.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
];

export const certificationsData = [
  {
    title: "Cloud Computing",
    issuer: "Certification",
    date: "",
    description: "Demonstrated skills and knowledge in Cloud Computing technologies and solutions.",
    link: ""
  },
  {
    title: "Python Programming",
    issuer: "Certification",
    date: "",
    description: "Proficiency in Python Programming including algorithms and data structures.",
    link: ""
  },
  {
    title: "Python Full Stack Development",
    issuer: "Certification",
    date: "",
    description: "Comprehensive understanding of backend and frontend technologies using Python.",
    link: ""
  }
];
