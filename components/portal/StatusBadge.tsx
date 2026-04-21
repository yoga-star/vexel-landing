import { cn } from '@/lib/portal/utils';
import { STATUS_META, type PostStatus } from '@/lib/portal/types';

export default function StatusBadge({
  status,
  className = '',
}: {
  status: PostStatus;
  className?: string;
}) {
  const m = STATUS_META[status];
  return (
    <span
      className={cn('pill', m.text, m.border, m.bg, className)}
    >
      <span className={cn('dot w-[6px] h-[6px] rounded-full', m.dot)} />
      {m.label}
    </span>
  );
}
