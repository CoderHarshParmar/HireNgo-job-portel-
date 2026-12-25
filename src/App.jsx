
import { BrowserRouter, Routes, Route } from "react-router-dom";

import JobListing from "./pages/JobListing";
import JobDetails from "./pages/JobDetails";
import About from "./pages/About";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<JobListing />} />

        <Route path="/jobs/:id" element={<JobDetails />} />

        <Route path="/about" element={<About />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
