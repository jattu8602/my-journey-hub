// Single source of truth for the home page. Edit content here, not in the components.
import notesmates from "@/assets/projects/notesmates.webp"
import presentsir from "@/assets/projects/presentsir.webp"
import energinai from "@/assets/projects/energinai.webp"
import assignmates from "@/assets/projects/assignmates.webp"
import anugatShot from "@/assets/projects/anugat-shot.webp"
import notesmatesShot from "@/assets/projects/notesmates-shot.webp"
import presentsirShot from "@/assets/projects/presentsir-shot.webp"
import ssbShot from "@/assets/projects/ssb-shot.webp"
import energinaiShot from "@/assets/projects/energinai-shot.webp"
import olHome from "@/assets/outlawed/home.webp"
import olTests from "@/assets/outlawed/tests.webp"
import olPlans from "@/assets/outlawed/plans.webp"
import olStudy from "@/assets/outlawed/study.webp"
import olStudy2 from "@/assets/outlawed/study2.webp"
import olStudyClip from "@/assets/outlawed/out-study.mp4"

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

export type Accent = "orange" | "cyan" | "hot" | "violet" | "amber"

export const profile = {
  first: "Nitesh",
  last: "Chourasiya",
  nameJp: "ニテーシュ・チョウラシヤ",
  status: "Open for roles",
  roles: ["AI & Full Stack Engineer", "IoT & Hardware Developer", "Hackathon finalist, four times over", "Building from Bhopal, India"],
  intro: "I build products people actually use: web platforms, mobile apps and the ESP32 hardware behind them.",
  location: "Bhopal, Madhya Pradesh, India",
  email: "chaurasiyanitesh68@gmail.com",
  links: {
    github: "https://github.com/jattu8602",
    linkedin: "https://www.linkedin.com/in/nitesh-chourasiya-a66715292/",
    x: "https://x.com/JatinTurbo",
    youtube: "https://www.youtube.com/@justincodes",
    leetcode: "https://leetcode.com/u/chaurasiyanitesh/",
  },
}

export const stats = [
  { value: 100, suffix: "K+", label: "Platform views" },
  { value: 5, prefix: "Top ", label: "of 2,000+ teams" },
  { value: 15, suffix: "+", label: "Live repos & apps" },
  { value: 2000, suffix: "+", label: "Active students" },
]

export const marquee = ["Next.js", "TypeScript", "React Native", "ESP32", "Flutter", "Gemini AI", "Prisma", "GSAP", "Firebase", "Three.js", "Docker", "Python"]

export interface Project {
  id: string
  name: string
  tag: string
  accent: Accent
  logo?: string
  /** Screenshot shown in the hover preview. Projects without one get a generated poster. */
  shot?: string
  /** Set when the work was a contribution to someone else's product rather than a solo build. */
  role?: string
  /** Katakana shown on the generated poster. */
  jp?: string
  description: string
  metric: string
  tech: string[]
  href?: string
  linkLabel?: string
}

