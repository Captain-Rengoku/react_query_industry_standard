import { NavLink } from "react-router";
import React from "react";

interface NavButtonLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string; // optional extra classes
}

const NavButtonLink: React.FC<NavButtonLinkProps> = ({
  to,
  children,
  className = "",
}) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-4 py-2 rounded-lg font-semibold transition-colors flex items-center text-center
        ${
          isActive
            ? "bg-indigo-600 text-white"
            : "bg-gray-200 text-gray-900 hover:bg-gray-400"
        } 
        ${className}`
      }
    >
      {children}
    </NavLink>
  );
};

export default NavButtonLink;
