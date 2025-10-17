import { useInfiniteQuery } from "@tanstack/react-query";
import createUsersInfiniteQueryOptions from "../queryOptions/createUserInfiniteQueryOptions";
import Card from "./Card";

export function InfiniteQuering() {
  const { data, hasNextPage, isFetchingNextPage, fetchNextPage, isFetching } =
    useInfiniteQuery(createUsersInfiniteQueryOptions());

  // for loading with load more button at bottom
  const users = data?.pages.flatMap((page) => page.users);
  // flatMap will put or keep all the user object in one array

  // for loading automatically when reached at bottom

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-4xl text-green-300">
        Infinite Query with Pagination
      </h1>

      <p className="text-gray-400 text-lg sm:max-w-4xl mx-auto">
        This example demonstrates how to fetch paginated data infinitely using
        React Query's <code>useInfiniteQuery</code>. The query fetches
        additional pages of users when the "Load More" button is clicked or
        automatically when scrolling to the bottom (if implemented). React Query
        handles caching and merging all pages, which allows us to use{" "}
        <code>flatMap</code> to combine all users into a single array for
        rendering. This approach simplifies infinite scrolling and data
        management in large datasets.
      </p>
      <p className="text-yellow-400 text-lg sm:max-w-4xl mx-auto">Check the Network tab in inspect to understand!</p>

      <div className="grid grid-cols-2 gap-4">
        {users?.map((user) => (
          <Card user={user} key={user.id} />
        ))}
      </div>

      <button
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
        className="rounded-lg bg-green-500 hover:bg-green-600 p-2 text-2xl text-black font-bold"
      >
        {isFetchingNextPage || isFetching
          ? "Loading..."
          : hasNextPage
          ? "Load More"
          : "No More Users"}
      </button>
    </div>
  );
}
