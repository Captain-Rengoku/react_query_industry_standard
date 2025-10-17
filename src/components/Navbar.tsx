import NavButtonLink from "./NavButtonUI";

const Navbar = () => {
  return (
    <div className="flex w-full justify-between gap-4 bg-gray-900 p-4 text-indigo-400 mb-8">
      {/* <NavButtonLink to="/" className="text-4xl bg-gray-900 hover:bg-gray-700 border-2 hover:border-indigo-300">🏠</NavButtonLink> */}
      <div className="grid grid-cols-5 gap-4">
        <NavButtonLink to="/staleuserresponse">Stale User Response</NavButtonLink>
        <NavButtonLink to="/freshuserresponse">Fresh User Response</NavButtonLink>
        <NavButtonLink to="/infinitequering">Infinite Quering</NavButtonLink>
        <NavButtonLink to="/dataprefetching">Data Prefetching</NavButtonLink>
        <NavButtonLink to="/infinitepostsloadmore">Infinite Posts LoadMore</NavButtonLink>
        <NavButtonLink to="/virtualscrolling">Virtual Scrolling</NavButtonLink>
        <NavButtonLink to="/normalupdate">Normal Update</NavButtonLink>
        <NavButtonLink to="/optimisticupdate">Optimistic Update</NavButtonLink>
      </div>
    </div>
  );
};

export default Navbar;
