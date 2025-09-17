import React from "react";
import { useLoaderData } from "react-router-dom";
// import { useParams } from "react-router-dom";

const JobDetails = () => {
    // const { id } = useParams();
    const jobDetails = useLoaderData();

    return <div className="max-w-1/2 flex flex-col gap-5">
        <p><b>Job title: </b> {jobDetails.Title}</p>
        <p><b>Salary: </b> {jobDetails.salary}</p>
        <p><b>Job location: </b> {jobDetails.location}</p>
        <p><b>Job Description: </b> {jobDetails.description}</p>
        <button className="bg-black text-white py-3 px-4 rounded-3xl">Apply now</button>
  </div>;
};

export default JobDetails;

export const jobDetailsLoader = async ({params}) => {
    const { id } = params;
    const res = await fetch(`https://68ca7083430c4476c3497c48.mockapi.io/jobs/${id}`);
    if (!res.ok) {
        throw Error("Could not find the job details!");
    }
    return res.json();
}