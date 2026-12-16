import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Blocks, Braces, Database, FileText, Github, Linkedin, Mail, MapPin, Workflow } from 'lucide-react';
import { SiReact, SiTypescript, SiNextdotjs, SiTailwindcss, SiGsap, SiNodedotjs, SiPython, SiEspressif, SiDocker, SiGit, SiShadcnui } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import portrait from '@/assets/nitesh-portrait.webp';

// Certificate Images
import kriyetaParticipate from "@/assets/certificates/kriyeta-4-0-participation.jpeg"
import virtualVistaParticipate from "@/assets/certificates/virtual-vista-2-0-participation.jpeg"
import hackwaveParticipate from "@/assets/certificates/hackwave-2-0-participation.jpeg"
import pravahIdeathon from "@/assets/certificates/pravah-2025-ideathon.jpeg"
import websiteDevPrize from "@/assets/certificates/website-development-competition-2nd-prize.jpeg"
import googleSolution from "@/assets/certificates/google-solution-challenge-achievement.jpeg"
import bestAiSolution from "@/assets/certificates/best-ai-ml-solution-testverse.jpg"
import introCybersecurity from "@/assets/certificates/introduction-to-cybersecurity.jpeg"
import learningDocker from "@/assets/certificates/learning-docker.jpeg"
import githubActions from "@/assets/certificates/practical-github-actions.jpeg"
import awsCourse from "@/assets/certificates/aws-free-course-completion.png"
import introIot from "@/assets/certificates/intro-to-iot-and-digital-transformation.jpg"
import sweAgile from "@/assets/certificates/software-engineering-and-agile.jpg"
import applyAi from "@/assets/certificates/apply-ai-analyze-customer-reviews.jpg"
import introModernAi from "@/assets/certificates/introduction-to-modern-ai.jpg"
import projectMgmt from "@/assets/certificates/practical-github-project-management.jpg"
import javaFoundation from "@/assets/certificates/associate-in-it-foundation-skills-java.jpg"
import dbms1 from "@/assets/certificates/dbms-part-1.jpg"
import progJava from "@/assets/certificates/programming-using-java.jpg"
import noSql from "@/assets/certificates/introduction-to-nosql-databases.jpg"
import sweAgile2 from "@/assets/certificates/software-engineering-and-agile-2.jpg"
import dsaJava from "@/assets/certificates/data-structures-and-algorithms-using-java.jpg"
import dbms2 from "@/assets/certificates/dbms-part-2.jpg"
import javaDsaScaler from "@/assets/certificates/java-dsa-course-master-fundamentals.jpg"

// ─── DATA ───────────────────────────────────────────────────────────

const skills = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "GSAP", icon: SiGsap, color: "#88CE02" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "ESP32 IoT", icon: SiEspressif, color: "#E7352C" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "shadcn/ui", icon: SiShadcnui, color: "#000000" },
]

