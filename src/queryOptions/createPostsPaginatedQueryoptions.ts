import type { GetPostsOptions, GetPostsResponse } from "../types";
import { getPaginatedPosts, } from "../api";

// --------------------
// Create Query Options for Paginated Posts
// --------------------
export default function createPostsPaginatedQueryOptions(
  params?: GetPostsOptions
) {
  return {
    queryKey: ["posts", params],
    queryFn: ({ pageParam = 1 }) => getPaginatedPosts({ ...params, page: pageParam }),
    getNextPageParam: (lastPage: GetPostsResponse) => lastPage.pagination.next ?? undefined,
    // optional: initial page
    initialPageParam: 1,
  };
}
