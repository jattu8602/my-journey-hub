import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import gsap from 'gsap';
import { disciplines, selectedWork, type SelectedProject } from '@/data/selected-work';

export function WorkArtwork({ project }: { project: SelectedProject }) {
  return (
    <div className={`work-art work-art--${project.palette}`} aria-hidden="true">
      <div className="work-art-inner">
        <div className="work-art-title"><span>{project.caption}</span><ArrowUpRight size={17} /></div>
        <div className="work-art-name">{project.name}</div>
        <div className="work-art-map">
          {project.flow.map((step, index) => <span key={step}>{index > 0 && <ArrowRight size={13} />}{step}</span>)}
        </div>
      </div>
    </div>
  );
}

export default function WorkIndex({ compact = false }: { compact?: boolean }) {
  const [category, setCategory] = useState('All');
  const [layout, setLayout] = useState<'index' | 'gallery'>('index');
  const [activePath, setActivePath] = useState(selectedWork[0].path);
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const actionRef = useRef<HTMLAnchorElement>(null);
  const items = (compact ? selectedWork.slice(0, 4) : selectedWork)
    .filter(project => category === 'All' || project.category === category);
  const preview = items.find(project => project.path === activePath) ?? items[0];

  useLayoutEffect(() => {
    const list = listRef.current;
    const motion = gsap.matchMedia();
    if (list) motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(list.children, { opacity: 0.45, y: 12 }, {
        opacity: 1, y: 0, duration: 0.42, stagger: 0.035, ease: 'power3.out', clearProps: 'opacity,transform',
      });
    });
    return () => motion.revert();
  }, [category, layout]);

  useLayoutEffect(() => {
    const panel = previewRef.current;
    const motion = gsap.matchMedia();
    if (panel) motion.add('(prefers-reduced-motion: no-preference) and (min-width: 900px)', () => {
      gsap.fromTo(panel, { clipPath: 'inset(8% 0 0 0)', opacity: 0.6 }, {
        clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.33, ease: 'power3.out', clearProps: 'clipPath,opacity',
      });
    });
    return () => motion.revert();
  }, [preview, layout]);

  useLayoutEffect(() => {
    const action = actionRef.current;
    if (!action) return;
    const indicator = action.querySelector('.work-preview-action');
    if (!indicator) return;
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const x = gsap.quickTo(indicator, 'x', { duration: 0.55, ease: 'power4.out' });
      const y = gsap.quickTo(indicator, 'y', { duration: 0.55, ease: 'power4.out' });
      const move = (event: PointerEvent) => {
        const bounds = action.getBoundingClientRect();
        x((event.clientX - bounds.left - bounds.width / 2) * 0.10);
        y((event.clientY - bounds.top - bounds.height / 2) * 0.10);
      };
      const reset = () => { x(0); y(0); };
      action.addEventListener('pointermove', move);
      action.addEventListener('pointerleave', reset);
      return () => {
        action.removeEventListener('pointermove', move);
        action.removeEventListener('pointerleave', reset);
      };
    });
    return () => motion.revert();
  }, [layout]);

  return (
    <div className="work-index">
      {!compact && (
        <div className="work-controls">
          <div className="work-filters" aria-label="Filter selected work">
            {['All', ...disciplines].map(value => (
              <button type="button" key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>
                {value}<span>{value === 'All' ? selectedWork.length : selectedWork.filter(project => project.category === value).length}</span>
              </button>
            ))}
          </div>
          <div className="work-view-toggle" aria-label="Work view">
            <button type="button" aria-pressed={layout === 'index'} aria-label="Index view" onClick={() => setLayout('index')}><List size={19} /></button>
            <button type="button" aria-pressed={layout === 'gallery'} aria-label="Gallery view" onClick={() => setLayout('gallery')}><LayoutGrid size={17} /></button>
          </div>
        </div>
      )}
      <div className={layout === 'index' ? 'work-split' : 'work-grid-wrap'}>
        {layout === 'index' && (
          <aside className="work-preview">
            <div ref={previewRef}>
              <Link ref={actionRef} className="work-preview-link" to={preview.path} aria-label={`View ${preview.name} case study`}>
                <WorkArtwork project={preview} />
                <span className="work-preview-action" aria-hidden="true"><ArrowUpRight size={21} /></span>
              </Link>
              <div className="work-preview-copy">
                <p>{preview.description}</p><span>{preview.stack}</span>
              </div>
            </div>
          </aside>
        )}
        <ul ref={listRef} className={layout === 'index' ? 'work-rows' : 'work-gallery'} aria-label="Selected projects">
          {items.map(project => (
            <li key={project.path} className={project.path === preview.path ? 'work-item work-item--active' : 'work-item'}>
              <Link to={project.path} onPointerEnter={() => setActivePath(project.path)} onFocus={() => setActivePath(project.path)}>
                {layout === 'gallery' && <WorkArtwork project={project} />}
                <div className="work-row-body">
                  <div><span>{project.category}</span><h2>{project.name}</h2></div>
                  <p>{project.caption}</p>
                  <ArrowUpRight className="work-row-arrow" size={23} aria-hidden />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
