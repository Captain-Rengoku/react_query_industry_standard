import type { Post } from "../types";
import { getInfinitePosts } from "../api";
import { type UseQueryOptions } from "@tanstack/react-query";

// --------------------
// Create Query Options for All Posts
// --------------------
export function createPostsInfiniteQueryOptions<TData = Post[], TError = Error>(
  options?: Omit<UseQueryOptions<Post[], TError, TData>, "queryKey" | "queryFn">
) {
  return {
    ...options,
    queryKey: ["posts-all"],
    queryFn: getInfinitePosts,
    // Optional: you can select or transform data if needed
    // select: (data) => data.slice(0, 100) // example
    placeholderData: [],
  } as UseQueryOptions<Post[], TError, TData>;
}
