import type { CSSProperties } from 'react';

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: 'sm' | 'md' | 'lg' | 'pill' | 'arch';
  /**
   * block: a field of eight-point star tiles (covers, cards, images).
   * line: a row of small diamond tiles (a line of text).
   * auto (default): line when 20px tall or less, block otherwise.
   */
  kind?: 'auto' | 'block' | 'line';
  className?: string;
  style?: CSSProperties;
}

/**
 * A placeholder made of unglazed zellige: star tiles for blocks, a row of diamonds for text.
 * A soft band of light crosses the tile lines while data loads. Static with reduced motion.
 */
export function Skeleton({ width = '100%', height = 16, radius = 'sm', kind = 'auto', className, style }: SkeletonProps) {
  const px = typeof height === 'number' ? height : Number.parseFloat(height);
  const resolved = kind === 'auto' ? (Number.isFinite(px) && px <= 20 ? 'line' : 'block') : kind;
  return (
    <span
      aria-hidden="true"
      data-kind={resolved}
      className={['zm-skeleton', radius === 'arch' && 'zm-arch', className].filter(Boolean).join(' ')}
      style={{ width, height, borderRadius: radius === 'arch' ? undefined : `var(--radius-${radius})`, ...style }}
    />
  );
}

/** The shape of a GoalCard while the goal list and Home load: a tiled arch, a title, an amount and a bar. */
export function GoalCardSkeleton() {
  return (
    <div className="zm-goal" aria-hidden="true">
      <Skeleton width={64} height={80} radius="arch" kind="block" />
      <div className="zm-goal-body">
        <Skeleton width="55%" height={16} />
        <Skeleton width="72%" height={12} />
        <Skeleton height={8} radius="pill" kind="line" />
        <Skeleton width="40%" height={10} />
      </div>
    </div>
  );
}
