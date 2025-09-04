import { infiniteQueryOptions } from "@tanstack/react-query"
import { getUsers } from "../api"

export default function createUsersInfiniteQueryOptions() {
  return infiniteQueryOptions({
    queryKey: ["users", "infinite"],
    queryFn: ({ pageParam = 1 }) => getUsers({ page: pageParam, per_page: 10 }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      // API gives pagination.next or null
      return lastPage.pagination.next ?? null
    },
  })
}
