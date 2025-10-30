import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  onClick?: () => void;
};

export function Logo({ className, onClick }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5 group", className)} prefetch={false} onClick={onClick}>
      <div className="flex items-end gap-1 h-6 text-primary group-hover:text-primary/90 transition-colors">
        <span className="w-1.5 h-full rounded-full bg-current"></span>
        <span className="w-1.5 h-3/4 rounded-full bg-current"></span>
        <span className="w-1.5 h-full rounded-full bg-current"></span>
        <span className="w-1.5 h-1/2 rounded-full bg-current"></span>
      </div>
      <span className="text-2xl font-bold tracking-tight text-foreground group-hover:text-foreground/90 transition-colors">
        scanner
      </span>
    </Link>
  );
}
