import examImg from '../assets/exam.jpeg';
import insuranceImg from '../assets/insurance.png';
import mathfusionImg from '../assets/mathfusion.png';
import mgmhostelImg from '../assets/mgmhostel.png';

export const personalDetails = {
  name: "Durga Mundkar",
  role: "Computer Science Engineering Student",
  typewriterRoles: [
    "Full Stack Developer",
    "React.js Developer",
    "Python & FastAPI Developer",
    "Problem Solver"
  ],
  location: "Nanded, Maharashtra",
  phone: "+91 8263923495",
  email: "durgamundkar123@gmail.com",
  github: "https://github.com/DurgaMundkar-web",
  linkedin: "https://www.linkedin.com/in/durga-mundkar-64732133b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  leetcode: "https://leetcode.com/u/DurgaMundkar/", 
  about: {
    bio: "I am a passionate Computer Science & Engineering student at MGM's College of Engineering, Nanded. I specialize in building scalable, production-ready Full-Stack web applications using React.js, Python, FastAPI, and MySQL. I enjoy solving complex algorithmic problems on LeetCode and CodeChef, and I am continuously exploring modern AI tool integration to optimize user workflows.",
    focus: "Currently focusing on mastering high-performance REST APIs, state management, and cloud deployments."
  },
  availability: ["Full-Time Roles", "Internships", "Remote", "Hybrid"]
};

export const statsData = [
  { label: "DSA Problems Solved", value: "500+" },
  { label: "Featured Projects", value: "4+" },
  { label: "Certifications", value: "3+" },
  { label: "Practical Experience", value: "2 Months" }
];

