export default function Skeleton({
  className = '',
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return <div className={`shimmer ${className}`} style={style} />;
}

export function SkeletonCard() {
  return (
    <div className="glass p-6">
      <Skeleton className="h-4 w-24 mb-4" />
      <Skeleton className="h-8 w-40 mb-3" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}
