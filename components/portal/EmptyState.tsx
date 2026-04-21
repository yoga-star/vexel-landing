import { type LucideIcon } from 'lucide-react';

interface Props {
  icon?: LucideIcon;
  title: string;
  description?: string;
  cta?: React.ReactNode;
}

export default function EmptyState({ icon: Icon, title, description, cta }: Props) {
  return (
    <div className="glass py-16 px-8 text-center">
      {Icon && (
        <div className="w-14 h-14 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-5">
          <Icon className="w-6 h-6 text-neutral-400" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-neutral-500 max-w-sm mx-auto leading-relaxed">
          {description}
        </p>
      )}
      {cta && <div className="mt-6">{cta}</div>}
    </div>
  );
}
