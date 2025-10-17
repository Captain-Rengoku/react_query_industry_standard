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
        `px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center
        ${
          isActive
            ? "bg-indigo-600 text-white"
            : "bg-indigo-300 text-gray-900 hover:bg-indigo-500"
        } 
        ${className}`
      }
    >
      {children}
    </NavLink>
  );
};

export default NavButtonLink;
