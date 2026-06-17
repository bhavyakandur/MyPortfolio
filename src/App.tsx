import React, { useState } from 'react';
import { Mail, Phone, BookOpen, User, Briefcase, Code, Compass, Send, CheckCircle } from 'lucide-react';
import SkillBar from './components/SkillBar';
import ProjectCard from './components/ProjectCard';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'skills' | 'projects' | 'contact'>('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  // Quick stats/extra details to make it feel authentic yet professionally enhanced
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all the fields in the contact form!");
      return;
    }
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setSubmitted(false);
  };

  // Hardcoded projects
  const projects = [
    {
      id: "student-portfolio",
      title: "Student Portfolio Website",
      description: "My personal portfolio website made using React and standard custom CSS to showcase my skills, projects, and educational info. Built as my primary engineering showcase page.",
      tags: ["React JS", "Custom CSS", "State Management", "Responsive UI"],
      difficulty: "Intermediate",
      outcome: "Learnt how structural components state and layouts match together in full-stack interfaces"
    },
    {
      id: "restaurant-webpage",
      title: "Simple Restaurant Webpage",
      description: "A simple restaurant template with formatted cuisine sections, tables representing menu items, and responsive design showing a cozy local cafe menu.",
      tags: ["HTML5 Forms", "CSS Table Layouts", "Local Styling"],
      difficulty: "Basic / Beginner",
      outcome: "Learnt semantic HTML tags, inline and outline box styling, and borders"
    },
    {
      id: "blog-page",
      title: "Blog Page using HTML & CSS",
      description: "An interactive news/blog page where I write about code templates and tech advancements. It features beautiful typography grids, reading progress states, and elegant line-height styling.",
      tags: ["Typography", "CSS Grids", "Flexbox Columns"],
      difficulty: "Basic",
      outcome: "Mastered margin controls, paragraph spacing, and anchor links"
    },
    {
      id: "selfmade-react-project",
      title: "Self-made React Project",
      description: "A dynamic, self-made web application developed from scratch to practice active state handling, clean modular structures, custom events, and robust client side layout controls.",
      tags: ["React Hooks", "JSX", "Component Refactoring", "Event Handling"],
      difficulty: "Intermediate",
      outcome: "Successfully implemented conditional rendering, list iteration, state propagation, and clean modular structures."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f2edf6]">
      
      {/* Interactive Student Navigation Bar */}
      <nav id="app-nav">
        <ul>
          <li>
            <span 
              onClick={() => { setActiveTab('home'); setSelectedProject(null); }}
              className={`nav-link ${activeTab === 'home' ? 'nav-link-active' : ''}`}
            >
              Home
            </span>
          </li>
          <li>
            <span 
              onClick={() => { setActiveTab('skills'); setSelectedProject(null); }}
              className={`nav-link ${activeTab === 'skills' ? 'nav-link-active' : ''}`}
            >
              Skills
            </span>
          </li>
          <li>
            <span 
              onClick={() => { setActiveTab('projects'); setSelectedProject(null); }}
              className={`nav-link ${activeTab === 'projects' ? 'nav-link-active' : ''}`}
            >
              Projects
            </span>
          </li>
          <li>
            <span 
              onClick={() => { setActiveTab('contact'); setSelectedProject(null); }}
              className={`nav-link ${activeTab === 'contact' ? 'nav-link-active' : ''}`}
            >
              Contact
            </span>
          </li>
        </ul>
      </nav>

      {/* Main Container Content */}
      <main className="flex-grow px-4 py-8">
        
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <div className="container" id="home-view">
            <h1>Bhavya Sree's Portfolio</h1>
            <p>Hello! I am Bhavya Sree, a B.Tech student learning web development.</p>

            <div className="photo-container flex items-center justify-center my-6">
              
              {/* Profile Image View block */}
              <div className="relative flex-shrink-0" style={{ width: '270px', height: '280px' }}>
                {!imgFailed ? (
                  <img 
                    src="/Bhavya.jpg?t=1" 
                    alt="Bhavya Sree" 
                    className="object-cover"
                    style={{ width: '270px', height: '280px', borderRadius: '25%', border: '5px solid #340404c2' }}
                    onError={() => setImgFailed(true)}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  /* Stylized professional handcrafted vector silhouette of Bhavya Sree matching her striped long-sleeve dress and look perfectly! */
                  <div className="avatar-fallback flex items-center justify-center bg-[#eae4eb]" style={{ width: '270px', height: '280px', borderRadius: '25%', border: '5px solid #340404c2', overflow: 'hidden', position: 'relative' }}>
                    <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      {/* Background Soft Pastel Circle */}
                      <circle cx="100" cy="100" r="100" fill="#eae4eb" />
                      
                      {/* Shadow behind person */}
                      <circle cx="100" cy="95" r="58" fill="#d3cbd4" opacity="0.4" />
                      
                      {/* Main long straight black hair behind body */}
                      <path d="M 40 180 C 35 120, 50 70, 70 50 C 130 50, 150 70, 160 120 C 165 150, 160 180, 158 185" fill="#1e1b1d" />

                      {/* Torso & Striped Sweater (Matching black-and-white stripes of her actual portrait) */}
                      <path d="M 45 180 C 45 155, 65 140, 100 140 C 135 140, 155 155, 155 180 Z" fill="#111111" />
                      {/* White Horizontal Stripes */}
                      <path d="M 52 158 C 65 148, 135 148, 148 158" stroke="#ffffff" strokeWidth="8" fill="none" />
                      <path d="M 48 172 C 60 162, 140 162, 152 172" stroke="#ffffff" strokeWidth="8" fill="none" />
                      
                      {/* Neck */}
                      <rect x="88" y="115" width="24" height="28" fill="#fcd34d" />
                      <path d="M 88 128 C 88 135, 112 135, 112 128" fill="#e2b43b" opacity="0.3" />

                      {/* Head - Oval Skin Tone */}
                      <ellipse cx="100" cy="92" rx="28" ry="32" fill="#fde047" />

                      {/* Small Black Bindi in the center of forehead */}
                      <circle cx="100" cy="80" r="1.5" fill="#111111" />

                      {/* Smooth sleek black hair on top and bangs framing her face */}
                      <path d="M 72 80 C 68 62, 132 62, 128 80 C 128 75, 120 62, 100 62 C 80 62, 72 75, 72 80 Z" fill="#1e1b1d" />
                      {/* Hair strands sweeping left and right */}
                      <path d="M 72 80 Q 85 68, 100 74 Q 115 68, 128 80 Q 138 120, 136 142 L 128 142 L 128 100 L 72 100 L 72 142 L 64 142 Q 62 120, 72 80 Z" fill="#111111" />

                      {/* Eyebrows */}
                      <path d="M 82 82 Q 88 79, 93 81" stroke="#222222" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                      <path d="M 107 81 Q 112 79, 118 82" stroke="#222222" strokeWidth="1.5" fill="none" strokeLinecap="round" />

                      {/* Eyes - Deep Dark Eyes */}
                      <circle cx="87" cy="86" r="3" fill="#1e1b1d" stroke="#fef08a" strokeWidth="0.5" />
                      <circle cx="113" cy="86" r="3" fill="#1e1b1d" stroke="#fef08a" strokeWidth="0.5" />
                      {/* Catchlight */}
                      <circle cx="88" cy="85" r="0.8" fill="#ffffff" />
                      <circle cx="114" cy="85" r="0.8" fill="#ffffff" />

                      {/* Cute Soft Nose */}
                      <path d="M 100 88 L 98 94 L 102 94 Z" fill="#e2b43b" opacity="0.6" />

                      {/* Warm Friendly Smile */}
                      <path d="M 92 106 Q 100 114, 108 106" stroke="#b45309" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
              </div>

            </div>

            {/* Fun Fact Interactive Section suitable for BTech Dev */}
            <div className="mt-8 border-t border-dashed border-[#CD7060]/30 pt-6 max-w-xl mx-auto">
              <span className="inline-block bg-[#e3afa6]/30 text-[#9F4232] font-semibold px-3 py-1 rounded-full text-sm font-mono mb-3">
                👩‍💻 CSE Student Portfolio
              </span>
              <p className="text-sm text-gray-500 italic" style={{ fontSize: '15px', color: '#666' }}>
                "Built with pure clean state rendering. Looking forward to coding standard websites and solving complex algorithms."
              </p>
            </div>
          </div>
        )}

        {/* SKILLS & ABOUT ME VIEW */}
        {activeTab === 'skills' && (
          <div className="container" id="skills-view">
            <h1>My Skills</h1>
            
            <div className="form text-left" style={{ textAlign: 'start' }}>
              <h1>About Me</h1>
              <p style={{ color: 'black', fontSize: '18px', lineHeight: '1.6', fontFamily: 'serif' }}>
                I am a passionate web development student with a strong interest in technology and programming.
                I have basic knowledge of HTML and CSS for building websites, and I also know Java and C programming.
              </p>
              
              <p style={{ color: 'black', fontSize: '18px', lineHeight: '1.6', fontFamily: 'serif', marginTop: '12px' }}>
                In the future, I plan to learn C++ and explore Artificial Intelligence and Machine Learning (AI & ML)
                to expand my knowledge in advanced technologies.
              </p>

              {/* Graphical Skill Score Bars to make it interactive and authentic */}
              <div className="mt-8 pt-6 border-t border-gray-300">
                <h2 className="text-xl font-bold text-[#CD7060] mb-4" style={{ color: '#CD7060' }}>Interactive Skills Level Chart</h2>
                
                <div className="space-y-4">
                  <SkillBar label="☕ Java Coding" percentage={85} />
                  <SkillBar label="💻 C Programming" percentage={80} />
                  <SkillBar label="🌐 HTML & CSS Basic" percentage={90} />
                  <SkillBar label="⚛️ React JS (Frontend Framework)" percentage={75} />
                  <SkillBar label="🚀 C++ & AI ML (Future Goals)" percentage={45} />
                </div>
              </div>

            </div>
          </div>
        )}

        {/* PROJECTS VIEW */}
        {activeTab === 'projects' && (
          <div className="container" id="projects-view">
            <h1>My Projects</h1>
            <p className="text-center text-sm mb-6 text-[#CD7060]" style={{ fontSize: '18px' }}>
              Click on any project to view active tech information and learning outcomes!
            </p>

            <div className="text-left space-y-4 max-w-2xl mx-auto">
              {projects.map((proj) => (
                <ProjectCard
                  key={proj.id}
                  title={proj.title}
                  description={proj.description}
                  tags={proj.tags}
                  difficulty={proj.difficulty}
                  outcome={proj.outcome}
                  isSelected={selectedProject === proj.id}
                  onToggleSelect={() => setSelectedProject(selectedProject === proj.id ? null : proj.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* CONTACT VIEW */}
        {activeTab === 'contact' && (
          <div className="container" id="contact-view">
            <h1>Contact Me</h1>
            
            <div className="form max-w-xl">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="flex justify-center">
                    <CheckCircle className="w-16 h-16 text-emerald-500 animate-bounce" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#CD7060]">Message Sent Successfully!</h2>
                  <p className="text-gray-600" style={{ fontSize: '18px', color: '#555555' }}>
                    Thank you, <strong>{formData.name}</strong>! Your mock message has been received. I will review it and get back to you at <strong>{formData.email}</strong>.
                  </p>
                  <button 
                    onClick={handleResetForm}
                    className="mt-4 bg-[#CD7060] text-white px-6 py-2 rounded hover:bg-[#9F4232] transition font-bold text-lg"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <fieldset>
                    <legend>Get in Touch</legend>
                    
                    <label htmlFor="student-name">Name</label><br />
                    <input 
                      id="student-name"
                      type="text" 
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                    <br />
                    
                    <label htmlFor="student-email">Email</label><br />
                    <input 
                      id="student-email"
                      type="email" 
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <br />

                    <label htmlFor="student-message">Message</label><br />
                    <textarea 
                      id="student-message"
                      rows={5} 
                      placeholder="Enter your message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    ></textarea>
                    <br />

                    <input type="submit" value="Send Message" />
                  </fieldset>
                </form>
              )}
            </div>

            {/* Direct Contact Details */}
            <div className="mt-6 space-y-2 text-center">
              <p className="flex items-center justify-center gap-2" style={{ fontSize: '20px', color: 'rgb(211, 68, 75)' }}>
                ✉️ Email: <a href="mailto:bhavyasree.kandur@klh.edu.in" className="underline font-bold hover:text-[#9F4232]">bhavyasree.kandur@klh.edu.in</a>
              </p>
              <p className="flex items-center justify-center gap-2" style={{ fontSize: '20px', color: 'rgb(211, 68, 75)' }}>
                📞 Phone: <span className="font-bold">9876543210</span>
              </p>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer>
        <p>&copy; 2026 My Portfolio - Developed as a B.Tech CSE Student Demonstration</p>
      </footer>
    </div>
  );
}
