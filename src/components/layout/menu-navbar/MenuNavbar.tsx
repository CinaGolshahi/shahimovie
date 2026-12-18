import { NavLink } from "react-router-dom";

const MenuNavbar = () => {
  return (
    <ul className="hidden h-full items-center gap-2 py-1.5 text-sm md:flex">
      <NavLink
        to={"/movies"}
        className={({ isActive }) =>
          `navbar-item ${isActive ? "navbar-item_active" : ""}`
        }
      >
        Movies
      </NavLink>
      <NavLink
        to={"/shows"}
        className={({ isActive }) =>
          `navbar-item ${isActive ? "navbar-item_active" : ""}`
        }
      >
        Shows
      </NavLink>
      <NavLink
        to={"/artists"}
        className={({ isActive }) =>
          `navbar-item ${isActive ? "navbar-item_active" : ""}`
        }
      >
        Artists
      </NavLink>
    </ul>
  );
};

export default MenuNavbar;
