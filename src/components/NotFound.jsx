import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();
    return <div className="text-xl">
      <h2>404 | Page not found</h2>
        <button className="bg-gray-200 px-5 py-3 rounded-2xl mt-5" onClick={()=> navigate("/")}>Go to HomePage</button>
  </div>;
};

export default NotFound;