export const projects: Project[] = [
  {
    id: "notesmates", name: "NotesMates", tag: "EdTech platform", accent: "orange", logo: notesmates, shot: notesmatesShot, jp: "ノーツメイツ",
    description: "RGPV's go-to notes platform: study material, PYQs and academic tools, with subscriptions and Razorpay payments built in.",
    metric: "100K+ page views · 2,000+ students",
    tech: ["Next.js", "Prisma", "shadcn/ui", "Razorpay"], href: "https://notesmates.in", linkLabel: "notesmates.in",
  },
  {
    id: "presentsir", name: "PresentSir", tag: "IoT · Hardware", accent: "cyan", logo: presentsir, shot: presentsirShot, jp: "プレゼントサー",
    description: "ESP32 smart attendance: custom microcontroller firmware talking to a cloud dashboard in real time. No more paper registers.",
    metric: "Top 8 of 3,000+ at Prayatna 2.0",
    tech: ["ESP32", "Next.js", "Firebase", "Flutter"], href: "https://presentsir.in", linkLabel: "presentsir.in",
  },
  {
    id: "gogreen", name: "GoGreen", tag: "Hackathon build", accent: "amber", jp: "ゴーグリーン",
    description: "AI-powered travel and city sustainability app, built in 48 hours on TomTom and Google Maps APIs.",
    metric: "Top 5 of 2,000+ at Kriyeta 4.0",
    tech: ["React Native", "Google Maps", "TomTom", "Clerk"],
  },
  {
    id: "energinai", name: "EnergInAI", tag: "Mobile · AI", accent: "orange", logo: energinai, shot: energinaiShot, jp: "エナジンAI",
    description: "React Native app for smart energy monitoring, wired into an AI-driven energy intelligence platform.",
    metric: "Live on the App Store",
    tech: ["React Native", "AI", "iOS"], href: "https://apps.apple.com/us/app/energinai/id6761161398", linkLabel: "App Store",
  },
  {
    id: "assignmates", name: "AssignMates", tag: "Mobile app", accent: "hot", logo: assignmates, jp: "アサインメイツ",
    description: "Flutter app that gets college students the assignment help they need, straight from their phone.",
    metric: "Live on Google Play",
    tech: ["Flutter", "Android"], href: "https://play.google.com/store/apps/details?id=in.notesmates.assignmates", linkLabel: "Play Store",
  },
  {
    id: "anugat", name: "Anugat AI", tag: "AI · Academic ops", accent: "violet", shot: anugatShot, jp: "アヌガット", role: "Intern · part-time",
    description: "Worked on the app and the website of an AI platform that runs academic operations for colleges: class planning, lecture delivery, student feedback and accreditation evidence.",
    metric: "Contributed to the app and website",
    tech: ["App", "Website", "AI product"], href: "https://www.anugatai.com", linkLabel: "anugatai.com",
  },
  {
    id: "ssb", name: "SSB CalmChase", tag: "AI · Defence prep", accent: "amber", shot: ssbShot, jp: "カームチェイス", role: "Intern · part-time",
    description: "Worked on the app and the website of an AI-evaluated SSB practice platform for NDA, CDS and AFCAT aspirants, with daily drills, streaks and a leaderboard.",
    metric: "Contributed to the app and website",
    tech: ["App", "Website", "AI evaluation"], href: "https://ssb.calmchase.com", linkLabel: "ssb.calmchase.com",
  },
  {
    id: "mediatimes", name: "The Media Times", tag: "News platform", accent: "cyan", jp: "メディアタイムズ", role: "Internship work",
    description: "A live newsroom in English, Hindi and Marathi, with a breaking-news ticker, market data and regional desks. Built during my CalmChase internship.",
    metric: "Three languages, published around the clock",
    tech: ["Next.js", "WordPress", "i18n"], href: "https://www.themediatimes.live", linkLabel: "themediatimes.live",
  },
]

