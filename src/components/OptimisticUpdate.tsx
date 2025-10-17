// Import hooks from React Query for data fetching & mutations
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// Reusable query options factory (likely returns { queryKey, queryFn, ... })
import createUsersQueryOptions from "../queryOptions/createUsersQueryOptions";
// API function that creates a user on the server
import { createUser } from "../api";
// Types for strong typing of user shape and query result shape
import type { User, GetUsersResponse } from "../types";
// Local state for tracking optimistic items
import { useState } from "react";
// Card component that itself handles optimistic delete behavior
import OptimisticDeleteCard from "./OptimisticDeleteCard";

function OptimisticUpdate() {
  // 1) Fetch users with React Query using a prebuilt options helper.
  //    NOTE: createUsersQueryOptions probably uses `select` to return `data.users`,
  //    so `data` here is likely a `User[]`. If not, adapt accordingly.
  const { data } = useQuery(createUsersQueryOptions());

  // 2) Access the QueryClient — lets us read/write cache, cancel/refetch, etc.
  const queryClient = useQueryClient();

  // 3) Keep a list of IDs that are currently optimistic (created locally but not yet confirmed),
  //    so we can style them with reduced opacity.
  const [optimisticIds, setOptimisticIds] = useState<string[]>([]);

  // 4) Sample payload for a new user creation (without an id; server will assign real id).
  const newUser: Omit<User, "id"> = {
    name: "Austin",
    email: `${Math.random().toString(36).substring(2)}@gmail.com`, // unique-ish email
    age: 27,
    role: "editor",
  };

  // 5) Set up the mutation for creating a user with *optimistic updates*.
  const { mutate } = useMutation({
    // The actual server-side create call
    mutationFn: (user: Omit<User, "id">) => createUser(user),

    // onMutate fires *before* the mutation function runs.
    // Great place to apply optimistic updates and snapshot previous cache.
    onMutate: async (user) => {
      // a) Stop any in-flight refetches so they don't overwrite our optimistic cache
      await queryClient.cancelQueries({
        queryKey: createUsersQueryOptions().queryKey,
      });

      // b) Take a snapshot of the current data so we can roll back on error
      const previousData = queryClient.getQueryData<GetUsersResponse>(
        createUsersQueryOptions().queryKey
      );

      // c) Create a temporary client-side id for the new user
      const tempId = `temp-${Math.random().toString(36).substring(2, 11)}`;

      // d) Write the optimistic user into the cache immediately
      queryClient.setQueryData<GetUsersResponse>(
        createUsersQueryOptions().queryKey,
        (old) => {
          // If there's no previous data (first load), seed a minimal structure
          if (!old) {
            return {
              users: [{ ...user, id: tempId }],
              pagination: {
                first: 1,
                prev: null,
                next: null,
                last: 1,
                pages: 1,
                items: 1,
              },
            };
          }
          // Otherwise, append the optimistic user to the existing list
          return {
            ...old,
            users: [...old.users, { ...user, id: tempId }],
          };
        }
      );

      // e) Track this temp id so the UI can render it with half opacity
      setOptimisticIds((prev) => [...prev, tempId]);

      // f) Return context with previousData and tempId for onError/onSettled
      return { previousData, tempId };
    },

    // If the mutation fails, roll back the cache to the snapshot
    onError: (_error, _user, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(
          createUsersQueryOptions().queryKey,
          context.previousData
        );
      }
      // Remove the temp id from the "optimistic" visual state
      if (context?.tempId) {
        setOptimisticIds((prev) => prev.filter((id) => id !== context.tempId));
      }
    },

    // After success or error, ensure the cache is in sync with the server
    onSettled: () => {
      // Trigger a refetch; the server response will replace the optimistic item
      queryClient.invalidateQueries({
        queryKey: createUsersQueryOptions().queryKey,
      });
      // Clear optimistic markers once fresh data arrives
      setOptimisticIds([]);
    },
  });

  // 6) Handler to kick off the optimistic create flow
  const handleCreate = () => {
    mutate(newUser);
  };

  // 7) Render: list of users + button to create a new one
  return (
    <>
      {/* Title */}
      <h1 className="text-4xl font-bold text-green-300">
        Optimistic Update
      </h1>
      <p className="text-gray-400 text-lg mt-6 sm:max-w-2xl">
        In an optimistic update, the UI updates instantly before the server
        confirms the change. If the request fails, React Query rolls back to the
        previous state, creating a faster and smoother user experience.
      </p>

      {/* Grid of user cards */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        {/* Map through users. If a user id is in optimisticIds, dim it with opacity-50 */}
        {data?.map((user) => (
          <div
            key={user.id}
            className={
              optimisticIds.includes(user.id) ? "opacity-50" : "opacity-100"
            }
          >
            {/* Card component that also supports optimistic *delete* internally */}
            <OptimisticDeleteCard user={user} />
          </div>
        ))}

        {/* Action area: create a new user (optimistic) */}
        <div className="flex rounded-xl h-52 w-96">
          <button
            onClick={handleCreate}
            className="rounded-lg bg-indigo-500 hover:bg-indigo-600 p-4 h-fit w-fit m-auto
          hover:cursor-pointer text-2xl font-bold"
          >
            Create New User
          </button>
        </div>
      </div>
    </>
  );
}

export default OptimisticUpdate;
