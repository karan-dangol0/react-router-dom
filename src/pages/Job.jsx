import React from "react";
import { Link, useLoaderData } from "react-router-dom";

const Job = () => {
  const jobsData = useLoaderData();
  return (
    <div className="flex px-10 gap-3 ">
      {jobsData.map((job) => (
        <Link to={job.id.toString()} key={job.id} className="bg-gray-200 p-3">
          <h4 className="font-bold">{job.Title}</h4>
          <p>{job.location}</p>
        </Link>
      ))}
    </div>
  );
};

export default Job;

export const jobsLoader = async () => {
  const res = await fetch("https://68ca7083430c4476c3497c48.mockapi.io/jobs");
  if (!res.ok) {
    throw Error("Could not find job lists!");
  }
  return res.json();
};
