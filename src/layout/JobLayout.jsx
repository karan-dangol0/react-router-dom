import React from "react";
import { Outlet } from 'react-router-dom';


const JobLayout = () => {
    return <div className="text-xl flex flex-col items-center gap-10">
      <div>
          <h2>Job Openings</h2>
            <p>List of current job opening in our company</p>
      </div>
        <Outlet />
  </div>;
};

export default JobLayout;
