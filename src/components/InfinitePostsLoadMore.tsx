import { useInfiniteQuery } from "@tanstack/react-query";
import createPostsPaginatedQueryOptions from "../queryOptions/createPostsPaginatedQueryoptions";
import type { Post } from "../types";

const InfinitePostsLoadMore = () => {
  const { data, isLoading, isError, error, fetchNextPage, hasNextPage } =
    useInfiniteQuery(createPostsPaginatedQueryOptions());

  if (isLoading) return <div>Page is Loading...</div>;
  if (isError) return <div>Some error has occurred: {(error as Error).message}</div>;

  return (
    <div className="space-y-2">
      {data?.pages.map((page) =>
        page.posts.map((post: Post) => (
          <div
            key={post.id}
            className="bg-slate-900 w-2xl font-bold p-4 rounded-lg space-y-1"
          >
            <h2 className="text-lg">
              {post.id}. {post.title}
            </h2>
            <p className="text-sm font-normal">{post.content}</p>
            <p className="text-xs text-slate-300">❤️ {post.likes}</p>
          </div>
        ))
      )}

      <button
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage}
        className="p-2 bg-indigo-500 rounded-lg text-lg font-bold w-full cursor-pointer hover:bg-indigo-600
        disabled:cursor-not-allowed disabled:bg-red-400"
      >
        {hasNextPage ? "Load More.." : "No more Posts!"}
      </button>
    </div>
  );
};

export default InfinitePostsLoadMore;
