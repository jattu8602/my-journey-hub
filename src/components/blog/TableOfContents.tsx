import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TOCItem {
  id: string;
  title: string;
  level: number;
}

interface TableOfContentsProps {
  items: TOCItem[];
  onItemClick?: () => void;
}

const TableOfContents = ({ items, onItemClick }: TableOfContentsProps) => {
  const [activeId, setActiveId] = useState<string>('');

  // The active entry is the last heading that has passed under the sticky bars.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = '';
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 170) current = item.id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 130;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
      onItemClick?.();
    }
  };

  return (
    <nav aria-label="On this page" className="rounded-[1.25rem] bg-paper2 p-4" data-lenis-prevent>
      <h4 className="eyebrow mb-3 text-a-purple">On this page</h4>
      <ul className="max-h-[calc(100vh-15rem)] space-y-0.5 overflow-y-auto pr-1">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => scrollToSection(item.id)}
              className={cn(
                "block w-full rounded-full px-3 py-1.5 text-left text-[13.5px] leading-snug transition-colors duration-200 hover:text-ink",
                item.level === 3 && "pl-6 text-[12.5px]",
                activeId === item.id ? "bg-pill font-bold text-pill-fg hover:text-pill-fg" : "text-ink2"
              )}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents;