const projects = [
  {
    title: "NotesMates.in",
    description: "RGPV's leading academic notes platform serving 100K+ page views and 2,000+ active students with Razorpay payments and AdSense monetization.",
    tech: ["Next.js", "Prisma", "Shadcn UI", "Razorpay"],
    links: { live: "https://notesmates.in" },
  },
  {
    title: "PresentSir.in @ Idea Lab",
    projectPath: "/code/presentsir/attendance_app",
    description: "Smart ESP32-based attendance system combining custom microcontroller firmware with a cloud dashboard for real-time biometric processing.",
    tech: ["ESP32", "IoT", "Next.js", "Firebase"],
    links: { live: "https://presentsir.in" },
  },
  {
    title: "Outlawed.in",
    projectPath: "/code/jattu8602/outlawed",
    description: "CLAT test prep platform with timed mock exams, instant score analytics, subscription tiers, and real-time performance tracking for 1,000+ aspirants.",
    tech: ["Next.js", "Analytics", "Payments", "Timed Tests"],
    links: { live: "https://outlawed.in" },
  },
  {
    title: "Farmcs.in @ Idea Lab",
    projectPath: "/code/jattu8602/farmcs_starter",
    description: "Agri-tech startup combining AI, IoT sensors, and drone data feeds for crop monitoring. Conducted technical workshops for 500+ student engineers.",
    tech: ["Next.js", "MongoDB", "ESP32", "Drones"],
    links: { live: "https://farmcs.in" },
  },
  {
    title: "GoGreen (Kriyeta - Top 5)",
    projectPath: "/code/jattu8602/gogreen",
    description: "AI-powered travel & city sustainability mobile app. Secured Top 5 out of 2,000+ teams at Kriyeta Hackathon with TomTom & Google Maps APIs.",
    tech: ["React Native", "Google Maps", "TomTom", "Clerk"],
  },
  {
    title: "Dakshedu.in",
    projectPath: "/code/jattu8602/daksh",
    description: "Instagram-style educational social platform with high-speed media rendering, user profiles, feeds, and a scalable API-first backend.",
    tech: ["Next.js", "API Routes", "Media Delivery", "Social Graph"],
    links: { live: "https://dakshedu.in" },
  },
  {
    title: "CalmChase @ Passiflora Resorts",
    projectPath: "/code/jattu8602/passifloraproperties",
    description: "Building 3+ production websites including real estate platform, WordPress news site, and EV mobility site as Frontend Developer Intern.",
    tech: ["WordPress", "Next.js", "Client Work", "Vercel"],
    links: { live: "https://passifloraproperties.com" },
  },
]

const journey = [
  { year: "2023", title: "The Beginning", company: "Self-Learning Journey", description: "Started coding, diving deep into multiple programming languages and building a strong foundation in software development.", skills: ["Python", "JavaScript", "C/C++", "HTML", "CSS"] },
  { year: "Late 2023", title: "Terminal Mastery", company: "Command Line Explorer", description: "Explored the power of command-line interfaces, mastering terminal workflows across operating systems and text editors.", skills: ["Vim", "Ubuntu", "macOS", "Bash"] },
  { year: "Early 2024", title: "Web Dev & Animations", company: "Creative Development", description: "Built websites with advanced animations and 3D effects. Explored backend development with Django.", skills: ["GSAP", "3D Web", "Django", "Framer Motion"] },
  { year: "Mid 2024", title: "Full Stack Developer", company: "Farmcs.in @ Idea Lab", description: "Joined an agri-tech startup combining AI, IoT, and software. Built full-stack solutions with drones & ESP32.", skills: ["Next.js", "Prisma", "MongoDB", "ESP32", "IoT"] },
  { year: "End 2024", title: "Full Stack Developer", company: "PresentSir.in @ Idea Lab", description: "Developed an ESP32-based smart attendance system, revolutionizing traditional register-based attendance.", skills: ["Next.js", "ESP32", "IoT", "Auth"] },
  { year: "End 2024", title: "Full Stack Developer", company: "NotesMates.in", description: "Co-built RGPV's go-to notes platform. Implemented subscriptions, AdSense monetization, and payments.", skills: ["Next.js", "Prisma", "Shadcn", "Razorpay"] },
  { year: "End 2024", title: "Freelance Developer", company: "Mobile App Project", description: "Delivered a cross-platform mobile app with real-time data sync and user authentication.", skills: ["React Native", "Firebase", "Mobile Dev"] },
  { year: "Early 2025", title: "Full Stack Developer", company: "Dakshedu.in", description: "Architected an Instagram-style social platform with rich media sharing and scalable API-first backend.", skills: ["Next.js", "API Routes", "Social Platform"] },
  { year: "Early 2025", title: "Hackathon - Top 8", company: "Prayatna 2.0 @ Acropolis", description: "Competed solo against 3,000+ teams, building a Flutter app integrated with Firebase for PresentSir.in.", skills: ["Flutter", "Firebase", "Solo Dev"] },
  { year: "Mid 2025", title: "Freelance Developer", company: "Outlawed.in", description: "Built a CLAT test prep platform with subscription plans, timed mock tests, and detailed analytics (1K+ users).", skills: ["Subscriptions", "Analytics", "Payments"] },
  { year: "Mid 2025", title: "Hackathon - Top 5", company: "Kriyeta @ Acropolis", description: "Created GoGreen — an AI-powered travel & city management app. Top 5 among 2,000+ teams.", skills: ["React Native", "Google Maps", "TomTom"] },
  { year: "Mid 2025", title: "Hackathon Participant", company: "HackWave 2.0 @ CDGI", description: "Developed an AI-powered browser extension leveraging local AI for enhanced productivity.", skills: ["Browser Extension", "Chrome API", "AI"] },
  { year: "Mid 2025", title: "Winner - 2nd Prize", company: "LNCT Website Competition", description: "Won ₹7,500 prize by building a website with Gemini AI integration. 2nd among 100+ teams.", skills: ["Next.js", "Gemini AI", "Optimization"] },
  { year: "End 2025", title: "Hackathon - Top 11", company: "SAMADHAN 2.0", description: "Enhanced Outlawed.in with 8-10 AI features, expanding the test-taking experience.", skills: ["AI Features", "Full Stack"] },
  { year: "2025", title: "Frontend Developer Intern", company: "CalmChase @ Passiflora", description: "Building 3+ production websites including real estate, news, and EV mobility platforms.", skills: ["WordPress", "Next.js", "Vercel"] },
]

