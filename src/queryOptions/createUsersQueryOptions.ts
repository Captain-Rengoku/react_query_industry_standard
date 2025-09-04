// import { queryOptions } from "@tanstack/react-query";
// import type { GetUsersOptions } from "../types"
// import { getUsers } from "../api";

// export default function createUsersQueryOptions(params?: GetUsersOptions) {
//   return queryOptions({
//     queryKey: ["users", params],
//     queryFn: () => getUsers(params),
//   })
// }

// function createUsersQueryOptionsOne() {
//   return queryOptions({
//     queryKey: ["usersone"],
//     queryFn: () => getUsers(),
//   })
// }

// function createUsersQueryOptionsTwo() {
//   return queryOptions({
//     queryKey: ["userstwo"],
//     queryFn: () => getUsers(),
//     staleTime: 60000, // cache data will expire or go stale from fresh in 60 sec
//     // staleTime: Infinity, // infinity will keep your response fresh forever!
//   })
// }

// export { createUsersQueryOptionsOne, createUsersQueryOptionsTwo }





// instead of using all these three, one in one place and one in other place
// we simply can use dynamic createUserQueryOptions

import { queryOptions, type UseQueryOptions } from "@tanstack/react-query"
import type { GetUsersOptions, GetUsersResponse } from "../types"
import { getUsers } from "../api"

export default function createUsersQueryOptions<
  TData = GetUsersResponse,
  TError = Error
>(
  params?: GetUsersOptions,
  options?: Omit<
    UseQueryOptions<GetUsersResponse, TError, TData>,
    "queryKey" | "queryFn"
  >
) {
  return queryOptions({
    ...options,
    queryKey: ["users", params],
    queryFn: () => getUsers(params),
    // to only return users not paginations
    // to narrow down the object that you need
    select: (data) => {
      return data.users
    },
    // to automatically refetch in an interval of 5 sec
    // refetchInterval: 5000,

    // to stop refetch on tab switch
    // refetchOnWindowFocus: false, // true(default), false, 'always'

    // to add placeholder data
    // placeholderData: {
    //   users: fakeUsers,
    //   pagination: fakePagination
    // }
    // or we can use previous data as placeholder
    placeholderData: (previousData) => previousData,

    // initial data is used instead of fetching at the first time mount
    // initialData: {
    //   users: fakeUsers,
    //   pagination: fakePagination
    // }
  })
}


// fake datas
// const fakeUsers = [
//   { "id": "1", "name": "Aarav", "email": "aarav@example.com", "age": 27, "role": "admin" },
//   { "id": "2", "name": "Meera", "email": "meera@example.com", "age": 23, "role": "editor" },
//   { "id": "3", "name": "Ravi", "email": "ravi@example.com", "age": 30, "role": "viewer" },
//   { "id": "4", "name": "Sneha", "email": "sneha@example.com", "age": 29, "role": "editor" },
//   { "id": "5", "name": "Vikram", "email": "vikram@example.com", "age": 34, "role": "admin" }
// ];

// const fakePagination = {
//   first: 1,
//   prev: null,
//   next: null,
//   last: 1,
//   pages: 1,
//   items: 5
// }