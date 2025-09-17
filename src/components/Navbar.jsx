import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Biohazard } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
    return <div className="flex items-center justify-between p-5">
      <Biohazard className="size-20" />
      <ul className="flex gap-20 bg-gray-200 p-4 px-7 rounded-3xl text-gray-700">
        <NavLink to="/about"><li>About</li></NavLink>
        <NavLink to="/projects"><li>Projects</li></NavLink>
        <NavLink to="/Contact"><li>Contact</li></NavLink>
        <NavLink to="/jobs"><li>Jobs</li></NavLink>
      </ul>

      <button  className="bg-gray-300 text-gray-700 py-4 px-3 rounded-3xl" onClick={()=> navigate("/", {replace: true})}>Get Started</button>
  </div>;
};

export default Navbar;
