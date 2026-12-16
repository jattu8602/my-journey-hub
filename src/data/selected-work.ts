export const disciplines = ['Applied AI', 'Software', 'Connected devices'] as const;
type Discipline = typeof disciplines[number];

type Work = {
  name: string;
  path: string;
  category: Discipline;
  caption: string;
  description: string;
  stack: string;
  palette: 'orange' | 'sage' | 'blue' | 'sand' | 'lilac' | 'ink';
  flow: [string, string, string];
};

export const selectedWork: Work[] = [
  {
    name: 'Outlawed', path: '/code/jattu8602/outlawed', category: 'Software',
    caption: 'CLAT prep platform', description: 'Timed mock tests, sectional feedback, subscriptions, and AI-assisted question preparation.',
    stack: 'Next.js · MongoDB · Razorpay', palette: 'orange', flow: ['Attempt', 'Score', 'Review'],
  },
  {
    name: 'Samayak', path: '/code/jattu8602/timetable', category: 'Applied AI',
    caption: 'Timetable administration', description: 'An Anugat AI engineering assignment for importing, reviewing, and publishing academic timetables.',
    stack: 'Mistral · Prisma · BullMQ', palette: 'sage', flow: ['PDF', 'Parse', 'Publish'],
  },
  {
    name: 'PresentSir', path: '/code/presentsir/attendance_app', category: 'Connected devices',
    caption: 'Idea Lab attendance', description: 'Smart attendance with an ESP32 system, a Flutter client, and Firebase-backed services.',
    stack: 'ESP32 · Flutter · Firebase', palette: 'blue', flow: ['Capture', 'Sync', 'View'],
  },
  {
    name: 'Student Score Predictor', path: '/code/jattu8602/mlproject', category: 'Applied AI',
    caption: 'Regression and inference', description: 'A tabular machine learning pipeline comparing seven models and serving predictions through Flask.',
    stack: 'Python · scikit-learn · Flask', palette: 'sand', flow: ['Prepare', 'Train', 'Predict'],
  },
  {
    name: 'ScribeAI', path: '/code/jattu8602/ai_trans_app', category: 'Applied AI',
    caption: 'Transcription workflow', description: 'Turn recordings into text that can be reviewed and reused.',
    stack: 'Audio · Transcription · Export', palette: 'lilac', flow: ['Record', 'Transcribe', 'Export'],
  },
  {
    name: 'FarmCS', path: '/code/jattu8602/farmcs_starter', category: 'Connected devices',
    caption: 'Idea Lab crop monitoring', description: 'Web software for a crop-monitoring project using ESP32 and drone inputs.',
    stack: 'Next.js · ESP32 · Drones', palette: 'ink', flow: ['Sense', 'Collect', 'Monitor'],
  },
  {
    name: 'DakshEdu', path: '/code/jattu8602/daksh', category: 'Software',
    caption: 'Education PWA', description: 'Student and mentor experiences with search, follows, and QR-driven student workflows.',
    stack: 'Next.js · API routes · QR', palette: 'sage', flow: ['Discover', 'Follow', 'Connect'],
  },
];

export type SelectedProject = (typeof selectedWork)[number];
