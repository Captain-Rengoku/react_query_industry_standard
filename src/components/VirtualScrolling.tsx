import { useQuery } from "@tanstack/react-query";
import { createPostsInfiniteQueryOptions } from "../queryOptions/createPostsInfiniteQueryoptions";
import type { Post } from "../types";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";

const VirtualScrolling = () => {
  // Fetch all posts at once
  const { data: posts, isLoading, isError, error } = useQuery(
    createPostsInfiniteQueryOptions()
  );

  const scrollRef = useRef<HTMLDivElement>(null);

  // Setup virtualizer
  const virtualizer = useVirtualizer({
    count: posts?.length ?? 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 100, // height of each row (px)
  });

  if (isLoading) return <div className="text-yellow-300">Page is Loading...</div>;
  if (isError) return <div>Some error has occurred: {(error as Error).message}</div>;

  return (
    <div
      ref={scrollRef}
      className="w-full h-[90dvh] overflow-auto border rounded-lg bg-zinc-800"
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          position: "relative",
          width: "100%",
        }}
      >
        {virtualizer.getVirtualItems().map((virtualRow) => {
          const post = posts?.[virtualRow.index] as Post;

          return (
            <div
              key={post.id}
              ref={virtualizer.measureElement}
              data-index={virtualRow.index}
              className="absolute left-0 right-0 px-4 py-2"
              style={{
                top: 0,
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <div className="flex flex-col gap-2 bg-zinc-900 font-bold p-4 rounded-lg">
                <h2 className="text-lg text-indigo-200">
                  {post.id}. {post.title}
                </h2>
                <p className="text-sm font-normal">{post.content}</p>
                <p className="text-xs text-gray-300">❤️ {post.likes}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VirtualScrolling;
