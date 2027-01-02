import { Info, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BlogNoteProps {
  type?: 'info' | 'warning' | 'success' | 'tip';
  title?: string;
  children: React.ReactNode;
}

const configs = {
  info: { icon: Info, bg: 'bg-t-blue', color: 'text-a-blue' },
  warning: { icon: AlertTriangle, bg: 'bg-t-yellow', color: 'text-a-amber' },
  success: { icon: CheckCircle, bg: 'bg-t-mint', color: 'text-a-green' },
  tip: { icon: Lightbulb, bg: 'bg-t-lav', color: 'text-a-purple' },
};

const BlogNote = ({ type = 'info', title, children }: BlogNoteProps) => {
  const config = configs[type];
  const Icon = config.icon;

  return (
    <div className={cn('my-6 rounded-[1.25rem] p-4 sm:p-5', config.bg)}>
      <div className="flex gap-3">
        <Icon className={cn('mt-0.5 h-5 w-5 flex-shrink-0', config.color)} />
        <div className="min-w-0">
          {title && <h5 className={cn('mb-1 font-display text-base font-extrabold', config.color)}>{title}</h5>}
          <div className="text-[15px] leading-relaxed text-ink">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default BlogNote;
