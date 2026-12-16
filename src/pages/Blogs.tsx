import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'nextjs-for-beginners',
    title: 'Next.js for Beginners',
    excerpt: 'A comprehensive guide to getting started with Next.js 14 - the React framework for building full-stack web applications with ease.',
    date: 'December 22, 2024',
    readTime: '15 min read',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
    tags: ['Next.js', 'React', 'Tutorial'],
  },
  {
    id: '2',
    slug: 'transformers-in-ai',
    title: 'Transformers in AI',
    excerpt: 'A deep dive into the Transformer architecture that revolutionized AI - from attention mechanisms to GPT, BERT, and beyond.',
    date: 'December 22, 2024',
    readTime: '25 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    tags: ['AI', 'Machine Learning', 'Transformers'],
  },
  {
    id: '3',
    slug: 'react-native-guide',
    title: 'React Native for Beginners',
    excerpt: "Build native mobile apps for iOS and Android using JavaScript and React. A complete beginner's guide to React Native development.",
    date: 'December 22, 2024',
    readTime: '30 min read',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    tags: ['React Native', 'Mobile', 'Tutorial'],
  },
  {
    id: '4',
    slug: 'beginner-web-dev',
    title: 'Beginner Web Development',
    excerpt: 'Master the foundations of web development with HTML, CSS, and JavaScript. Build your first websites from scratch.',
    date: 'December 22, 2024',
    readTime: '35 min read',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: '5',
    slug: 'systems-low-level',
    title: 'Systems & Low-Level Thinking',
    excerpt: 'Deep dive into memory models, CPU caches, thread scheduling, and lock-free programming. Learn why some code is fast without changing Big-O.',
    date: 'December 22, 2024',
    readTime: '40 min read',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
    tags: ['Systems', 'Performance', 'Advanced'],
  },
  {
    id: '6',
    slug: 'algorithms-beyond-dsa',
    title: 'Algorithms Beyond DSA Sheets',
    excerpt: 'Explore Bloom Filters, HyperLogLog, Consistent Hashing, and Skip Lists — the algorithms that power real-world distributed systems.',
    date: 'December 22, 2024',
    readTime: '35 min read',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&h=400&fit=crop',
    tags: ['Algorithms', 'Distributed Systems'],
  },
  {
    id: '7',
    slug: 'backend-distributed',
    title: 'Backend & Distributed Systems',
    excerpt: 'Master event-driven architecture, consistency models, rate limiting, and idempotency patterns used in production systems at scale.',
    date: 'December 22, 2024',
    readTime: '40 min read',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
    tags: ['Backend', 'Distributed Systems', 'Advanced'],
  },
  {
    id: '8',
    slug: 'security-coding',
    title: 'Security-Focused Coding',
    excerpt: 'Master authentication internals, web attacks (SQL injection, XSS, CSRF), and OAuth 2.0 flows. Security knowledge with very high ROI.',
    date: 'December 22, 2024',
    readTime: '45 min read',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&h=400&fit=crop',
    tags: ['Security', 'Authentication', 'OAuth'],
  },
  {
    id: '9',
    slug: 'ai-adjacent-concepts',
    title: 'AI-Adjacent Concepts',
    excerpt: 'Understanding vector databases, embeddings, RAG architecture, and inference optimization — AI concepts without heavy math.',
    date: 'December 22, 2024',
    readTime: '35 min read',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=400&fit=crop',
    tags: ['AI', 'Vector DB', 'RAG'],
  },
  {
    id: '10',
    slug: 'advanced-javascript',
    title: 'Advanced JavaScript Runtime',
    excerpt: 'Deep dive into the event loop, V8 engine internals, JIT compilation, hidden classes, and Node.js libuv architecture.',
    date: 'December 22, 2024',
    readTime: '35 min read',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop',
    tags: ['JavaScript', 'Node.js', 'V8'],
  },
  {
    id: '11',
    slug: 'builder-mindset',
    title: 'Builder-Mindset Topics',
    excerpt: 'Search engines, recommendation systems, real-time collaboration (CRDTs), and feature flags — portfolio gold for developers.',
    date: 'December 22, 2024',
    readTime: '40 min read',
    image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=600&h=400&fit=crop',
    tags: ['Portfolio', 'Systems', 'Projects'],
  },
];

export default function Blogs() {
  return (
    <main className="site-container site-page">
      <header className="site-page-header">
        <p className="site-eyebrow">Articles &amp; tutorials</p>
        <h1>Writing</h1>
        <p className="mt-3 text-lg">Technical notes on building applications, machine learning, and software systems.</p>
      </header>
      <ul className="writing-grid">
        {blogPosts.map(post => (
          <li key={post.id}>
            <Link to={`/blog/${post.slug}`} state={{ from: 'blogs' }} className="writing-card site-panel">
              <div className="writing-card-content">
                <span className="site-eyebrow">{post.tags[0]}</span>
                <h2>{post.title} <ArrowUpRight size={18} aria-hidden /></h2>
                <p>{post.excerpt}</p>
                <span className="writing-meta"><Clock size={14} aria-hidden /> {post.readTime} <span aria-hidden>·</span> {post.date}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