/** The flagship case study. Everything here is taken from the live product at outlawed.live. */
export const flagship = {
  name: "Outlawed 2.0",
  jp: "代表作",
  href: "https://outlawed.live",
  playStore: "https://play.google.com/store/apps/details?id=com.outlawed.app",
  lead: "The product I'm proudest of, designed and built end to end. Outlawed started as a CLAT mock-test site. Version 2.0 is a platform for a whole life in law, with OUT Study, a set of 3D study rooms, living inside it.",
  facts: [
    { value: "6", label: "career stages, one journey" },
    { value: "5", label: "3D study rooms" },
    { value: "58", label: "daily current-affairs sets" },
    { value: "2", label: "languages in Lexia" },
  ],
  chapters: [
    {
      id: "platform", kicker: "The platform", title: "A whole life in law, one step at a time", media: olHome, url: "outlawed.live",
      body: "Six stages take someone from wondering whether law is for them, through entrance exams and law school, into practice and a career. Each stage opens its own set of tools, and the home screen asks one question first: where are you now?",
      points: ["Discover, Entrance, College, Practice, Employment, Professional", "A feature map coded by stage, from S1.F1 to S5.F3", "Keyboard-first search on Ctrl K across every tool"],
    },
    {
      id: "tests", kicker: "Practice engine", title: "Mock tests, earlier papers and one-liners", media: olTests, url: "outlawed.live/free-test",
      body: "Timed full mocks and sectional tests for CLAT, AILET, SLAT and MH CET Law, filtered by section. One-liners turn spare minutes into revision, and notes carry a green mark once an editor has read them.",
      points: ["Free and paid tests, test series and previous-year papers", "Five sections: English, GK, legal, logical and quant", "Starred questions, history, calendar, planner and progress"],
    },
    {
      id: "lexia", kicker: "Lexia and plans", title: "An assistant that answers in English or Hindi", media: olPlans, url: "outlawed.live/plans",
      body: "Lexia takes a doubt in the student's own words, or builds a practice test on request. The plan finder asks three short questions and shows the plan that fits and costs the least. Plans never renew on their own, and points, badges and ranks cannot be bought.",
      points: ["Ask a doubt or generate a practice test", "Three-question plan finder instead of a pricing wall", "Study groups with a weekly leaderboard"],
    },
    {
      id: "study", kicker: "OUT Study", title: "Pull up a chair in a 3D study room", media: olStudy, video: olStudyClip, url: "outlawed.live/study",
      body: "Quiet 3D rooms where you study next to other people: the Grand Library, Midnight Café, Garden Studio, Skyline Terrace and Poolside Study Club. Pick a seat, start a timer and get to work. No camera, no microphone, and chat stays off until you turn it on.",
      points: ["Private rooms for a group, or a small room of your own", "Ambient mixer: rain, fireplace, café and forest, each with its own volume", "Only friends can see that you are online"],
    },
    {
      id: "character", kicker: "Characters and the clock", title: "Someone who looks like you, on a shared hour", media: olStudy2, url: "outlawed.live/study",
      body: "A character creator covers hair, clothes, glasses, hijab and turban in any colour. Your character walks to a chair, opens a book and gets on with it. Every room keeps the same hour: fifty minutes of focus from the top of the hour, then ten off, so anyone can join a round halfway.",
      points: ["Custom 3D characters with inclusive options", "One wall-clock timer shared by every room", "Your own timer at your own pace when you prefer"],
    },
  ],
  engineering: [
    { title: "One clock for every room", text: "Rounds are tied to the wall-clock hour, so rooms stay in step with no host and no countdown to coordinate." },
    { title: "Honest numbers", text: "Study time is counted on the server. A timer left running overnight does not turn into eight hours." },
    { title: "3D that degrades gracefully", text: "On a phone that cannot handle 3D, the same room opens as a simple picture with the same seats and timer." },
    { title: "Private by default", text: "No camera, no microphone, chat off until enabled, and presence visible to friends only." },
    { title: "Consent before analytics", text: "Usage statistics load only after the visitor agrees. Until then, only the cookies needed to stay signed in are set." },
    { title: "Web and Android", text: "A Next.js web app with Google or email sign-in, and an Android app on Google Play." },
  ],
}

export interface JourneyEntry {
  when: string
  title: string
  org: string
  description: string
  kind: "build" | "win" | "learn"
  tags: string[]
}

export interface Arc {
  id: string
  year: string
  kanji: string
  name: string
  summary: string
  entries: JourneyEntry[]
}

