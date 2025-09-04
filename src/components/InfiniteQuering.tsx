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
        {isFetchingNextPage || isFetching ? "Loading..." : hasNextPage ? "Load More" : "No More Users"}
      </button>
    </div>
  );
}