const education = [
  { school: "LNCT Bhopal", degree: "B.Tech CSE — Artificial Intelligence & Data Science", period: "2023 – 2026", status: "Pursuing" },
  { school: "Deep Jyoti Public HS School", degree: "12th Standard", period: "Completed", status: "Completed" },
  { school: "Deep Jyoti Public HS School", degree: "10th Standard", period: "Completed", status: "Completed" },
]

const honors = [
  { title: "2nd Prize — Website Development Competition", rank: "2nd Place (₹7,500 Cash)", event: "LNCT Group Competition", description: "Secured 2nd among 100+ teams by building a web app with Gemini AI API integration.", tags: ["Next.js", "Gemini AI", "Cash Prize"] },
  { title: "Best AI/ML Solution Award", rank: "Award Winner", event: "Testverse Hack-to-Hire Ideathon", description: "Awarded Best AI/ML Solution for an automated intelligent assessment model.", tags: ["Winner", "AI/ML", "Automation"] },
  { title: "Top 5 Finalist (2,000+ Teams)", rank: "Top 5 Finalist", event: "Kriyeta 4.0 National Hackathon", description: "Built GoGreen — an AI travel & city management app using React Native & TomTom APIs.", tags: ["Top 5", "React Native", "Hackathon"] },
  { title: "Top 8 Finalist (3,000+ Teams)", rank: "Top 8 Finalist", event: "Prayatna 2.0 Hackathon", description: "Competed solo against 3,000+ teams to build a Flutter + Firebase attendance app.", tags: ["Top 8", "Solo Build", "Flutter"] },
]

interface Cert {
  id: string; title: string; description: string; image: string; tags: string[]; category: string
}