// Told as a four-act story (ki-sho-ten-ketsu): origin, build-up, twist, and what comes next.
export const arcs: Arc[] = [
  {
    id: "origin", year: "2023", kanji: "起", name: "Origin arc",
    summary: "Picked up a keyboard and did not put it down.",
    entries: [
      { when: "2023", title: "Hello, world", org: "Self-taught", kind: "learn", description: "Started from zero with Python, JavaScript and C/C++, then got comfortable living in a terminal: Vim, Bash, Ubuntu and macOS.", tags: ["Python", "JavaScript", "C/C++", "Vim", "Bash"] },
    ],
  },
  {
    id: "builder", year: "2024", kanji: "承", name: "Builder arc",
    summary: "Stopped following tutorials and started shipping for real users.",
    entries: [
      { when: "Early 2024", title: "Web, motion and 3D", org: "Creative development", kind: "learn", description: "Built sites with heavy animation and 3D, and picked up backend work with Django.", tags: ["GSAP", "3D web", "Django", "Framer Motion"] },
      { when: "Mid 2024", title: "Full Stack Developer", org: "Farmcs @ Idea Lab", kind: "build", description: "Joined an agri-tech startup mixing AI, IoT and software. Shipped full-stack features around drones and ESP32 sensors.", tags: ["Next.js", "Prisma", "MongoDB", "ESP32"] },
      { when: "Late 2024", title: "Full Stack Developer", org: "PresentSir @ Idea Lab", kind: "build", description: "Designed an ESP32-based smart attendance system to replace register-based attendance.", tags: ["Next.js", "ESP32", "IoT", "Auth"] },
      { when: "Late 2024", title: "Co-builder", org: "NotesMates", kind: "build", description: "Co-built RGPV's go-to notes platform and implemented subscriptions, AdSense monetisation and payments.", tags: ["Next.js", "Prisma", "Razorpay"] },
      { when: "Late 2024", title: "Freelance Developer", org: "Cross-platform mobile app", kind: "build", description: "Delivered a mobile app with real-time data sync and user authentication.", tags: ["React Native", "Firebase"] },
    ],
  },
  {
    id: "tournament", year: "2025", kanji: "転", name: "Tournament arc",
    summary: "Hackathon after hackathon, with products shipping in between.",
    entries: [
      { when: "Early 2025", title: "Full Stack Developer", org: "Daksh Edu", kind: "build", description: "Architected an Instagram-style social platform with rich media sharing and a scalable API-first backend.", tags: ["Next.js", "API Routes"] },
      { when: "Early 2025", title: "Top 8 of 3,000+ teams", org: "Prayatna 2.0 @ Acropolis", kind: "win", description: "Competed solo and built a Flutter app on Firebase for PresentSir.", tags: ["Flutter", "Firebase", "Solo"] },
      { when: "Mid 2025", title: "Freelance Developer", org: "Outlawed", kind: "build", description: "Built a CLAT prep platform with subscription plans, timed mock tests and detailed analytics for 1,000+ users.", tags: ["Subscriptions", "Analytics", "Payments"] },
      { when: "Mid 2025", title: "Top 5 of 2,000+ teams", org: "Kriyeta 4.0 @ Acropolis", kind: "win", description: "Created GoGreen, an AI-powered travel and city management app.", tags: ["React Native", "Google Maps", "TomTom"] },
      { when: "Mid 2025", title: "Hackathon build", org: "HackWave 2.0 @ CDGI", kind: "learn", description: "Built a browser extension that runs AI locally for everyday productivity.", tags: ["Chrome API", "Local AI"] },
      { when: "Mid 2025", title: "2nd prize of 100+ teams", org: "LNCT Website Competition", kind: "win", description: "Won a cash prize with a site built around the Gemini AI API.", tags: ["Next.js", "Gemini AI"] },
      { when: "2025", title: "Frontend Developer Intern", org: "CalmChase", kind: "build", description: "Shipping production websites across real estate, news and EV mobility.", tags: ["Next.js", "WordPress", "Vercel"] },
      { when: "Late 2025", title: "Top 11", org: "SAMADHAN 2.0", kind: "win", description: "Extended Outlawed with 8 to 10 new AI features during the event.", tags: ["AI features", "Full stack"] },
    ],
  },
]

export const honors: { rank: string; accent: Accent; title: string; detail: string; field: string }[] = [
  { rank: "Top 5", accent: "orange", title: "Kriyeta 4.0 National Hackathon", detail: "Built GoGreen, an AI travel and city management app, in 48 hours.", field: "2,000+ teams" },
  { rank: "Top 8", accent: "cyan", title: "Prayatna 2.0 Hackathon", detail: "Went in solo with a Flutter + Firebase attendance app for PresentSir.", field: "3,000+ teams" },
  { rank: "2nd prize", accent: "amber", title: "LNCT Website Development Competition", detail: "Cash prize for a web app built around the Gemini AI API.", field: "100+ teams" },
  { rank: "Best AI/ML", accent: "hot", title: "Testverse Hack-to-Hire Ideathon", detail: "Best AI/ML Solution for an automated intelligent assessment model.", field: "Award" },
  { rank: "Top 11", accent: "violet", title: "SAMADHAN 2.0", detail: "Shipped 8 to 10 new AI features into Outlawed during the event.", field: "Finalist" },
]

export const education = [
  { school: "LNCT Bhopal", degree: "B.Tech CSE, Artificial Intelligence & Data Science", period: "2023 – 2026" },
  { school: "Deep Jyoti Public HS School", degree: "10th and 12th Standard", period: "Completed" },
]

