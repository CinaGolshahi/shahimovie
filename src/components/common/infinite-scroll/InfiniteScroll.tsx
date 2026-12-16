import { CheckCircle, Loader2 } from "lucide-react";
import { useEffect, useRef } from "react";
import type { IInfiniteScrollProps } from "./InfiniteScroll.type";

const InfiniteScroll = (props: IInfiniteScrollProps) => {
  const { hasMore, onLoadMore, isLoading } = props;

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onLoadMore();
      },
      { rootMargin: "500px" },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, isLoading, onLoadMore]);

  return (
    <div
      ref={sentinelRef}
      className="flex flex-col items-center justify-center gap-1 select-none"
    >
      {isLoading && (
        <Loader2 className="mt-4 size-8 animate-spin stroke-blue-600 duration-300" />
      )}
      {!hasMore && (
        <>
          <CheckCircle className="mt-4 size-5 stroke-green-500" />
          <p className="mt-0.5 font-bold">You're all caught up</p>
          <span className="text-sm text-gray-400">
            You've reached the end of the list.
          </span>
        </>
      )}
    </div>
  );
};

export default InfiniteScroll;
