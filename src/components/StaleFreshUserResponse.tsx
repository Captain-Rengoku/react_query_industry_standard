import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
// import {
//   createUsersQueryOptionsOne,
//   createUsersQueryOptionsTwo,
// } from "../queryOptions/createUsersQueryOptions";

// using Dynamic createUserQueryOptions
import createUsersQueryOptions from "../queryOptions/createUsersQueryOptions";



// Stale
function StaleUserResponse() {
  const [showAgain, setShowAgain] = useState(false);

  return (
    <div className="flex flex-col w-full gap-4">
      <p className="text-gray-400 text-lg mt-4 sm:max-w-4xl mx-auto text-center">
        In this example, we are demonstrating how React Query treats fetched data as “stale” immediately after a successful query when no <code>staleTime</code> is provided. When data is stale, React Query refetches it automatically on re-render or remount, which you can observe in the Network tab.
      </p>
      <p className="text-yellow-400 text-lg sm:max-w-4xl mx-auto">Check the Network tab in inspect to understand!</p>

      <StaleCard />
      {showAgain && <StaleCard />}

      <button
        onClick={() => setShowAgain((prev) => !prev)}
        className="rounded-lg text-black text-xl font-bold bg-red-500 hover:bg-red-600 p-2 hover:cursor-pointer w-42 mx-auto"
      >
        {showAgain ? "Clear" : "Fetch Again!"}
      </button>
    </div>
  );
}

function StaleCard() {
  // const { data } = useQuery(createUsersQueryOptionsOne());
  // with dynamic createUserQueryOptions
  const { data } = useQuery(createUsersQueryOptions());
  const Users = JSON.stringify(data);
  return (
    <div className="flex flex-col gap-4 p-4 m-4 bg-slate-900 rounded-lg">
      <h1 className="text-4xl text-red-300">
        When a query is made, the response becomes "stale" immediately.
        Check in the Network tab.
      </h1>
      {Users}
    </div>
  );
}

export { StaleUserResponse };




// Fresh
function FreshUserResponse() {
  const [showAgain, setShowAgain] = useState(false);

  return (
    <div className="flex flex-col w-full gap-4">
      <p className="text-gray-400 text-lg mt-4 sm:max-w-4xl mx-auto text-center">
        This example shows how setting a <code>staleTime</code> in React Query keeps data "fresh" for a specific duration. Here, the fetched response stays fresh for 1 minute (60 seconds), preventing unnecessary refetches until that time expires.
      </p>
      <p className="text-yellow-400 text-lg sm:max-w-4xl mx-auto">Check the Network tab in inspect to understand!</p>

      <FreshCard />
      {showAgain && <FreshCard />}
      <button
        onClick={() => setShowAgain((prev) => !prev)}
        className="rounded-lg text-black text-xl font-bold bg-green-500 hover:bg-green-600 p-2 hover:cursor-pointer w-42 mx-auto"
      >
        {showAgain ? "Clear" : "Fetch Again!"}
      </button>
    </div>
  );
}

function FreshCard() {
  // const { data } = useQuery(createUsersQueryOptionsTwo());
  // with dynamic createUserQueryOptions
  const { data } = useQuery(createUsersQueryOptions(undefined, {staleTime: 60000}));
  // cache data will expire or go stale from fresh in 60 sec
  // { staleTime: Infinity }, infinity will keep your response fresh forever!
  const Users = JSON.stringify(data);
  return (
    <div className="flex flex-col gap-4 p-4 m-4 bg-slate-900 rounded-lg">
      <h1 className="text-4xl text-green-300">
        When a query is made for the first time, the response stays "fresh" for 1 minute.
        Check in the Network tab.
      </h1>
      {Users}
    </div>
  );
}

export { FreshUserResponse };
