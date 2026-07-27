import React from 'react';
import { 
  Mail, 
  ExternalLink, 
  Code, 
  ChevronRight, 
  Terminal,
  Cpu,
  FileText,
  Sparkles
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaPython, FaReact, FaGitAlt } from 'react-icons/fa';

// 📸 इमेज इम्पोर्ट्स (src/assets फोल्डरमधून)
import examImg from './assets/exam.jpeg';
import insuranceImg from './assets/insurance.png';
import mathfusionImg from './assets/mathfusion.png';
import mgmhostelImg from './assets/mgmhostel.png';

export default function App() {
  // प्रोजेक्ट्सची माहिती
  const projects = [
    {
      title: "ExamNotesAI - Study Assistant",
      description: "AI-powered web application that organizes exam notes and generates smart study materials for students using React and Node.js backend.",
      tags: ["React.js", "Node.js", "Vite", "Tailwind CSS", "REST API"],
      image: examImg,
      github: "https://github.com/DurgaMundkar-web/Education-Tutor",
      demo: "#"
    },
    {
      title: "Insurance Claim & Recommendation Module",
      description: "A full-stack insurance platform module built with React frontend and Python backend for intelligent claim routing and recommendations.",
      tags: ["React.js", "Python", "Full Stack", "REST API"],
      image: insuranceImg,
      github: "https://github.com/DurgaMundkar-web/smart-insurance-recommendation",
      demo: "#"
    },
    {
    title: "MathFusion - Engineering Mathematics Learning Platform",
    description: "A web-based learning platform for DBATU students with notes, PYQs, MCQs, video lectures, and secure authentication.",
    tags: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    image: mathfusionImg,
    github: "https://github.com/DurgaMundkar-web/MathFusion",
    demo: "#"
    },
    {
      title: "MGM Ladies Hostel Management System",
      description: "A full-stack hostel management system designed to streamline student registration, complaint management, and hostel administration.",
      tags: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
      image: mgmhostelImg,
      github: "https://github.com/DurgaMundkar-web/MGMHostel",
      demo: "#"
    }
  ];

  return (
    <div style={styles.pageWrapper}>
      {/* Background Glows */}
      <div style={styles.glowTopLeft}></div>
      <div style={styles.glowBottomRight}></div>

      {/* Main Container */}
      <div style={styles.container}>
        
        {/* Navbar */}
        <nav style={styles.nav}>
          <div style={styles.navBrand}>
            <Terminal size={24} color="#6366f1" />
            <span style={styles.brandText}>Durga.dev</span>
          </div>
          <div style={styles.navLinks}>
            <a href="#about" style={styles.navLink}>About</a>
            <a href="#skills" style={styles.navLink}>Skills</a>
            <a href="#projects" style={styles.navLink}>Projects</a>
            <a href="#contact" style={styles.contactBtnNav}>Hire Me</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section style={styles.hero}>
          <div style={styles.heroContent}>
            <div style={styles.badge}>
              <span style={styles.badgeDot}></span> Available for Full Stack / Frontend Roles
            </div>
            
            <h1 style={styles.heroTitle}>
              Hi, I'm <span style={styles.gradientText}>Durga Mundkar</span> 👋
            </h1>
            
            <h2 style={styles.heroSubHeading}>
              Full Stack Web Developer | React & Python Specialist
            </h2>

            <p style={styles.heroSubtitle}>
              I build scalable, high-performance web applications with modern frontend architectures and clean backend APIs. Passionate about solving complex coding problems and creating intuitive user experiences.
            </p>

            <div style={styles.heroActions}>
              <a href="#projects" style={styles.primaryBtn}>
                Explore Work <ChevronRight size={18} />
              </a>
              
              {/* Resume Download Button */}
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" style={styles.secondaryBtn}>
                <FileText size={18} /> Get Resume
              </a>

              <div style={styles.socialIcons}>
                <a href="https://github.com/DurgaMundkar-web" target="_blank" rel="noreferrer" style={styles.socialBtn} title="GitHub">
                  <FaGithub size={20} />
                </a>
                <a href="https://www.linkedin.com/in/durga-mundkar-64732133b" target="_blank" rel="noreferrer" style={styles.socialBtn} title="LinkedIn">
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section id="skills" style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <Cpu size={26} color="#818cf8" /> Technical Stack
          </h2>
          <div style={styles.skillsGrid}>
            
            {/* Skill Card 1 */}
            <div style={styles.skillCard}>
              <div style={styles.skillHeader}>
                <FaReact size={24} color="#61dafb" />
                <h3 style={styles.skillCardTitle}>Frontend Development</h3>
              </div>
              <div style={styles.pillsContainer}>
                <span style={styles.pill}>React.js</span>
                <span style={styles.pill}>JavaScript (ES6+)</span>
                <span style={styles.pill}>HTML5 & CSS3</span>
                <span style={styles.pill}>Tailwind CSS</span>
                <span style={styles.pill}>Vite</span>
              </div>
            </div>

            {/* Skill Card 2 */}
            <div style={styles.skillCard}>
              <div style={styles.skillHeader}>
                <FaPython size={24} color="#3776ab" />
                <h3 style={styles.skillCardTitle}>Backend & Core</h3>
              </div>
              <div style={styles.pillsContainer}>
                <span style={styles.pill}>Python</span>
                <span style={styles.pill}>Node.js</span>
                <span style={styles.pill}>RESTful APIs</span>
                <span style={styles.pill}>Data Structures & Algorithms</span>
              </div>
            </div>

            {/* Skill Card 3 */}
            <div style={styles.skillCard}>
              <div style={styles.skillHeader}>
                <FaGitAlt size={24} color="#f05032" />
                <h3 style={styles.skillCardTitle}>Tools & Workflows</h3>
              </div>
              <div style={styles.pillsContainer}>
                <span style={styles.pill}>Git & GitHub</span>
                <span style={styles.pill}>VS Code</span>
                <span style={styles.pill}>Netlify / Vercel Deployment</span>
                <span style={styles.pill}>Postman</span>
              </div>
            </div>

          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <Code size={26} color="#818cf8" /> Featured Projects
          </h2>
          
          <div style={styles.projectsGrid}>
            {projects.map((proj, idx) => (
              <div key={idx} style={styles.projectCard}>
                
                {/* 🖼️ प्रोजेक्ट इमेज कार्डच्या वर दिसेल */}
                {proj.image && (
                  <div style={styles.imageWrapper}>
                    <img src={proj.image} alt={proj.title} style={styles.projectImage} />
                  </div>
                )}

                <div style={{ flex: 1 }}>
                  <div style={styles.projectHeader}>
                    <h3 style={styles.projectTitle}>{proj.title}</h3>
                    <div style={styles.projectLinks}>
                      <a href={proj.github} target="_blank" rel="noreferrer" style={styles.iconLink} title="GitHub Source">
                        <FaGithub size={20} />
                      </a>
                      <a href={proj.demo} target="_blank" rel="noreferrer" style={styles.iconLink} title="Live Preview">
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                  <p style={styles.projectDesc}>{proj.description}</p>
                </div>

                <div style={styles.pillsContainer}>
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} style={styles.projectTag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={styles.section}>
          <div style={styles.contactBox}>
            <Sparkles size={32} color="#818cf8" style={{ marginBottom: '12px' }} />
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '12px' }}>
              Let's Work Together!
            </h2>
            <p style={{ color: '#94a3b8', maxWidth: '500px', margin: '0 auto 28px auto', fontSize: '1.05rem' }}>
              I am currently looking for full-time software developer opportunities. Feel free to connect or drop me an email!
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <a href="mailto:durgamundkar123@gmail.com" style={styles.primaryBtn}>
                <Mail size={18} /> Send Email
              </a>
              <a href="https://www.linkedin.com/in/durga-mundkar-64732133b" target="_blank" rel="noreferrer" style={styles.secondaryBtn}>
                <FaLinkedin size={18} /> Connect on LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={styles.footer}>
          <p>Designed & Developed with ❤️ by Durga Mundkar</p>
        </footer>

      </div>
    </div>
  );
}

// Complete Responsive Styles
const styles = {
  pageWrapper: {
    backgroundColor: '#0b0f19',
    width: '100%',
    minHeight: '100vh',
    position: 'relative',
    overflowX: 'hidden'
  },
  glowTopLeft: {
    position: 'absolute',
    top: '-150px',
    left: '-150px',
    width: '450px',
    height: '450px',
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    filter: 'blur(120px)',
    borderRadius: '50%',
    pointerEvents: 'none'
  },
  glowBottomRight: {
    position: 'absolute',
    bottom: '-150px',
    right: '-150px',
    width: '450px',
    height: '450px',
    backgroundColor: 'rgba(168, 85, 247, 0.12)',
    filter: 'blur(120px)',
    borderRadius: '50%',
    pointerEvents: 'none'
  },
  container: {
    maxWidth: '1140px',
    margin: '0 auto',
    padding: '0 24px'
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
  },
  navBrand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  brandText: {
    fontWeight: '800',
    fontSize: '1.25rem',
    letterSpacing: '-0.5px'
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '28px'
  },
  navLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500'
  },
  contactBtnNav: {
    backgroundColor: '#6366f1',
    color: '#ffffff',
    padding: '9px 18px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '600'
  },
  hero: {
    padding: '90px 0 70px 0'
  },
  heroContent: {
    maxWidth: '780px'
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    border: '1px solid rgba(99, 102, 241, 0.25)',
    color: '#a5b4fc',
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    marginBottom: '20px'
  },
  badgeDot: {
    width: '8px',
    height: '8px',
    backgroundColor: '#10b981',
    borderRadius: '50%'
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    lineHeight: '1.1',
    marginBottom: '10px'
  },
  gradientText: {
    background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  heroSubHeading: {
    fontSize: '1.4rem',
    color: '#cbd5e1',
    fontWeight: '600',
    marginBottom: '16px'
  },
  heroSubtitle: {
    fontSize: '1.1rem',
    color: '#94a3b8',
    lineHeight: '1.7',
    marginBottom: '32px'
  },
  heroActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap'
  },
  primaryBtn: {
    backgroundColor: '#6366f1',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: '10px',
    textDecoration: 'none',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 4px 14px rgba(99, 102, 241, 0.35)'
  },
  secondaryBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '#f8fafc',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    padding: '12px 22px',
    borderRadius: '10px',
    textDecoration: 'none',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px'
  },
  socialIcons: {
    display: 'flex',
    gap: '10px'
  },
  socialBtn: {
    width: '44px',
    height: '44px',
    borderRadius: '10px',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#cbd5e1',
    textDecoration: 'none'
  },
  section: {
    padding: '60px 0'
  },
  sectionTitle: {
    fontSize: '1.8rem',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '32px'
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px'
  },
  skillCard: {
    backgroundColor: 'rgba(17, 24, 39, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '16px',
    padding: '24px'
  },
  skillHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px'
  },
  skillCardTitle: {
    fontSize: '1.15rem',
    fontWeight: '600'
  },
  pillsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  pill: {
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    color: '#a5b4fc',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: '500'
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '24px'
  },
  projectCard: {
    backgroundColor: 'rgba(17, 24, 39, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '18px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justify: 'space-between',
    overflow: 'hidden'
  },
  imageWrapper: {
    width: '100%',
    height: '180px',
    borderRadius: '12px',
    overflow: 'hidden',
    marginBottom: '18px',
    border: '1px solid rgba(255, 255, 255, 0.08)'
  },
  projectImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  projectHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px'
  },
  projectTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    margin: 0
  },
  projectLinks: {
    display: 'flex',
    gap: '12px'
  },
  iconLink: {
    color: '#94a3b8',
    textDecoration: 'none'
  },
  projectDesc: {
    color: '#94a3b8',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    marginBottom: '20px'
  },
  projectTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '#cbd5e1',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '0.8rem'
  },
  contactBox: {
    backgroundColor: 'rgba(17, 24, 39, 0.9)',
    border: '1px solid rgba(99, 102, 241, 0.3)',
    borderRadius: '24px',
    padding: '48px 24px',
    textAlign: 'center'
  },
  footer: {
    padding: '36px 0',
    textAlign: 'center',
    color: '#64748b',
    fontSize: '0.9rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)'
  }
};