import React from "react";
import { useNavigate, useRouteError } from "react-router-dom";

const Error = () => {
    const error = useRouteError();
    const navigate = useNavigate();
    return <div className="text-xl">An error occurred.
        <p>{error.message}</p>
        <button onClick={()=> navigate("/")}>Go to HomePage</button>
  </div>;

};

export default Error;