// Modern Tech Badges List
export const skillsBadges = [
  { name: "React.js", icon: "FaReact", color: "#61dafb" },
  { name: "Python", icon: "FaPython", color: "#3776ab" },
  { name: "Java", icon: "FaJava", color: "#ea2d2e" },
  { name: "C++", icon: "SiCplusplus", color: "#00599C" },
  { name: "MySQL", icon: "SiMysql", color: "#4479A1" },
  { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
  { name: "Git", icon: "FaGitAlt", color: "#F05032" },
  { name: "Docker", icon: "FaDocker", color: "#2496ED" },
  { name: "Linux", icon: "FaLinux", color: "#FCC624" },
  { name: "FastAPI", icon: "SiFastapi", color: "#009688" }
];

export const educationTimeline = [
  {
    year: "2023 – 2027",
    degree: "B.Tech in Computer Science Engineering",
    institution: "MGM's College of Engineering, Nanded",
    cgpa: "7.8 / 10",
    status: "Currently Pursuing"
  },
  {
    year: "2021 – 2023",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Mahatma Jyotiba Phule Maha Vidyalaya, Mukhed",
    cgpa: "62%",
    status: "Completed"
  },
  {
    year: "2020 – 2021",
    degree: "Secondary School Certificate (SSC)",
    institution: "Narashyam Vidyalaya,Ratoli",
    cgpa: "94%",
    status: "Completed"
  }
];

export const experienceData = [
  {
    role: "Full Stack Developer Trainee",
    company: "Infosys Springboard Project Assignment",
    duration: "2 Months",
    achievements: [
      "Engineered an intelligent claim routing backend using Python and FastAPI, reducing API response delays.",
      "Designed a sleek, interactive React.js dashboard for insurance policy recommendations.",
      "Integrated seamless RESTful endpoints with robust data validation and security checks."
    ]
  }
];

export const codingProfiles = [
  { name: "LeetCode", stat: "250+ Solved", detail: "Active Problem Solver", link: "https://leetcode.com/u/DurgaMundkar/" },
  { name: "CodeChef", stat: "3★ Rated", detail: "Competitive Programmer", link: "https://www.codechef.com/users/durgamundkar" },
  { name: "GitHub", stat: "15+ Repos", detail: "Open Source Contributor", link: "https://github.com/DurgaMundkar-web" },
  { name: "GeeksforGeeks", stat: "100+ Solved", detail: "Core Concepts Mastery", link: "https://www.geeksforgeeks.org/profile/s23mundkpequ" },
  { name: "HackerRank", stat: "5★ Java/Python", detail: "Badge Holder", link: "https://www.hackerrank.com/profile/durgamundkar123" },
  { name: "Unstop", stat: "Active", detail: "Hackathon Participant", link: "https://unstop.com/u/rlmuzqwi92507" }
];

export const certificatesData = [
  { 
    title: "Learn Python Programming",
    issuer: "CodeChef",
    date: "May 2026",
    link: "/certificates/Learn Python Programming.pdf"
  },
  { 
    title: "Beginner DSA in Python",
    issuer: "CodeChef",
    date: "June 2026",
    link: "/certificates/Beginner DSA in Python.pdf"
  },
  { 
    title: "Internship 6.0: Intelligent Insurance Comparison Platform with Personalized Recommendations and Claim Assistance",
    issuer: "Infosys Springboard",
    date: "Feb 2026 - Apr 2026",
    link: "/certificates/Infosys Internship.pdf"
  }
];

export const achievementsData = [
  { title: "CodeChef 3★ Rating", desc: "Consistently solved algorithmic challenges under time constraints." },
  { title: "500+ DSA Problems Solved", desc: "Mastered Data Structures & Algorithms across LeetCode & GFG." },
  { title: "Infosys Springboard Certification", desc: "Successfully completed Full Stack Development Training." },
  { title: "NPTEL Top Scorer Candidate", desc: "Demonstrated excellence in Core Java and Algorithmic concepts." }
];

export const projectsData = [
  {
    id: 1,
    title: "Insurance Claim & Recommendation System",
    role: "Full Stack Developer",
    problem: "Manual insurance claim processing causes delays and improper policy routing.",
    solution: "Automated claim evaluation using Python/FastAPI backend with a dynamic React interface.",
    features: ["Intelligent Claim Routing", "Real-time Policy Recommendation", "FastAPI REST Endpoints", "Responsive Dashboard"],
    tags: ["React.js", "Python", "FastAPI", "REST API"],
    image: insuranceImg,
    github: "https://github.com/DurgaMundkar-web/smart-insurance-recommendation",
    demo: "https://github.com/DurgaMundkar-web/smart-insurance-recommendation"
  },
  {
    id: 2,
    title: "MathFusion - DBATU Learning Platform",
    role: "Lead Web Developer",
    problem: "Engineering students lack a centralized platform for curated notes, PYQs, and test series.",
    solution: "Built a structured educational repository with secure authentication and multi-role access.",
    features: ["Secure Authentication", "Chapter-wise Notes & PYQs", "Interactive MCQs", "Admin Panel"],
    tags: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    image: mathfusionImg,
    github: "https://github.com/DurgaMundkar-web/MathFusion",
    demo: "https://github.com/DurgaMundkar-web/MathFusion"
  },
  {
    id: 3,
    title: "MGM Ladies Hostel Management System",
    role: "Full Stack Developer",
    problem: "Paper-based hostel registration and complaint management was slow and error-prone.",
    solution: "Created an automated digital administration system for student check-ins and complaint tracking.",
    features: ["Online Student Registration", "Automated Complaint System", "Room Allocation Engine", "Admin Dashboard"],
    tags: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    image: mgmhostelImg,
    github: "https://github.com/DurgaMundkar-web/MGMHostel",
    demo: "https://github.com/DurgaMundkar-web/MGMHostel"
  },
  {
    id: 4,
    title: "ExamNotesAI - Smart Study Assistant",
    role: "Frontend & Integration Developer",
    problem: "Students struggle to summarize lengthy notes and syllabus materials right before exams.",
    solution: "Developed an AI-driven tool that organizes notes and automatically generates revision flashcards.",
    features: ["AI Material Generation", "Dynamic Study Cards", "Vite+React Fast Reload", "Tailwind UI"],
    tags: ["React.js", "Node.js", "Vite", "Tailwind CSS"],
    image: examImg,
    github: "https://github.com/DurgaMundkar-web/Education-Tutor",
    demo: "https://github.com/DurgaMundkar-web/Education-Tutor"
  }
];