type ProjectNote = {
  title: string;
  purpose: string;
  flow: string[];
  design: string;
};

export const projectNotes: Record<string, ProjectNote> = {
  'jattu8602/outlawed': {
    title: 'Outlawed',
    purpose: 'CLAT preparation platform with timed mock tests, sectional feedback, subscriptions and AI-assisted question preparation.',
    flow: ['Student and admin interfaces', 'Next.js API routes and authenticated sessions', 'Prisma and MongoDB', 'Background jobs and notification delivery'],
    design: 'The test workflow records attempts and produces section-level scores. Subscription updates arrive through Razorpay webhooks. The question-generation workflow applies exam-pattern and formatting checks before storing output. BullMQ and Redis support background work, while Firebase Cloud Messaging handles push delivery.',
  },
  'jattu8602/ai_trans_app': {
    title: 'ScribeAI',
    purpose: 'Audio transcription and document-processing application for turning recordings into text people can review and reuse.',
    flow: ['Audio input', 'Transcription', 'Text processing', 'Review and export'],
    design: 'The workflow has distinct boundaries for handling audio, producing a transcript and working with the resulting text. That separation lets the user inspect the text before relying on downstream output.',
  },
  'jattu8602/timetable': {
    title: 'Samayak — Timetable Admin',
    purpose: 'An Anugat AI engineering assignment for importing, reviewing and publishing academic timetables.',
    flow: ['PDF upload', 'Mistral OCR and parsing', 'Review and publication controls', 'PostgreSQL and Prisma'],
    design: 'Redis and BullMQ support background jobs. The admin dashboard exposes bulk operations and publication states. Role-based access controls gate administrative actions, while correlation IDs connect related operations during debugging.',
  },
  'jattu8602/mlproject': {
    title: 'Student Math Score Predictor',
    purpose: 'End-to-end tabular regression project that predicts a student’s math score from the available exam and demographic features.',
    flow: ['Dataset and exploratory notebooks', 'Train/test split and preprocessing', 'Seven-model comparison', 'Serialized artifacts and Flask inference'],
    design: 'The training pipeline encodes categorical inputs and scales numerical inputs. It saves the preprocessing and model objects so Flask can apply the fitted transformations to new requests. The repository includes Docker packaging and cloud deployment instructions.',
  },
  'jattu8602/ai_hosting': {
    title: 'Local LLM Hosting',
    purpose: 'A prototype for serving a language model locally and experimenting with retrieval-backed prompts.',
    flow: ['Input or query', 'Retrieve related context', 'Local generation', 'Response'],
    design: 'The retrieval step supplies context to a locally served model. The project explores inference and hosting, so model use and retrieval behavior are the relevant boundaries to inspect.',
  },
  'jattu8602/daksh': {
    title: 'DakshEdu',
    purpose: 'Education PWA with student and mentor experiences, content discovery and QR-driven student workflows.',
    flow: ['Student or mentor UI', 'Search, follow and QR workflows', 'Application APIs'],
    design: 'The codebase connects content and mentor discovery to role-specific experiences. The search and follow endpoints support discovery, and QR interactions give students an additional entry point into the product.',
  },
  'jattu8602/gogreen': {
    title: 'GoGreen',
    purpose: 'A sustainable-mobility prototype exploring emissions estimates and how to present them to users and stakeholders.',
    flow: ['Trip inputs', 'Emissions assumptions', 'Impact estimates', 'User-facing results'],
    design: 'The estimate depends on the chosen assumptions about travel. Those assumptions matter when interpreting the output and comparing modes or trips.',
  },
  'jattu8602/farmcs_starter': {
    title: 'FarmCS',
    purpose: 'College Idea Lab project for crop monitoring with ESP32 and drone inputs.',
    flow: ['Field and drone inputs', 'Crop-monitoring software', 'Web interface'],
    design: 'The wider project spans sensing and software. This repository represents the web work, with hardware sources and drone data as system inputs.',
  },
  'jattu8602/ble-oled-app': {
    title: 'BLE OLED App',
    purpose: 'Mobile prototype for discovering nearby Bluetooth Low Energy devices in an OLED hardware project.',
    flow: ['Android permissions', 'BLE scan', 'Discovery results and errors'],
    design: 'The application handles permission and scan state alongside the device results, so it can surface errors independently of the displayed list.',
  },
  'jattu8602/passifloraproperties': {
    title: 'Passiflora Properties',
    purpose: 'Real-estate browsing site for exploring properties and viewing their media.',
    flow: ['Site navigation', 'Property browsing', 'Property details and media gallery'],
    design: 'The browsing flow carries visitors from the catalog to individual property information. The media gallery supports visual review within that flow.',
  },
  'jattu8602/samadhan_tracker': {
    title: 'Samadhan Tracker',
    purpose: 'Learning progress dashboard that connects practice activity with GitHub progress checks.',
    flow: ['Clerk authentication', 'Learning dashboard', 'GitHub progress checks', 'Prisma and MongoDB'],
    design: 'Clerk handles sign-in. The application layers GitHub checks onto its own progress data so learners can see repository activity alongside tracked learning.',
  },
  'presentsir/attendance_app': {
    title: 'PresentSir — Mobile App',
    purpose: 'Public Flutter repository for the college Idea Lab smart-attendance project.',
    flow: ['ESP32 attendance system', 'Firebase-backed application services', 'Flutter mobile client'],
    design: 'The project includes a separate web dashboard. This repository covers the mobile client, within a wider system that includes device input, sign-in and attendance views.',
  },
  'presentsir/attendance_website': {
    title: 'PresentSir — Web Dashboard',
    purpose: 'Public web repository for the same smart-attendance system as the PresentSir mobile app.',
    flow: ['Attendance records', 'Dashboard application', 'Web views'],
    design: 'The dashboard provides a browser interface for the system. The mobile client is maintained in the separate attendance_app repository.',
  },
  'anchal0610/smart_bridge_project': {
    title: 'ArogyaMitra',
    purpose: 'Fitness platform with workout and nutrition workflows, progress tracking and AI coaching.',
    flow: ['React / Vite client', 'FastAPI routes', 'PostgreSQL for app data', 'Groq LLaMA for coaching'],
    design: 'The backend handles application data and exposes coaching alongside fitness workflows. PostgreSQL persists fitness and user records, while the model provider supplies generated coaching responses.',
  },
  'anchal0610/wipro_coe_capstone_project': {
    title: 'SkillBridge',
    purpose: 'Public training capstone repository linked in the software engineering and Cloud / DevOps resumes.',
    flow: ['Application source', 'Build and test checks', 'Release preparation'],
    design: 'The linked resume work covers build fixes and tests. The repository tree below locates the application code and supporting files.',
  },
  'talentforge-ai/talentforge-ai': {
    title: 'Nexora AI / TalentForge',
    purpose: 'Public team repository for career intelligence features such as resume analysis, skill gaps and interview practice.',
    flow: ['Document extraction and OCR', 'Chunking and embedding', 'Pinecone similarity search', 'Mistral-generated response'],
    design: 'The project uses PostgreSQL for application records and Pinecone for semantic retrieval. Retrieved passages provide context for generation.',
  },
  'jattu8602/predict-x': {
    title: 'Predict-X',
    purpose: 'Predictive-maintenance project exploring remaining useful life estimation on NASA C-MAPSS data.',
    flow: ['Turbofan time-series data', 'Feature and sequence preparation', 'Random Forest and LSTM models', 'Remaining useful life estimates'],
    design: 'The project explores a tabular baseline and a sequence model. The repository includes team work, with individual contributions visible in GitHub history.',
  },
  'jattu8602/chatchain': {
    title: 'ChatChain',
    purpose: 'A Next.js chat prototype with a smart-contract component.',
    flow: ['Next.js routes', 'Shared UI context', 'Application utilities and contracts'],
    design: 'The project separates the UI under app and components from the contracts under contracts. The context and lib folders contain the shared application code between these pieces.',
  },
  'jattu8602/sketchbook': {
    title: 'Sketchbook',
    purpose: 'An open-source sketchbook project with its client and server in a single repository.',
    flow: ['Frontend', 'Backend'],
    design: 'The main folders separate client code from server code. The root manifest and Vercel configuration provide entry points for understanding how the project is packaged.',
  },
  'jattu8602/lnct': {
    title: 'LNCT Admin Interface',
    purpose: 'A Next.js administrative interface prototype.',
    flow: ['Application routes', 'Reusable administrative UI', 'Data models'],
    design: 'The app directory contains the route structure. Shared components and library code are separate, while the Prisma folder defines the application’s data layer.',
  },
  'jattu8602/gemini-ai-chatbot-master': {
    title: 'Gemini AI Chatbot',
    purpose: 'A Python web chatbot prototype with server-rendered templates.',
    flow: ['Chat interface', 'Python application', 'Gemini integration'],
    design: 'The application entry point is app.py. Templates and static assets are split into their own folders. Python dependencies and the Gunicorn configuration are versioned at the repository root.',
  },
  'jattu8602/quick-notes-extension': {
    title: 'Quick Notes Extension',
    purpose: 'A small browser extension for taking notes from a popup.',
    flow: ['Browser extension manifest', 'Popup markup and styles', 'Popup script'],
    design: 'The manifest registers the extension. The popup HTML and stylesheet define the interface, with behavior handled by popup.js.',
  },
  'jattu8602/bill-splitting-app': {
    title: 'Bill Splitting App',
    purpose: 'A Vite frontend for splitting a bill.',
    flow: ['Browser input', 'Client-side calculation', 'Results'],
    design: 'The source folder contains the app code. Vite handles development and builds using the root index.html and vite.config.js.',
  },
  'jattu8602/yt_link_title-scrapper': {
    title: 'YouTube Link Title Scraper',
    purpose: 'A small Python and HTML project for retrieving YouTube video titles from links.',
    flow: ['Video link', 'Python application', 'Response and display components'],
    design: 'The Python entry point is app.py. The repository includes sample response data and separate HTML components such as a sidebar and a WordPress component.',
  },
  'jattu8602/gogreenwebsite': {
    title: 'GoGreen Showcase',
    purpose: 'A companion website for introducing the GoGreen mobility app and sharing its Android build.',
    flow: ['Next.js pages', 'Product showcase', 'APK access'],
    design: 'The app directory holds the site, with static files under public. The mobile app is documented separately in the GoGreen repository.',
  },
  'jattu8602/lnct_tnp_dsa_dailypractice': {
    title: 'LNCT Placement DSA Practice',
    purpose: 'An archive of coding practice organized by numbered problems.',
    flow: ['Problem folder', 'Solution and supporting files'],
    design: 'Each problem is a self-contained directory. The path search can locate a solution by its problem number or slug.',
  },
  'jattu8602/cognizant-javafse-upskilling': {
    title: 'Java FSE Upskilling',
    purpose: 'Practice material for the Cognizant Java full-stack upskilling curriculum.',
    flow: ['Program handbook', 'Technology-specific practice folders'],
    design: 'Java and SQL exercises are organized alongside HTML, CSS, Bootstrap and JavaScript coursework.',
  },
  'jattu8602/my-journey-hub': {
    title: 'My Journey Hub',
    purpose: 'The source of this portfolio, including project stories, articles, design work and professional materials.',
    flow: ['React Router pages', 'Reusable portfolio components', 'Vite production build', 'Static assets'],
    design: 'Page components live under src/pages and share the site’s visual components. Repository metadata is bundled for search, while individual file trees load on demand from static assets.',
  },
};
