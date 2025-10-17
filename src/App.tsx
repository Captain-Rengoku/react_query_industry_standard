import { Routes, Route, Navigate } from "react-router";
import NormalUpdate from "./components/NormalUpdate";
import Navbar from "./components/Navbar";
import { FreshUserResponse, StaleUserResponse } from "./components/StaleFreshUserResponse";
import { InfiniteQuering } from "./components/InfiniteQuering";
import { DataPrefetching } from "./components/DataPrefetching";
import InfinitePostsLoadMore from "./components/InfinitePostsLoadMore";
import VirtualScrolling from "./components/VirtualScrolling";
import OptimisticUpdate from "./components/OptimisticUpdate";

const App = () => {
  return (
    <div className="flex flex-col items-center border-x-2 border-gray-500 h-full max-w-6xl">
      <Navbar/>
      <Routes>
        {/* Auto redirect home route to /normalupdate */}
        <Route path="/" element={<Navigate to="/staleuserresponse" replace />} />
        <Route path="/staleuserresponse" element={<StaleUserResponse />} />
        <Route path="/freshuserresponse" element={<FreshUserResponse />} />
        <Route path="/infinitequering" element={<InfiniteQuering />} />
        <Route path="/dataprefetching" element={<DataPrefetching />} />
        <Route path="/infinitepostsloadmore" element={<InfinitePostsLoadMore />} />
        <Route path="/virtualscrolling" element={<VirtualScrolling />} />
        <Route path="/normalupdate" element={<NormalUpdate />} />
        <Route path="/optimisticupdate" element={<OptimisticUpdate />} />
      </Routes>
    </div>
  );
};

export default App;
