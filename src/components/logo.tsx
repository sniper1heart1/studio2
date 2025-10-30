import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ScanBarcode } from 'lucide-react';

type LogoProps = {
  className?: string;
  onClick?: () => void;
};

export function Logo({ className, onClick }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 group", className)} prefetch={false} onClick={onClick}>
      <div className="text-primary group-hover:text-primary/90 transition-colors">
        <ScanBarcode className="h-8 w-8" />
      </div>
      <span className="text-3xl font-bold tracking-tight text-foreground group-hover:text-foreground/90 transition-colors font-headline">
        SoukVerse
      </span>
    </Link>
  );
}
