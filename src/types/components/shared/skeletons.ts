export type SkeletonListProps = {
  /** How many placeholders to show. */
  count?: number;
  className?: string;
};

export type SkeletonOnlyProps = Pick<SkeletonListProps, "className">;