const certificates: Cert[] = [
  { id: "kriyeta-4-0", title: "Kriyeta 4.0 Participation", description: "48-hour hackathon participation at Acropolis Institute.", image: kriyetaParticipate, tags: ["Hackathon", "Participation"], category: "hackathons" },
  { id: "hackwave-2-0", title: "HackWave 2.0 Participation", description: "36-hour hackathon at CDGI Indore.", image: hackwaveParticipate, tags: ["Hackathon", "Coding"], category: "hackathons" },
  { id: "pravah-2025", title: "Pravah 2025 Ideathon", description: "Ideathon participation under Pravah 2025.", image: pravahIdeathon, tags: ["Ideathon", "Innovation"], category: "hackathons" },
  { id: "testverse-award", title: "Best AI/ML Solution - Testverse", description: "Awarded Best AI/ML Solution at Hack-to-Hire Ideathon.", image: bestAiSolution, tags: ["Winner", "AI/ML"], category: "hackathons" },
  { id: "website-dev-prize", title: "2nd Prize - Website Development", description: "Secured 2nd prize in LNCT Website Development Competition.", image: websiteDevPrize, tags: ["Winner", "Web Dev"], category: "hackathons" },
  { id: "virtual-vista", title: "Virtual Vista 2.0 Participation", description: "National Level Online Project Competition participation.", image: virtualVistaParticipate, tags: ["Competition", "Project"], category: "hackathons" },
  { id: "google-solution", title: "Google Solution Challenge", description: "Certificate of Achievement for an innovative idea.", image: googleSolution, tags: ["Google", "Innovation"], category: "hackathons" },
  { id: "scaler-java-dsa", title: "Java & DSA Certification", description: "Master the Fundamentals and Beyond in Java DSA by Scaler.", image: javaDsaScaler, tags: ["Java", "DSA"], category: "skills" },
  { id: "aws-course", title: "AWS Free Course Completion", description: "Certificate of excellence for completing AWS tutorials.", image: awsCourse, tags: ["Cloud", "AWS"], category: "skills" },
  { id: "java-foundation", title: "Associate in IT Foundation Skills (Java)", description: "Infosys Springboard completion for IT Foundation Skills.", image: javaFoundation, tags: ["Java", "Infosys"], category: "skills" },
  { id: "programming-java", title: "Programming using Java", description: "Infosys Springboard course completion.", image: progJava, tags: ["Java", "Programming"], category: "skills" },
  { id: "dsa-java", title: "Data Structures & Algorithms using Java", description: "Infosys Springboard course completion for DSA.", image: dsaJava, tags: ["DSA", "Java"], category: "skills" },
  { id: "dbms-1", title: "Database Management System Part 1", description: "Infosys Springboard course completion.", image: dbms1, tags: ["Database", "DBMS"], category: "skills" },
  { id: "dbms-2", title: "Database Management System Part 2", description: "Infosys Springboard course completion.", image: dbms2, tags: ["Database", "DBMS"], category: "skills" },
  { id: "nosql-db", title: "Introduction to NoSQL Databases", description: "Infosys Springboard course completion.", image: noSql, tags: ["Database", "NoSQL"], category: "skills" },
  { id: "swe-agile", title: "Software Engineering & Agile", description: "Infosys Springboard course on Agile development.", image: sweAgile, tags: ["Agile", "Software Eng"], category: "skills" },
  { id: "swe-agile-2", title: "Software Engineering & Agile (Advanced)", description: "Advanced Agile development concepts.", image: sweAgile2, tags: ["Agile", "Software Eng"], category: "skills" },
  { id: "modern-ai", title: "Introduction to Modern AI", description: "Cisco Networking Academy certificate.", image: introModernAi, tags: ["AI", "Cisco"], category: "skills" },
  { id: "apply-ai", title: "Apply AI: Analyze Customer Reviews", description: "Cisco Networking Academy certificate for Applied AI.", image: applyAi, tags: ["AI", "Analysis"], category: "skills" },
  { id: "iot-digital", title: "Intro to IoT & Digital Transformation", description: "Cisco Networking Academy certificate.", image: introIot, tags: ["IoT", "Digital"], category: "skills" },
  { id: "cybersecurity", title: "Introduction to Cybersecurity", description: "Cisco Networking Academy course completion.", image: introCybersecurity, tags: ["Security", "Cisco"], category: "skills" },
  { id: "docker-learning", title: "Learning Docker", description: "LinkedIn Learning course completion.", image: learningDocker, tags: ["DevOps", "Docker"], category: "skills" },
  { id: "github-actions", title: "Practical GitHub Actions", description: "LinkedIn Learning course completion.", image: githubActions, tags: ["CI/CD", "GitHub"], category: "skills" },
  { id: "project-mgmt", title: "Practical GitHub Project Management", description: "LinkedIn Learning certificate.", image: projectMgmt, tags: ["Project Mgmt", "GitHub"], category: "skills" },
]

