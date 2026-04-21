import { cn } from '@/lib/portal/utils';
import { PRIORITY_META, type RequestPriority } from '@/lib/portal/types';

export default function PriorityPill({
  priority,
  className = '',
}: {
  priority: RequestPriority;
  className?: string;
}) {
  const m = PRIORITY_META[priority];
  return (
    <span
      className={cn('pill border-white/10', m.text, m.bg, className)}
    >
      <span className={cn('dot w-[6px] h-[6px] rounded-full', m.dot)} />
      {m.label}
    </span>
  );
}