export const posts = [
  { slug: "transformers-in-ai", title: "Transformers in AI", readTime: "25 min", tags: ["AI", "Transformers"] },
  { slug: "backend-distributed", title: "Backend & Distributed Systems", readTime: "40 min", tags: ["Backend", "Scale"] },
  { slug: "systems-low-level", title: "Systems & Low-Level Thinking", readTime: "40 min", tags: ["Systems", "Performance"] },
  { slug: "algorithms-beyond-dsa", title: "Algorithms Beyond DSA Sheets", readTime: "35 min", tags: ["Algorithms"] },
  { slug: "ai-adjacent-concepts", title: "AI-Adjacent Concepts", readTime: "35 min", tags: ["RAG", "Vector DB"] },
  { slug: "advanced-javascript", title: "Advanced JavaScript Runtime", readTime: "35 min", tags: ["V8", "Node.js"] },
]

export interface Cert {
  id: string
  title: string
  description: string
  image: string
  category: "awards" | "courses"
}

export const certificates: Cert[] = [
  { id: "testverse-award", title: "Best AI/ML Solution, Testverse", description: "Awarded Best AI/ML Solution at the Hack-to-Hire Ideathon.", image: bestAiSolution, category: "awards" },
  { id: "website-dev-prize", title: "2nd Prize, Website Development", description: "Second prize in the LNCT Website Development Competition.", image: websiteDevPrize, category: "awards" },
  { id: "kriyeta-4-0", title: "Kriyeta 4.0", description: "48-hour national hackathon at Acropolis Institute.", image: kriyetaParticipate, category: "awards" },
  { id: "google-solution", title: "Google Solution Challenge", description: "Certificate of Achievement for an innovative idea.", image: googleSolution, category: "awards" },
  { id: "hackwave-2-0", title: "HackWave 2.0", description: "36-hour hackathon at CDGI Indore.", image: hackwaveParticipate, category: "awards" },
  { id: "pravah-2025", title: "Pravah 2025 Ideathon", description: "Ideathon under Pravah 2025.", image: pravahIdeathon, category: "awards" },
  { id: "virtual-vista", title: "Virtual Vista 2.0", description: "National-level online project competition.", image: virtualVistaParticipate, category: "awards" },
  { id: "scaler-java-dsa", title: "Java & DSA", description: "Master the Fundamentals and Beyond in Java DSA, by Scaler.", image: javaDsaScaler, category: "courses" },
  { id: "aws-course", title: "AWS course completion", description: "Certificate of excellence for completing AWS tutorials.", image: awsCourse, category: "courses" },
  { id: "docker-learning", title: "Learning Docker", description: "LinkedIn Learning.", image: learningDocker, category: "courses" },
  { id: "github-actions", title: "Practical GitHub Actions", description: "LinkedIn Learning.", image: githubActions, category: "courses" },
  { id: "project-mgmt", title: "Practical GitHub Project Management", description: "LinkedIn Learning.", image: projectMgmt, category: "courses" },
  { id: "modern-ai", title: "Introduction to Modern AI", description: "Cisco Networking Academy.", image: introModernAi, category: "courses" },
  { id: "apply-ai", title: "Apply AI: Analyze Customer Reviews", description: "Cisco Networking Academy.", image: applyAi, category: "courses" },
  { id: "iot-digital", title: "Intro to IoT & Digital Transformation", description: "Cisco Networking Academy.", image: introIot, category: "courses" },
  { id: "cybersecurity", title: "Introduction to Cybersecurity", description: "Cisco Networking Academy.", image: introCybersecurity, category: "courses" },
  { id: "java-foundation", title: "IT Foundation Skills (Java)", description: "Infosys Springboard.", image: javaFoundation, category: "courses" },
  { id: "programming-java", title: "Programming using Java", description: "Infosys Springboard.", image: progJava, category: "courses" },
  { id: "dsa-java", title: "Data Structures & Algorithms using Java", description: "Infosys Springboard.", image: dsaJava, category: "courses" },
  { id: "dbms-1", title: "Database Management System, Part 1", description: "Infosys Springboard.", image: dbms1, category: "courses" },
  { id: "dbms-2", title: "Database Management System, Part 2", description: "Infosys Springboard.", image: dbms2, category: "courses" },
  { id: "nosql-db", title: "Introduction to NoSQL Databases", description: "Infosys Springboard.", image: noSql, category: "courses" },
  { id: "swe-agile", title: "Software Engineering & Agile", description: "Infosys Springboard.", image: sweAgile, category: "courses" },
  { id: "swe-agile-2", title: "Software Engineering & Agile (Advanced)", description: "Infosys Springboard.", image: sweAgile2, category: "courses" },
]
