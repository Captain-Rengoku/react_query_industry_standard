import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import createUsersQueryOptions from "../queryOptions/createUsersQueryOptions";

function DataPrefetching() {
  // first import query Client hook
  const queryClient = useQueryClient();

  const [show, setShow] = useState(false);

  // to prefetch we do this
  const prefetch = () => {
    queryClient.prefetchQuery({
      ...createUsersQueryOptions(),
      staleTime: 1000 * 60, // 1 min cache freshness
    });
  };

  return (
    <div className="flex flex-col w-full gap-4">
      <p className="text-gray-400 text-lg sm:max-w-4xl mx-auto">
        This example demonstrates <strong>data prefetching</strong> in React
        Query. By hovering over the "Fetch Data" button, the query is prefetched
        and cached, so when you click the button to display the data, it loads
        instantly without waiting for a network request. The{" "}
        <code>staleTime</code> ensures that the prefetched data stays fresh for
        one minute.
      </p>
      <p className="text-yellow-400 text-lg sm:max-w-4xl mx-auto">Check the Network tab in inspect and refresh the page before hovering over the fetchData button to understand!</p>

      {show && <Card />}
      <button
        onClick={() => setShow((prev) => !prev)}
        className="rounded-lg text-black text-xl font-bold bg-indigo-500 hover:bg-indigo-600 p-2 hover:cursor-pointer w-42 mx-auto"
        // prefetch when hover over the button
        onMouseEnter={prefetch}
      >
        {show ? "Clear Screen" : "Fetch Data"}
      </button>
    </div>
  );
}

function Card() {
  // reads cache instantly if prefetched
  const { data } = useQuery({
    ...createUsersQueryOptions(),
    staleTime: 1000 * 60, // 1 min cache freshness
  });

  const Users = JSON.stringify(data);
  return (
    <div className="flex flex-col gap-4 p-4 m-4 bg-slate-900 rounded-lg">
      <h1 className="text-4xl text-indigo-300">
        Data Prefetching even before clicking the button to fetch. Check in
        Network Tab
      </h1>
      {Users}
    </div>
  );
}

export { DataPrefetching };
