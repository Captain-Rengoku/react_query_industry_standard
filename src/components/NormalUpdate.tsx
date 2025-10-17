import { useQuery } from "@tanstack/react-query";
import createUsersQueryOptions from "../queryOptions/createUsersQueryOptions";
import { createUser } from "../api";
import { useQueryClient } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";
import type { User } from "../types";
import Card from "./Card";
// import { useState } from "react"

function NormalUpdate() {
  // const [state, setState] = useState(false)
  // const { data: users } = useQuery(createUsersQueryOptions({ page: 2, limit: 8 }))
  const { data: users } = useQuery(createUsersQueryOptions());

  // Step 1 //
  // create a queryClient instance for invalidate Certain Cache Data through queryKey
  const queryClient = useQueryClient();

  const user = {
    name: "Austin",
    email: `${Math.random().toString(36).substring(2)}@gmail.com`,
    age: 27,
    role: "editor",
  };

  // const handleCreate = async () => {
  //   // here user passed as a payload
  //   // directly mutating the data will not update the UI in Client
  //   await createUser(user)
  //   // here queryKey is hardCoded
  //   // queryClient.invalidateQueries({queryKey: ["users"]})
  //   // so we make it more dynamic
  //   await queryClient.invalidateQueries({queryKey: createUsersQueryOptions().queryKey})
  //   // use await if you need to perform anything after invalidation
  //   // Now it will automatically update the UI in Client
  //   // Basically it refetches the data again!
  // }

  // Step 2 //
  const { mutate } = useMutation({
    mutationFn: (user: Omit<User, "id">) => createUser(user),
  });

  // Step 3 //
  // same using mutate to automatically update the UI in Client
  const handleCreate = async () => {
    mutate(user, {
      onSuccess: (data) => {
        queryClient.invalidateQueries({
          queryKey: createUsersQueryOptions().queryKey,
        });
        // we can use the data
        console.log(data);
      },
      onError: (error) => {
        console.error("An error occured: ", error);
      },
      onSettled: (data, error, vars, context) => {
        console.log({ data, error, vars, context });
      },
    });
  };

  return (
    <>
      <h1 className="text-4xl font-bold text-red-300">Normal Update</h1>
      <p className="text-gray-400 text-lg mt-6 sm:max-w-2xl">
        In a normal update flow, when data changes, we wait for the server
        response before updating the UI. This ensures accuracy but can make the
        app feel slower since users see the result only after the request
        finishes.
      </p>

      <div className="grid grid-cols-2 gap-4 mt-8">
        {/* Show the Users List */}
        {users?.map((user) => (
          <Card user={user} key={user.id} />
        ))}
        <div className="flex rounded-xl h-52 w-96">
          {/* Create User (Austin in this case) */}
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

export default NormalUpdate;
