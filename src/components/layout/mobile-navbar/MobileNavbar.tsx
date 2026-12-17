import { Clapperboard, Home, Tv, Users2 } from "lucide-react";
import { NavLink } from "react-router-dom";

const MobileNavbar = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center px-2 pb-2 sm:hidden">
      <nav className="flex w-full items-center justify-between gap-1 rounded-full bg-gray-900/50 p-1 outline outline-gray-50/10 backdrop-blur-lg">
        <NavLink
          end
          to={"/"}
          className={({ isActive }) =>
            `mobile-navbar-item ${isActive ? "mobile-navbar-item_active" : ""}`
          }
        >
          <>
            <Home />
            <span>Home</span>
          </>
        </NavLink>
        <NavLink
          to={"/movies"}
          className={({ isActive }) =>
            `mobile-navbar-item ${isActive ? "mobile-navbar-item_active" : ""}`
          }
        >
          <>
            <Clapperboard />
            <span>Movies</span>
          </>
        </NavLink>
        <NavLink
          to={"/shows"}
          className={({ isActive }) =>
            `mobile-navbar-item ${isActive ? "mobile-navbar-item_active" : ""}`
          }
        >
          <>
            <Tv />
            <span>Shows</span>
          </>
        </NavLink>
        <NavLink
          to={"/artists"}
          className={({ isActive }) =>
            `mobile-navbar-item ${isActive ? "mobile-navbar-item_active" : ""}`
          }
        >
          <>
            <Users2 />
            <span>Artists</span>
          </>
        </NavLink>
      </nav>
    </div>
  );
};

export default MobileNavbar;
