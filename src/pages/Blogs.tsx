import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Search } from 'lucide-react';
import { Jugnu } from '@/components/ol/Jugnu';
import { Slab, Wave, toneOrder, tones } from '@/components/ol/bits';
import { useReveal } from '@/hooks/useReveal';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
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
    tags: ['Next.js', 'React', 'Tutorial'],
  },
  {
    id: '2',
    slug: 'transformers-in-ai',
    title: 'Transformers in AI',
    excerpt: 'A deep dive into the Transformer architecture that revolutionized AI - from attention mechanisms to GPT, BERT, and beyond.',
    date: 'December 22, 2024',
    readTime: '25 min read',
    tags: ['AI', 'Machine Learning', 'Transformers'],
  },
  {
    id: '3',
    slug: 'react-native-guide',
    title: 'React Native for Beginners',
    excerpt: "Build native mobile apps for iOS and Android using JavaScript and React. A complete beginner's guide to React Native development.",
    date: 'December 22, 2024',
    readTime: '30 min read',
    tags: ['React Native', 'Mobile', 'Tutorial'],
  },
  {
    id: '4',
    slug: 'beginner-web-dev',
    title: 'Beginner Web Development',
    excerpt: 'Master the foundations of web development with HTML, CSS, and JavaScript. Build your first websites from scratch.',
    date: 'December 22, 2024',
    readTime: '35 min read',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: '5',
    slug: 'systems-low-level',
    title: 'Systems & Low-Level Thinking',
    excerpt: 'Deep dive into memory models, CPU caches, thread scheduling, and lock-free programming. Learn why some code is fast without changing Big-O.',
    date: 'December 22, 2024',
    readTime: '40 min read',
    tags: ['Systems', 'Performance', 'Advanced'],
  },
  {
    id: '6',
    slug: 'algorithms-beyond-dsa',
    title: 'Algorithms Beyond DSA Sheets',
    excerpt: 'Explore Bloom Filters, HyperLogLog, Consistent Hashing, and Skip Lists — the algorithms that power real-world distributed systems.',
    date: 'December 22, 2024',
    readTime: '35 min read',
    tags: ['Algorithms', 'Distributed Systems'],
  },
  {
    id: '7',
    slug: 'backend-distributed',
    title: 'Backend & Distributed Systems',
    excerpt: 'Master event-driven architecture, consistency models, rate limiting, and idempotency patterns used in production systems at scale.',
    date: 'December 22, 2024',
    readTime: '40 min read',
    tags: ['Backend', 'Distributed Systems', 'Advanced'],
  },
  {
    id: '8',
    slug: 'security-coding',
    title: 'Security-Focused Coding',
    excerpt: 'Master authentication internals, web attacks (SQL injection, XSS, CSRF), and OAuth 2.0 flows. Security knowledge with very high ROI.',
    date: 'December 22, 2024',
    readTime: '45 min read',
    tags: ['Security', 'Authentication', 'OAuth'],
  },
  {
    id: '9',
    slug: 'ai-adjacent-concepts',
    title: 'AI-Adjacent Concepts',
    excerpt: 'Understanding vector databases, embeddings, RAG architecture, and inference optimization — AI concepts without heavy math.',
    date: 'December 22, 2024',
    readTime: '35 min read',
    tags: ['AI', 'Vector DB', 'RAG'],
  },
  {
    id: '10',
    slug: 'advanced-javascript',
    title: 'Advanced JavaScript Runtime',
    excerpt: 'Deep dive into the event loop, V8 engine internals, JIT compilation, hidden classes, and Node.js libuv architecture.',
    date: 'December 22, 2024',
    readTime: '35 min read',
    tags: ['JavaScript', 'Node.js', 'V8'],
  },
  {
    id: '11',
    slug: 'builder-mindset',
    title: 'Builder-Mindset Topics',
    excerpt: 'Search engines, recommendation systems, real-time collaboration (CRDTs), and feature flags — portfolio gold for developers.',
    date: 'December 22, 2024',
    readTime: '40 min read',
    tags: ['Portfolio', 'Systems', 'Projects'],
  },
];

const Blogs = () => {
  const [query, setQuery] = useState('');
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return blogPosts;
    return blogPosts.filter((p) => `${p.title} ${p.excerpt} ${p.tags.join(' ')}`.toLowerCase().includes(q));
  }, [query]);
  useReveal([list.length]);

  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 md:px-10 md:pt-12">
      <header className="tile bg-lav px-6 py-9 md:px-10 md:py-12">
        <Wave className="right-0 top-0 w-64 text-lav2" />
        <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <span className="tag bg-paper/70 text-a-purple">Blog · {blogPosts.length} posts</span>
            <h1 className="mt-5 font-display font-black leading-[1.04] text-[clamp(2.3rem,6vw,4.2rem)]">
              Field <Slab>notes</Slab>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink md:text-lg">
              Long-form write-ups on the things I had to understand properly before I could build with them.
            </p>
            <label className="mt-6 flex max-w-md items-center gap-2.5 rounded-full bg-paper px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-ink2" aria-hidden="true" />
              <span className="sr-only">Search posts</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search posts, e.g. OAuth, React Native"
                className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink3"
              />
            </label>
          </div>
          <Jugnu track className="hidden h-44 w-auto md:block" />
        </div>
      </header>

      {list.length === 0 ? (
        <div className="card-ol mt-8 flex flex-col items-center gap-3 px-6 py-14 text-center">
          <Jugnu mood="wow" className="h-28 w-auto" />
          <p className="font-display text-2xl font-extrabold">Nothing matches "{query}"</p>
          <button type="button" onClick={() => setQuery('')} className="btn btn-ghost btn-sm">Clear the search</button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {list.map((post, i) => {
            const n = blogPosts.indexOf(post);
            const t = tones[toneOrder[n % toneOrder.length]];
            return (
              <li key={post.id} className="reveal" style={{ '--reveal-delay': `${(i % 3) * 70}ms` } as React.CSSProperties}>
                <Link to={`/blog/${post.slug}`} state={{ from: 'blogs' }} data-cursor="Read" className="card-ol lift group flex h-full flex-col overflow-hidden">
                  <div className={`tile rounded-none ${t.tile} px-6 pb-5 pt-6`}>
                    <Wave className={`right-0 top-0 w-32 ${t.blob}`} />
                    <div className="flex items-center justify-between">
                      <span className={`font-display text-4xl font-black leading-none tabular-nums ${t.text}`}>{String(n + 1).padStart(2, '0')}</span>
                      <span className="tag bg-paper/70 text-ink"><Clock className="h-3 w-3" /> {post.readTime}</span>
                    </div>
                    <h2 className="mt-6 font-display text-[1.45rem] font-extrabold leading-[1.12]">{post.title}</h2>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[14.5px] leading-relaxed text-ink2">{post.excerpt}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="font-mono text-[11px] text-ink2">{post.date}</span>
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/25 transition-all duration-300 group-hover:rotate-45 group-hover:border-grape group-hover:bg-grape group-hover:text-cream">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
};

export default Blogs;