const certCategories = [
  { key: "all", label: "All" },
  { key: "hackathons", label: "Hackathons" },
  { key: "skills", label: "Courses" },
]

const caseStudies = [
  {
    title: 'Outlawed', type: 'EdTech · Full stack', path: '/code/jattu8602/outlawed', tone: 'ink',
    summary: 'A CLAT prep platform with timed mock tests, sectional feedback, subscriptions, and an AI-assisted question workflow.',
    stack: ['Next.js', 'MongoDB', 'Razorpay'], steps: ['Mock tests', 'Scoring', 'Feedback'],
  },
  {
    title: 'Student Math Score Predictor', type: 'Machine learning', path: '/code/jattu8602/mlproject', tone: 'lilac',
    summary: 'A tabular ML project that compares seven models and serves predictions through Flask with the fitted preprocessing pipeline.',
    stack: ['Python', 'scikit-learn', 'Flask'], steps: ['Preprocess', 'Train', 'Predict'],
  },
  {
    title: 'PresentSir', type: 'Connected devices', path: '/code/presentsir/attendance_app', tone: 'mint',
    summary: 'An Idea Lab attendance project combining ESP32 input with a Flutter client and a Firebase-backed workflow.',
    stack: ['ESP32', 'Flutter', 'Firebase'], steps: ['Device', 'Firebase', 'App'],
  },
];

function SamayakGraphic() {
  return (
    <Link to="/code/jattu8602/timetable" className="hero-feature" aria-label="Explore Samayak architecture">
      <div className="feature-top">
        <span><Workflow size={16} aria-hidden /> Engineering assignment</span>
        <ArrowUpRight size={20} aria-hidden />
      </div>
      <h2>Samayak</h2>
      <p>From timetable PDFs to a publishable schedule.</p>
      <ol className="feature-flow">
        {[
          { label: 'PDF intake', detail: 'Upload timetable', Icon: FileText },
          { label: 'OCR & parsing', detail: 'Mistral', Icon: Braces },
          { label: 'Review & save', detail: 'Prisma · PostgreSQL', Icon: Database },
        ].map(({ label, detail, Icon }) => (
          <li key={label}>
            <Icon size={18} aria-hidden />
            <div><strong>{label}</strong><small>{detail}</small></div>
          </li>
        ))}
      </ol>
      <div className="feature-bottom"><span>Redis · BullMQ · Role-based access</span><ArrowRight size={17} aria-hidden /></div>
    </Link>
  );
}

