// 🔹 VirtualScrolling.tsx
// Demonstrates how to combine React Query + TanStack Virtual
// to render very large lists efficiently without lag.

import { useQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";
import { createPostsInfiniteQueryOptions } from "../queryOptions/createPostsInfiniteQueryoptions";
import type { Post } from "../types";

export default function VirtualScrolling() {
  /* ---------------------------------------------
   * 🧩 1. FETCH POSTS USING REACT QUERY
   * ---------------------------------------------
   * - React Query handles data fetching, caching,
   *   and loading/error states automatically.
   */
  const {
    data: posts,
    isLoading,
    isError,
    error,
  } = useQuery(createPostsInfiniteQueryOptions());

  /* ---------------------------------------------
   * 🧩 2. REFERENCE TO SCROLL CONTAINER
   * ---------------------------------------------
   * - We'll attach this ref to our scrollable div.
   * - TanStack Virtual uses this element to track scroll position.
   */
  const scrollRef = useRef<HTMLDivElement>(null);

  /* ---------------------------------------------
   * 🧩 3. SET UP TANSTACK VIRTUALIZER
   * ---------------------------------------------
   * - "count": how many total items there are
   * - "getScrollElement": which container to scroll
   * - "estimateSize": approx height (px) of each row
   */
  const virtualizer = useVirtualizer({
    count: posts?.length ?? 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 100, // each post is roughly 100px tall
  });

  /* ---------------------------------------------
   * 🧩 4. HANDLE LOADING AND ERROR STATES
   * ---------------------------------------------
   */
  if (isLoading)
    return <div className="text-green-300 text-center">Loading posts...</div>;

  if (isError)
    return (
      <div className="text-red-400 text-center">
        Error: {(error as Error).message}
      </div>
    );

  /* ---------------------------------------------
   * 🧩 5. RENDER SCROLL CONTAINER + VIRTUAL ROWS
   * ---------------------------------------------
   * - Outer div: scrollable container
   * - Inner div: large virtual "space" of total height
   * - Each virtual item is positioned absolutely
   *   where it *should* be in the full list.
   */
  return (
    <div
      ref={scrollRef}
      className="scroll-container w-2xl h-[1200px] overflow-auto rounded-2xl"
    >
      {/* Fake total height (so scrollbar matches full list) */}
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          position: "relative",
          width: "100%",
        }}
        className="bg-slate-800"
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
              {/* Post Card */}
              <div className="flex flex-col gap-2 bg-slate-900 font-bold p-4 rounded-lg">
                <h2 className="text-lg text-indigo-200">
                  {post.id}. {post.title}
                </h2>
                <p className="text-sm font-normal text-gray-200">
                  {post.content}
                </p>
                <p className="text-xs text-gray-400">❤️ {post.likes}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
