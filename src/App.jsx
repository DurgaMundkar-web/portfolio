import React, { useState, useEffect } from 'react';
import './styles/portfolio.css';
import profileImg from './assets/profile.jpeg'; 
import { 
  personalDetails, 
  statsData,
  skillsBadges,
  educationTimeline, 
  experienceData, 
  codingProfiles, 
  certificatesData, 
  achievementsData,
  projectsData 
} from './data/portfolioData';

import { 
  Terminal, Cpu, Code, GraduationCap, Award, Trophy, 
  Briefcase, Mail, MapPin, ExternalLink, FileText, Sparkles, Phone,
  CheckCircle, ArrowRight, Send
} from 'lucide-react';

import { 
  FaGithub, FaLinkedin, FaReact, FaPython, FaJava, 
  FaGitAlt, FaDocker, FaLinux 
} from 'react-icons/fa';
import { 
  SiLeetcode, SiCplusplus, SiMysql, SiMongodb, SiFastapi 
} from 'react-icons/si';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!personalDetails?.typewriterRoles?.length) return;
    
    const currentRole = personalDetails.typewriterRoles[textIndex];
    let timer;

    if (!isDeleting && charIndex < currentRole.length) {
      timer = setTimeout(() => setCharIndex(prev => prev + 1), 100);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => setCharIndex(prev => prev - 1), 50);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % personalDetails.typewriterRoles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personalDetails.email}?subject=Contact Form Inquiry from ${formData.name}&body=${encodeURIComponent(formData.message)} (From: ${formData.email})`;
    window.location.href = mailtoUrl;
  };

  const getBadgeIcon = (iconName) => {
    switch(iconName) {
      case "FaReact": return <FaReact size={22} color="#61dafb" />;
      case "FaPython": return <FaPython size={22} color="#3776ab" />;
      case "FaJava": return <FaJava size={22} color="#ea2d2e" />;
      case "SiCplusplus": return <SiCplusplus size={22} color="#00599C" />;
      case "SiMysql": return <SiMysql size={22} color="#4479A1" />;
      case "SiMongodb": return <SiMongodb size={22} color="#47A248" />;
      case "FaGitAlt": return <FaGitAlt size={22} color="#F05032" />;
      case "FaDocker": return <FaDocker size={22} color="#2496ED" />;
      case "FaLinux": return <FaLinux size={22} color="#FCC624" />;
      case "SiFastapi": return <SiFastapi size={22} color="#009688" />;
      default: return <Code size={22} />;
    }
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Mouse Glow Effect */}
      <div 
        style={{
          position: 'fixed',
          top: mousePos.y - 150,
          left: mousePos.x - 150,
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'transform 0.05s ease-out'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Fixed Navbar with Blur */}
        <nav className="nav" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          padding: '16px 10%',
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(11, 15, 25, 0.8)',
          zIndex: 100,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontWeight: '800', fontSize: '1.25rem', color: '#fff' }}>Durga.PortFolio</span>
          </div>
          <div className="nav-links">
            <a href="#home" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#education" className="nav-link">Education</a>
            <a href="#contact" className="btn-primary" style={{ padding: '8px 16px' }}>Hire Me</a>
          </div>
        </nav>

        <div style={{ paddingTop: '80px' }}></div>

        {/* Hero Section */}
        <section id="home" className="section" style={{ padding: '80px 0 40px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
            
            {/* Left Content */}
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.25)', color: '#a5b4fc', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', marginBottom: '20px' }}>
                <span style={{ width: '8px', height: '8px', backgroundColor: '#10b981', borderRadius: '50%' }}></span>
                Open for Internships & Full-Time Roles
              </div>

              <h1 style={{ fontSize: '3rem', fontWeight: '800', lineHeight: '1.2', color: '#ffffff' }}>
                Hello, I'm <br />
                <span style={{ background: 'linear-gradient(135deg, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {personalDetails?.name}
                </span> 👋
              </h1>

              {/* Typewriter Text */}
              <h2 style={{ fontSize: '1.4rem', color: '#818cf8', marginTop: '12px', fontWeight: '600', height: '35px' }}>
                I am a <span style={{ color: '#38bdf8', borderRight: '2px solid #38bdf8' }}>{personalDetails?.typewriterRoles?.[textIndex]?.substring(0, charIndex)}</span>
              </h2>

              <p style={{ color: '#94a3b8', fontSize: '1rem', marginTop: '12px', lineHeight: '1.6' }}>
                Computer Science & Engineering Student passionate about creating robust full-stack applications and solving algorithmic problems.
              </p>

              <div style={{ display: 'flex', gap: '16px', marginTop: '28px', flexWrap: 'wrap' }}>
                <a href="#projects" className="btn-primary">View Projects <ArrowRight size={16} /></a>
                <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
                  <FileText size={18} /> Get Resume
                </a>
              </div>
            </div>

            {/* Right Side - Hero Image */}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div style={{
                width: '240px',
                height: '240px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                padding: '4px',
                boxShadow: '0 0 60px rgba(168, 85, 247, 0.4)',
                position: 'relative',
                zIndex: 2
              }}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  backgroundColor: '#0f172a',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  overflow: 'hidden'
                }}>
                  <img 
                    src={profileImg} 
                    alt={personalDetails?.name || "Profile"} 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover' 
                    }} 
                  />
                </div>
              </div>

              {/* Orbiting Icons */}
              <div className="floating-badge" style={{ position: 'absolute', top: '0%', left: '10%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 3 }}>
                <FaReact size={20} color="#61dafb" /> <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>React</span>
              </div>
              <div className="floating-badge" style={{ position: 'absolute', bottom: '5%', left: '5%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 3 }}>
                <FaPython size={20} color="#3776ab" /> <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Python</span>
              </div>
              <div className="floating-badge" style={{ position: 'absolute', top: '10%', right: '5%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 3 }}>
                <FaGithub size={20} color="#ffffff" /> <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>GitHub</span>
              </div>
              <div className="floating-badge" style={{ position: 'absolute', bottom: '0%', right: '10%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 3 }}>
                <SiLeetcode size={20} color="#ffa116" /> <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>LeetCode</span>
              </div>
            </div>

          </div>
        </section>

        {/* Stats Section */}
        <section className="section" style={{ padding: '20px 0' }}>
          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {statsData?.map((st, i) => (
              <div key={i} className="hover-card" style={{ textAlign: 'center', padding: '20px' }}>
                <h3 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#818cf8' }}>{st.value}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '4px' }}>{st.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section">
          <h2 className="section-title"><Sparkles color="#818cf8" /> Who Am I?</h2>
          <div className="hover-card" style={{ lineHeight: '1.8', color: '#cbd5e1', fontSize: '1.05rem', padding: '32px' }}>
            <p>{personalDetails?.about?.bio}</p>
            <p style={{ marginTop: '16px', color: '#a5b4fc', fontWeight: '500' }}>{personalDetails?.about?.focus}</p>
          </div>
        </section>

        {/* Modern Skills Badges */}
        <section id="skills" className="section">
          <h2 className="section-title"><Cpu color="#818cf8" /> Technical Stack & Badges</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            {skillsBadges?.map((sk, i) => (
              <div key={i} className="hover-card" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 20px',
                borderRadius: '30px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backgroundColor: 'rgba(30, 41, 59, 0.5)'
              }}>
                {getBadgeIcon(sk.icon)}
                <span style={{ color: '#ffffff', fontWeight: '600', fontSize: '0.95rem' }}>{sk.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="section">
          <h2 className="section-title"><Code color="#818cf8" /> Featured Projects</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {projectsData?.map((proj) => (
              <div key={proj.id} className="hover-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '24px', alignItems: 'center' }}>
                
                <div style={{
                  border: '12px solid #1e293b',
                  borderRadius: '16px',
                  backgroundColor: '#0f172a',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
                  overflow: 'hidden'
                }}>
                  <img src={proj.image} alt={proj.title} style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }} />
                </div>

                <div>
                  <span className="tag" style={{ marginBottom: '8px', display: 'inline-block' }}>{proj.role}</span>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#fff', marginBottom: '8px' }}>{proj.title}</h3>
                  
                  <p style={{ fontSize: '0.88rem', color: '#f87171', marginBottom: '4px' }}><strong>Problem:</strong> {proj.problem}</p>
                  <p style={{ fontSize: '0.88rem', color: '#34d399', marginBottom: '12px' }}><strong>Solution:</strong> {proj.solution}</p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '16px' }}>
                    {proj.features?.map((feat, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: '#cbd5e1' }}>
                        <CheckCircle size={14} color="#818cf8" /> {feat}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                    {proj.tags?.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <a href={proj.github} target="_blank" rel="noreferrer" className="btn-secondary">
                      <FaGithub /> GitHub Code
                    </a>
                    <a href={proj.demo} target="_blank" rel="noreferrer" className="btn-primary">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <h2 className="section-title"><Briefcase color="#818cf8" /> Practical Experience</h2>
          {experienceData?.map((exp, idx) => (
            <div key={idx} className="hover-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '8px' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: '#ffffff' }}>{exp.role}</h3>
                  <p style={{ color: '#818cf8', fontWeight: '500' }}>{exp.company}</p>
                </div>
                <span className="tag">{exp.duration}</span>
              </div>
              <ul style={{ marginTop: '12px', paddingLeft: '20px', color: '#cbd5e1', lineHeight: '1.8' }}>
                {exp.achievements?.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </section>

        {/* Education Timeline */}
        <section id="education" className="section">
          <h2 className="section-title"><GraduationCap color="#818cf8" /> Education Timeline</h2>
          <div style={{ position: 'relative', paddingLeft: '20px', borderLeft: '2px solid rgba(99, 102, 241, 0.3)' }}>
            {educationTimeline?.map((edu, idx) => (
              <div key={idx} style={{ position: 'relative', marginBottom: '28px', paddingLeft: '16px' }}>
                <div style={{
                  position: 'absolute',
                  left: '-26px',
                  top: '4px',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: '#818cf8',
                  boxShadow: '0 0 10px #818cf8'
                }}></div>
                <div className="hover-card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.15rem', color: '#ffffff' }}>{edu.degree}</h3>
                    <span className="tag">{edu.year}</span>
                  </div>
                  <p style={{ color: '#94a3b8', marginTop: '4px' }}>{edu.institution}</p>
                  <p style={{ color: '#38bdf8', fontWeight: '600', marginTop: '6px' }}>Score / CGPA: {edu.cgpa}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Coding Profiles */}
        <section className="section">
          <h2 className="section-title"><Trophy color="#818cf8" /> Coding Profiles & Statistics</h2>
          <div className="grid-3">
            {codingProfiles?.map((prof, i) => (
              <a key={i} href={prof.link} target="_blank" rel="noreferrer" className="hover-card" style={{ textDecoration: 'none', padding: '20px' }}>
                <h4 style={{ color: '#ffffff', fontSize: '1.1rem' }}>{prof.name}</h4>
                <p style={{ color: '#818cf8', fontSize: '1.2rem', fontWeight: '700', marginTop: '4px' }}>{prof.stat}</p>
                <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '2px' }}>{prof.detail}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Certifications & Achievements Section */}
        <div className="grid-2" style={{ marginTop: '20px' }}>
          <div>
            <h2 className="section-title"><Award color="#818cf8" /> Certifications</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {certificatesData?.map((cert, i) => (
                <div key={i} className="hover-card" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ color: '#ffffff' }}>{cert.title}</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Issued by: {cert.issuer}</p>
                  </div>
                  {cert.link ? (
                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn-secondary" 
                      style={{ 
                        padding: '6px 12px', 
                        fontSize: '0.8rem', 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '6px' 
                      }}
                    >
                      Verify Certificate <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="tag" style={{ fontSize: '0.75rem' }}>Verified</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-title"><Trophy color="#818cf8" /> Achievements</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {achievementsData?.map((ach, i) => (
                <div key={i} className="hover-card" style={{ padding: '16px' }}>
                  <h4 style={{ color: '#38bdf8' }}>🏆 {ach.title}</h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '2px' }}>{ach.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <section id="contact" className="section" style={{ marginTop: '40px' }}>
          <div className="hover-card" style={{ padding: '40px 24px', borderColor: 'rgba(99, 102, 241, 0.3)' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', textAlign: 'center', marginBottom: '8px' }}>Let's Connect!</h2>
            <p style={{ color: '#94a3b8', textAlign: 'center', marginBottom: '24px' }}>
              Have a question or want to work together? Send me a message!
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
              {personalDetails?.availability?.map((item, idx) => (
                <span key={idx} className="tag" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#34d399', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                  ✓ Available for {item}
                </span>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '32px' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#cbd5e1' }}>
                  <MapPin size={22} color="#818cf8" />
                  <span>{personalDetails?.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#cbd5e1' }}>
                  <Phone size={22} color="#818cf8" />
                  <a href={`tel:${personalDetails?.phone}`} style={{ color: '#cbd5e1', textDecoration: 'none' }}>
                    {personalDetails?.phone}
                  </a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#cbd5e1' }}>
                  <Mail size={22} color="#818cf8" />
                  <a href={`mailto:${personalDetails?.email}`} style={{ color: '#cbd5e1', textDecoration: 'none' }}>
                    {personalDetails?.email}
                  </a>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                  <a href={personalDetails?.linkedin} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '10px' }}>
                    <FaLinkedin size={20} />
                  </a>
                  <a href={personalDetails?.github} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '10px' }}>
                    <FaGithub size={20} />
                  </a>
                </div>
              </div>

              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  style={{
                    padding: '14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    color: '#fff',
                    outline: 'none'
                  }}
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  style={{
                    padding: '14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    color: '#fff',
                    outline: 'none'
                  }}
                />
                <textarea 
                  placeholder="Your Message" 
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  style={{
                    padding: '14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    color: '#fff',
                    outline: 'none',
                    resize: 'none'
                  }}
                ></textarea>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={18} /> Send Message
                </button>
              </form>

            </div>

          </div>
        </section>

        {/* Footer */}
        <footer style={{ padding: '30px 0', textAlign: 'center', color: '#64748b', fontSize: '0.9rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <p>Made with ❤️ using React + Vite + Tailwind</p>
          <p style={{ fontSize: '0.8rem', marginTop: '4px' }}>© Durga Mundkar. All Rights Reserved.</p>
        </footer>

      </div>
    </div>
  );
}