import React from "react";
import {
  Link,
  NavLink,
  Routes,
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import RootLayout from "./layout/RootLayout";
import ContactLayout from "./layout/ContactLayout";
import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";
import NotFound from "./components/NotFound";
import { jobsLoader } from "./pages/Job";
import Jobs from "./pages/Job";
import JobLayout from "./layout/JobLayout";
import JobDetails, { jobDetailsLoader } from "./components/JobDetails";
import Error from "./components/Error";

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        {/* <Route path="contact" element={<Contact/>} /> */}

        <Route path="contact" element={<ContactLayout />}>
          <Route path="info" element={<ContactInfo />} />
          <Route path="form" element={<ContactForm />} />
        </Route>
        <Route path="projects" element={<Projects />} />
        <Route path="jobs" element={<JobLayout />} errorElement={<Error />}>
          <Route index element={<Jobs />} loader={jobsLoader} />
          <Route path=":id" element={<JobDetails />} loader={jobDetailsLoader} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    )
  );

  return (
    <>
      {/*<div className="min-h-screen flex flex-col">
   <Navbar />
      <div className="text-9xl flex items-center flex-1 justify-center h-3/4 ">
 <Routes>
        <Route path={"/"} element={<Home/>} />
        <Route path={"/about"} element={<About/>} />
        <Route path={"/contact"} element={<Contact/>} />
        <Route path={"/projects"} element={<Projects/>} />
        </Routes>~/
      </div>
    </div>*/}

      <RouterProvider router={router} />
    </>
  );
};
export default App;
