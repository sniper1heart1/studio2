'use client';

import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

type RatingProps = {
  rating: number;
  totalStars?: number;
  size?: number;
  className?: string;
  showLabel?: boolean;
};

export function Rating({ rating, totalStars = 5, size = 16, className, showLabel = false }: RatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.4;
  const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} size={size} className="text-yellow-400 fill-yellow-400" />
        ))}
        {halfStar && <StarHalf key="half" size={size} className="text-yellow-400 fill-yellow-400" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} size={size} className="text-muted-foreground/30 fill-muted-foreground/30" />
        ))}
      </div>
      {showLabel && <span className="text-xs text-muted-foreground ml-1">({rating.toFixed(1)})</span>}
    </div>
  );
}
