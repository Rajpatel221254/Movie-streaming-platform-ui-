import { NavLink } from "react-router-dom";

const navItemClass = ({ isActive }) =>
  `flex gap-3 items-center text-md font-semibold transition
   ${isActive ? "text-white" : "text-[#555] hover:text-white"}`;

const Navbarlaptop = () => {
  return (
    <div className="fixed left-[-50%] lg:left-0 top-0 h-[98%] m-2 w-[20%] bg-[#161323] rounded-xl px-4 py-5 text-white">
      
      {/* Logo */}
      <div className="flex gap-3 items-center mb-8">
        <i className="ri-bilibili-line bg-[#9D7EC5] px-3 py-2 rounded"></i>
        <h1 className="text-2xl font-semibold">Vidhub</h1>
      </div>

      <div className="px-3 flex flex-col gap-6">

        {/* MAIN */}
        <div className="flex flex-col gap-5">
          <NavLink to="/" className={navItemClass}>
            <i className="ri-home-fill text-xl"></i>
            Home
          </NavLink>

          <NavLink to="/explore" className={navItemClass}>
            <i className="ri-compass-line text-xl"></i>
            Explore
          </NavLink>

          <NavLink to="/genres" className={navItemClass}>
            <i className="ri-stack-line text-xl"></i>
            Genres
          </NavLink>

          <NavLink to="/favourites" className={navItemClass}>
            <i className="ri-heart-line text-xl"></i>
            Favourites
          </NavLink>
        </div>

        <div className="border border-[#333]" />

        {/* LIBRARY */}
        <div className="flex flex-col gap-5">
          <NavLink to="/continue" className={navItemClass}>
            <i className="ri-play-fill"></i>
            Continue Watching
          </NavLink>

          <NavLink to="/collections" className={navItemClass}>
            <i className="ri-folder-open-line"></i>
            My Collections
          </NavLink>

          <NavLink to="/downloads" className={navItemClass}>
            <i className="ri-download-2-line"></i>
            Downloads
          </NavLink>
        </div>

        <div className="border border-[#333]" />

        {/* SETTINGS */}
        <div className="flex flex-col gap-5">
          <NavLink to="/settings" className={navItemClass}>
            <i className="ri-settings-2-line"></i>
            Settings
          </NavLink>

          <NavLink to="/logout" className={navItemClass}>
            <i className="ri-logout-box-r-line"></i>
            Logout
          </NavLink>
        </div>

      </div>
    </div>
  );
};

export default Navbarlaptop;