export default function Index() {
  const [certFilter, setCertFilter] = useState('all');
  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const filtered = certificates.filter(cert => certFilter === 'all' || cert.category === certFilter);

  return (
    <main id="home">
      <section className="site-container home-hero" id="hero">
        <div className="hero-copy">
          <div className="site-eyebrow hero-availability"><span aria-hidden /> Open to roles</div>
          <h1>Nitesh<br />Chourasiya<span>.</span></h1>
          <p className="hero-specialty">Applied AI, software &amp; connected devices</p>
          <p className="hero-description">I build software people use, from a CLAT prep platform and document workflows to ESP32-powered college projects.</p>
          <div className="site-button-row">
            <Link to="/#projects" className="site-button site-button-primary">Explore my work <ArrowDown size={17} aria-hidden /></Link>
            <Link to="/resumes" className="site-button site-button-secondary">View resumes <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </div>
        <SamayakGraphic />
      </section>

      <div className="site-container">
        <div className="home-facts">
          <div><strong>100K+</strong><span>NotesMates page views</span></div>
          <div><strong>2,000+</strong><span>NotesMates students</span></div>
          <div><strong>Top 5</strong><span>Kriyeta national hackathon</span></div>
          <div><MapPin size={21} aria-hidden /><span>Bhopal, India</span></div>
        </div>

        <section className="home-section" id="projects">
          <div className="home-section-heading">
            <div><p className="site-eyebrow">Portfolio</p><h2>Selected work</h2></div>
            <Link to="/code" className="site-inline-link">Browse the project library <ArrowUpRight size={17} aria-hidden /></Link>
          </div>
          <div className="home-case-grid">
            {caseStudies.map(project => (
              <Link to={project.path} className="home-case" key={project.title}>
                <div className={`home-case-visual case-${project.tone}`}>
                  <Blocks size={26} aria-hidden />
                  <div className="home-case-flow">
                    {project.steps.map((step, index) => (
                      <span key={step}>{index > 0 && <ArrowRight size={13} aria-hidden />}{step}</span>
                    ))}
                  </div>
                </div>
                <div className="home-case-body">
                  <p className="site-eyebrow">{project.type}</p>
                  <h3>{project.title} <ArrowUpRight className="shrink-0" size={19} aria-hidden /></h3>
                  <p>{project.summary}</p>
                  <ul className="site-tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              </Link>
            ))}
          </div>
          <details className="home-more">
            <summary>More projects <span>{projects.length} projects</span></summary>
            <div className="home-more-grid">
              {projects.map(project => (
                <article key={project.title}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="site-tags">{project.tech.map(item => <li key={item}>{item}</li>)}</ul>
                  <div className="site-button-row">
                    {project.projectPath && <Link className="site-inline-link" to={project.projectPath}>Project details <ArrowUpRight size={14} aria-hidden /></Link>}
                    {project.links?.live && <a className="site-inline-link" href={project.links.live}>Website <ArrowUpRight size={14} aria-hidden /></a>}
                  </div>
                </article>
              ))}
            </div>
          </details>
        </section>

        <section className="home-section" id="about">
          <div className="home-section-heading"><div><p className="site-eyebrow">Background</p><h2>About me</h2></div></div>
          <div className="home-about-grid">
            <div className="home-about-card">
              <img src={portrait} width="92" height="92" loading="lazy" alt="Nitesh Chourasiya" />
              <div>
                <p>I’m a Computer Science Engineering student at LNCT Bhopal, specializing in AI and Data Science. I’ve built tools for students, shipped products for clients, and worked with two college Idea Lab teams on connected devices.</p>
                <p>My work spans Next.js products, Python and applied ML workflows, and the software that connects mobile apps to ESP32 devices.</p>
              </div>
            </div>
            <div className="home-education" id="education">
              <h3>Education</h3>
              {education.map(entry => <div key={entry.degree}><strong>{entry.school}</strong><span>{entry.degree}</span></div>)}
            </div>
          </div>
          <div className="home-stack" id="skills">
            <h3>Tools I use</h3>
            <ul className="site-tags">
              {skills.map(({ name, icon: Icon }) => <li key={name}><Icon aria-hidden /> {name}</li>)}
            </ul>
          </div>
        </section>

        <section className="home-section" id="journey">
          <div className="home-section-heading"><div><p className="site-eyebrow">Experience &amp; learning</p><h2>My journey</h2></div></div>
          <ol className="home-timeline">
            {[...journey].reverse().slice(0, 5).map(entry => (
              <li key={entry.title + entry.company}>
                <span>{entry.year}</span>
                <div><h3>{entry.title}</h3><strong>{entry.company}</strong><p>{entry.description}</p></div>
                <ul className="site-tags">{entry.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
              </li>
            ))}
          </ol>
          <details className="home-more">
            <summary>Earlier milestones</summary>
            <ol className="home-timeline">
              {[...journey].reverse().slice(5).map(entry => (
                <li key={entry.title + entry.company}>
                  <span>{entry.year}</span>
                  <div><h3>{entry.title}</h3><strong>{entry.company}</strong><p>{entry.description}</p></div>
                  <ul className="site-tags">{entry.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
                </li>
              ))}
            </ol>
          </details>
        </section>

        <section className="home-section" id="honors">
          <span id="hackathons" />
          <div className="home-section-heading"><div><p className="site-eyebrow">Competitions</p><h2>Honors &amp; hackathons</h2></div></div>
          <div className="home-honors">
            {honors.map(honor => (
              <article key={honor.title}><p className="site-eyebrow">{honor.event}</p><h3>{honor.title}</h3><p>{honor.description}</p></article>
            ))}
          </div>
        </section>

        <section className="home-section" id="certifications">
          <div className="home-section-heading">
            <div><p className="site-eyebrow">Training &amp; events</p><h2>Credentials</h2></div>
            <div className="site-button-row">
              {certCategories.map(cat => (
                <button type="button" key={cat.key} aria-pressed={certFilter === cat.key}
                  className="site-filter-chip" onClick={() => { setCertFilter(cat.key); setShowAllCerts(false); }}>{cat.label}</button>
              ))}
            </div>
          </div>
          <div className="home-credentials">
            {filtered.slice(0, showAllCerts ? filtered.length : 6).map(cert => (
              <button type="button" key={cert.id} className="home-credential" onClick={() => setSelectedCert(cert)}>
                <img src={cert.image} loading="lazy" alt="" />
                <span>{cert.title}<ArrowUpRight size={16} aria-hidden /></span>
              </button>
            ))}
          </div>
          {filtered.length > 6 && (
            <button type="button" className="site-button site-button-secondary mt-5" onClick={() => setShowAllCerts(!showAllCerts)}>
              {showAllCerts ? 'Show fewer credentials' : `Show all ${filtered.length} credentials`}
            </button>
          )}
        </section>

        <section className="home-section" id="labs">
          <div className="home-section-heading"><div><p className="site-eyebrow">Lab</p><h2>Design experiments</h2></div></div>
          <div className="home-honors">
            <article>
              <h3><Link to="/design" className="site-inline-link">The Journey Gazette <ArrowUpRight size={16} aria-hidden /></Link></h3>
              <p>A responsive newspaper with day and night print editions.</p>
            </article>
            <article>
              <h3><Link to="/dragon" className="site-inline-link">Dragon study <ArrowUpRight size={16} aria-hidden /></Link></h3>
              <p>A WebGL study in skeletal animation, lighting, and particles.</p>
            </article>
          </div>
        </section>

        <section className="home-contact" id="contact">
          <div><p className="site-eyebrow">Contact</p><h2>Let’s talk.</h2><p className="contact-description">Open to roles in Applied AI, software engineering, and connected products.</p></div>
          <div className="site-button-row">
            <a className="site-button site-button-primary" href="mailto:chaurasiyanitesh68@gmail.com"><Mail size={17} aria-hidden /> Email me</a>
            <a className="site-button site-button-secondary" href="https://www.linkedin.com/in/nitesh-chourasiya-a66715292/"><Linkedin size={16} aria-hidden /> LinkedIn</a>
            <a className="site-button site-button-secondary" href="https://github.com/jattu8602"><Github size={16} aria-hidden /> GitHub</a>
          </div>
        </section>
      </div>

      <Dialog open={Boolean(selectedCert)} onOpenChange={open => { if (!open) setSelectedCert(null); }}>
        {selectedCert && (
          <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto">
            <DialogTitle>{selectedCert.title}</DialogTitle>
            <DialogDescription>{selectedCert.description}</DialogDescription>
            <img className="max-h-[62vh] w-full object-contain" src={selectedCert.image} alt={selectedCert.title} />
          </DialogContent>
        )}
      </Dialog>
    </main>
  );
}
