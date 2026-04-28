import React from 'react';
import { 
  LuMail as Mail, 
  LuAward as Award, 
  LuBookOpen as BookOpen, 
  LuCode as Code2, 
  LuCpu as Cpu,
  LuMapPin as MapPin, 
  LuChevronRight as ChevronRight,
  LuChevronDown,
  LuSparkles as Sparkles,
  LuCheck as CheckCircle,
  LuMenu as Menu,
  LuX as X,
  LuGlobe as Globe
} from 'react-icons/lu';
import { 
  FaGithub as Github, 
  FaLinkedin as Linkedin 
} from 'react-icons/fa6';
import { motion } from 'framer-motion';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold mb-12 text-slate-900 flex items-center gap-3">
    <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
    {children}
  </h2>
);

const ProjectCard = ({ 
  title, 
  description, 
  details,
  tags, 
  link, 
  award 
}: { 
  title: string; 
  description: string; 
  details: string[];
  tags: string[]; 
  link?: string; 
  award?: string;
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group p-8 rounded-3xl border border-slate-100 bg-white hover:border-blue-200 transition-all duration-300 flex flex-col ${isExpanded ? 'ring-2 ring-blue-500 shadow-2xl z-10' : 'hover:shadow-xl hover:shadow-blue-500/5'}`}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer flex-1"
        >
          {title}
        </h3>
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setIsExpanded(!isExpanded)}
            className={`transition-transform duration-300 cursor-pointer ${isExpanded ? 'rotate-180' : ''}`}
          >
            <LuChevronDown className="text-slate-300" size={20} />
          </div>
        </div>
      </div>

      {award && (
        <div className="flex items-center gap-2 mb-4 text-sm font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full w-fit">
          <Award size={14} />
          {award}
        </div>
      )}

      <p 
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-slate-600 mb-6 leading-relaxed cursor-pointer"
      >
        {description}
      </p>

      <motion.div 
        layout
        initial={false}
        animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
        className="overflow-hidden"
      >
        <ul className="space-y-3 mb-6 border-l-2 border-blue-50 pl-4">
          {details.map((detail, idx) => (
            <li key={idx} className="text-sm text-slate-500 flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0"></span>
              {detail}
            </li>
          ))}
        </ul>
        
        {link && (
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center justify-center gap-2 w-full py-3 mb-6 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-all active:scale-[0.98]"
          >
            <Github size={16} /> View Repository
          </a>
        )}
      </motion.div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag) => (
          <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-lg bg-slate-50 text-slate-400 border border-slate-100">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const ExperienceItem = ({ 
  company, 
  role, 
  period, 
  description 
}: { 
  company: string; 
  role: string; 
  period: string; 
  description: string 
}) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="relative pl-8 pb-12 last:pb-0 border-l border-slate-200 ml-4"
  >
    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-600"></div>
    <div className="mb-1 text-sm font-semibold text-blue-600 uppercase tracking-wider">{period}</div>
    <h3 className="text-xl font-bold text-slate-900">{role}</h3>
    <div className="text-lg text-slate-700 mb-3 font-medium">{company}</div>
    <p className="text-slate-600 leading-relaxed max-w-2xl">{description}</p>
  </motion.div>
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-lg z-50 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
          <span className="text-xl font-black tracking-tighter text-slate-900">ABHINAV.</span>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex gap-8 text-sm font-bold text-slate-500">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
            <a href="#hackathons" className="hover:text-blue-600 transition-colors">Hackathons</a>
            <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="#contact" 
              className="hidden sm:block px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-all active:scale-95"
            >
              Let's Talk
            </a>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-slate-900"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <motion.div 
          initial={false}
          animate={{ height: isMenuOpen ? 'auto' : 0, opacity: isMenuOpen ? 1 : 0 }}
          className="lg:hidden overflow-hidden bg-white border-b border-slate-100"
        >
          <div className="flex flex-col p-6 gap-4 text-lg font-bold text-slate-900">
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#experience" onClick={() => setIsMenuOpen(false)}>Experience</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="#hackathons" onClick={() => setIsMenuOpen(false)}>Hackathons</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-blue-600">Contact</a>
          </div>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 lg:pt-48 pb-16 lg:pb-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs sm:text-sm font-bold border border-blue-100 mx-auto lg:mx-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Available for Internships & Projects
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Building the future <br className="hidden sm:block" />
              <span className="text-blue-600">with AI & Code.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              I'm <span className="font-bold text-slate-900">B Abhinav Varma</span>, an AIML undergraduate student based in Bengaluru. 
              I specialize in building intelligent systems and robust full-stack applications.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 active:scale-95 flex items-center justify-center gap-2"
              >
                Contact Me <ChevronRight size={18} />
              </a>
              <div className="flex gap-3">
                <a href="https://github.com/abhinavv0516" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-slate-50 text-slate-700 hover:bg-slate-100 transition-all active:scale-95 border border-slate-100 shadow-sm">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/abhinavv0516/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-slate-50 text-slate-700 hover:bg-slate-100 transition-all active:scale-95 border border-slate-100 shadow-sm">
                  <Linkedin size={24} />
                </a>
                <a href="https://abhinavv0516.github.io" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-slate-50 text-slate-700 hover:bg-slate-100 transition-all active:scale-95 border border-slate-100 shadow-sm">
                  <Globe size={24} />
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-8 text-sm font-bold text-slate-400 pt-4">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-500" /> Bengaluru
              </div>
              <div className="flex items-center gap-2">
                <Code2 size={16} className="text-blue-500" /> Aspiring AI Engineer
              </div>
            </div>
          </motion.div>

            <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative order-1 lg:order-2"
          >
            <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden relative z-10 shadow-2xl border-[8px] lg:border-[12px] border-white ring-1 ring-slate-200 bg-slate-100 flex items-center justify-center">
              {/* Desktop Image (Passport) - Shown on screens larger than 'lg' (laptop) */}
              <img 
                src="/pic.jpeg" 
                alt="B Abhinav Varma" 
                className="hidden lg:block w-full h-full object-cover rounded-[2.5rem]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/pic.jpeg";
                }}
                loading="eager"
              />
              
              {/* Mobile Image (Lanyard) - Shown on small screens up to 'lg' */}
              <img 
                src="/pic.jpeg" 
                alt="B Abhinav Varma" 
                className="block lg:hidden w-full h-full object-cover rounded-[2.5rem]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/pic.jpeg";
                }}
                loading="eager"
              />
            </div>
            <div className="absolute -top-4 -right-4 lg:-top-8 lg:-right-8 w-32 h-32 lg:w-40 lg:h-40 bg-blue-600/10 rounded-full blur-3xl -z-0"></div>
            <div className="absolute -bottom-4 -left-4 lg:-bottom-8 lg:-left-8 w-32 h-32 lg:w-40 lg:h-40 bg-indigo-600/10 rounded-full blur-3xl -z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* About / Summary Section */}
      <section id="about" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>At a Glance</SectionTitle>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-xl text-slate-700 leading-relaxed">
                Motivated AIML undergraduate skilled in Java, Web development, and Problem-solving. 
                I enjoy bridging the gap between complex algorithms and user-centric software solutions.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                I'm particularly passionate about participating in <span className="text-blue-600 font-semibold underline decoration-2 underline-offset-4">hackathons</span> where I can build and innovate rapidly. 
                My focus is on creating scalable solutions that leverage the power of Machine Learning to solve real-world problems.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div className="text-3xl font-black text-blue-600 mb-1">9.1</div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Current CGPA</div>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div className="text-3xl font-black text-blue-600 mb-1">5+</div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Major Projects</div>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div className="text-3xl font-black text-blue-600 mb-1">2</div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Internships</div>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div className="text-3xl font-black text-blue-600 mb-1">Top 1%</div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Hackathon Finalist</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>Work Experience</SectionTitle>
          <div className="max-w-4xl">
            <ExperienceItem 
              company="Power Your Talent"
              role="Full Stack Web Development Intern"
              period="Sep 2024 – Feb 2025"
              description="Building various web applications using the MERN stack (MongoDB, Express, React, Node.js). Focused on developing scalable backend architectures and responsive frontend components."
            />
            <ExperienceItem 
              company="Samsung Innovation Campus"
              role="Trainee Intern"
              period="Dec 2024 – Feb 2025"
              description="Samsung Innovation Campus trainee program focusing on Python, data analytics, SQL, and data visualization. Developed analytics reports, automated data workflows, and turned raw datasets into actionable business insights."
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <SectionTitle>Featured Projects</SectionTitle>
            <a href="https://github.com/abhinavv0516" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 font-bold hover:underline mb-8 md:mb-0">
              View all on GitHub <ChevronRight size={18} />
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard 
              title="OmniWard"
              description="Advanced surveillance and security system for modern monitoring."
              details={[
                "National Finalist in India Innovates 2026",
                "Integrated AI for real-time anomaly detection",
                "Developed a central dashboard for multi-device management"
              ]}
              tags={['IoT', 'AI', 'Security', 'React']}
              award="Finalist, India Innovates 2026"
              link="https://github.com/abhinavv0516/OmniWard_ai"
            />
            <ProjectCard 
              title="EEG-Controlled Switch (HCI)"
              description="Signal-based interface for hardware control using EEG data."
              details={[
                "Implemented signal preprocessing and feature extraction from EEG sensor data",
                "Achieved 88% accuracy in intention classification",
                "Built a real-time GUI in Tkinter for hardware simulation",
                "Focus on non-invasive Human-Computer Interaction (HCI)"
              ]}
              tags={['Python', 'ML', 'EEG', 'HCI']}
              link="https://github.com/abhinavv0516/HCI"
            />
            <ProjectCard 
              title="AURA: Leave Tracker"
              description="Inclusive leave management system built for accessibility."
              details={[
                "Full-stack MERN application with role-based authentication",
                "Optimized UI specifically for accessibility and ease of use",
                "Implemented RESTful APIs and secure database schema"
              ]}
              tags={['MERN', 'Tailwind', 'Accessibility']}
              link="https://github.com/abhinavv0516/AURA"
            />
            <ProjectCard 
              title="NLP Plagiarism Detector"
              description="Academic document similarity analysis tool."
              details={[
                "Uses Jaccard and Cosine similarity for textual analysis",
                "Preprocessing pipeline with NLTK (Tokenization, Stemming)",
                "Flask backend with automated cleanup for temporary files"
              ]}
              tags={['Python', 'NLP', 'Flask']}
              link="https://github.com/abhinavv0516"
            />
            <ProjectCard 
              title="MERN HRMS"
              description="Enterprise-grade Human Resource Management System."
              details={[
                "Attendance tracking and leave management modules",
                "Secure employee authentication and admin dashboards",
                "Scalable MongoDB models for organizational data"
              ]}
              tags={['React', 'Node.js', 'MongoDB']}
              link="https://github.com/abhinavv0516"
            />
            <ProjectCard 
              title="Auto-Cert Gen"
              description="Automated certificate generation and distribution."
              details={[
                "Batch processing of participation data",
                "Dynamic PDF generation using ReportLab",
                "Reduced manual effort by approximately 90%"
              ]}
              tags={['Python', 'Automation']}
              link="https://github.com/abhinavv0516"
            />
          </div>
        </div>
      </section>

      {/* Hackathons Section */}
      <section id="hackathons" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>Hackathons & Recognition</SectionTitle>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden group"
            >
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-500"></div>
              <Award className="mb-8 text-blue-200" size={48} />
              <h3 className="text-3xl font-black mb-4 leading-tight">India Innovates 2026</h3>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed opacity-90">
                Recognized as a <span className="font-bold text-white underline decoration-blue-300 underline-offset-4">National Finalist</span> for <span className="font-bold text-white">OmniWard</span>. 
                One of the top teams selected from across Bengaluru for breakthrough innovation in smart security systems.
              </p>
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/10 text-white text-sm font-bold backdrop-blur-md border border-white/20">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                National Level Finalist
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-slate-900 text-white shadow-xl shadow-slate-900/20"
            >
              <Code2 className="mb-6 text-slate-400" size={40} />
              <h3 className="text-2xl font-bold mb-3">Hackathon Enthusiast</h3>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                I am actively seeking opportunities to participate in high-stakes hackathons. I thrive in fast-paced 
                environments where I can build and deploy solutions within 24-48 hours.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=abhinavv0516@gmail.com" 
                  target="_blank" rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-white text-slate-900 text-sm font-bold hover:bg-slate-100 transition-all active:scale-95"
                >
                  Invite Me
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>Skills & Tech Stack</SectionTitle>
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-blue-600"></span>
                  Core Proficiency
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { name: 'Python', level: 'Advanced', icon: <Code2 size={16}/> },
                    { name: 'Java', level: 'Intermediate', icon: <Code2 size={16}/> },
                    { name: 'JavaScript', level: 'Advanced', icon: <Code2 size={16}/> },
                    { name: 'ML', level: 'Advanced', icon: <Cpu size={16}/> },
                    { name: 'NLP', level: 'Intermediate', icon: <BookOpen size={16}/> },
                    { name: 'MERN', level: 'Advanced', icon: <Code2 size={16}/> }
                  ].map((skill) => (
                    <motion.div 
                      whileHover={{ 
                        scale: 1.05, 
                        y: -5,
                        backgroundColor: "rgba(37, 99, 235, 0.02)",
                        borderColor: "rgba(37, 99, 235, 0.2)"
                      }}
                      key={skill.name} 
                      className="p-5 rounded-[1.5rem] bg-white border border-slate-100 shadow-sm transition-all cursor-default group"
                    >
                      <div className="text-blue-600 mb-3 opacity-50 group-hover:opacity-100 transition-opacity">{skill.icon}</div>
                      <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{skill.name}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-tighter">{skill.level}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-slate-300"></span>
                  Ecosystem & Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'React', 'Node.js', 'Express', 'MongoDB', 'SQL', 
                    'Scikit-learn', 'Pandas', 'NumPy', 'Flask', 
                    'Git', 'GitHub', 'Power BI', 'Tableau', 
                    'Tailwind CSS', 'REST APIs', 'Postman'
                  ].map((tool, i) => (
                    <motion.span 
                      key={tool}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ 
                        scale: 1.1, 
                        backgroundColor: '#1e293b', 
                        color: '#f8fafc',
                        zIndex: 10
                      }}
                      className="px-4 py-2 rounded-xl bg-white text-slate-600 text-xs font-bold border border-slate-100 transition-all cursor-default shadow-sm flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-slate-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden flex flex-col justify-center border border-slate-800 group"
            >
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1] 
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500 rounded-full blur-[100px]"
              ></motion.div>
              
              <div className="relative z-10">
                <Sparkles className="text-blue-400 mb-8 animate-pulse" size={48} />
                <h3 className="text-3xl font-black mb-6 leading-tight">Focusing on <br/><span className="text-blue-400">Generative AI</span></h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-10">
                  Deep-diving into <span className="text-white font-semibold">Transformer architectures</span> and <span className="text-white font-semibold">LLM fine-tuning</span> to build the next generation of intelligent systems.
                </p>
                <div className="grid gap-4">
                  {[
                    { title: 'Transformer Architectures', desc: 'Understanding self-attention' },
                    { title: 'Vector Databases', desc: 'Implementing RAG pipelines' },
                    { title: 'Prompt Engineering', desc: 'Optimizing model output' }
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                      <div className="mt-1 p-1 rounded-full bg-blue-500/20">
                        <CheckCircle className="text-blue-400" size={14} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{item.title}</div>
                        <div className="text-xs text-slate-500 font-medium">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>Education</SectionTitle>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <BookOpen className="text-blue-600 mb-6" size={32} />
              <div className="text-sm font-bold text-blue-600 mb-2">2023 – 2027 (Expected)</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">B.E. in AI & ML</h3>
              <p className="text-slate-600 mb-4">RNS Institute of Technology</p>
              <div className="text-2xl font-black text-slate-900">9.1 CGPA</div>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <BookOpen className="text-slate-400 mb-6" size={32} />
              <div className="text-sm font-bold text-slate-500 mb-2">2021 – 2023</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">12th Grade (CBSE)</h3>
              <p className="text-slate-600 mb-4">Sri Chaitanya PU College</p>
              <div className="text-2xl font-black text-slate-900">90%</div>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <BookOpen className="text-slate-400 mb-6" size={32} />
              <div className="text-sm font-bold text-slate-500 mb-2">2021</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">10th Grade (CBSE)</h3>
              <p className="text-slate-600 mb-4">Lake Montfort School</p>
              <div className="text-2xl font-black text-slate-900">96%</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
            Interested in collaborating or <br />
            just want to say hi?
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=abhinavv0516@gmail.com" 
              target="_blank" rel="noopener noreferrer"
              className="w-full md:w-auto px-10 py-5 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-3 active:scale-95 shadow-xl shadow-slate-900/20"
            >
              <Mail size={22} /> abhinavv0516@gmail.com
            </a>
            <div className="flex gap-4">
              <a 
                href="https://www.linkedin.com/in/abhinavv0516/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-slate-50 text-slate-700 hover:bg-slate-100 transition-all active:scale-95 border border-slate-100"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://github.com/abhinavv0516" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-slate-50 text-slate-700 hover:bg-slate-100 transition-all active:scale-95 border border-slate-100"
              >
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 font-medium italic">
            © 2026 B Abhinav Varma.
          </p>
          <div className="flex gap-8 text-sm font-black uppercase tracking-widest text-slate-400">
            <a href="https://github.com/abhinavv0516" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Github</a>
            <a href="https://www.linkedin.com/in/abhinavv0516/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Linkedin</a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=abhinavv0516@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
