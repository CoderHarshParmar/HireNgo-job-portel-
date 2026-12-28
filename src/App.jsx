import { BrowserRouter, Routes, Route } from "react-router-dom";

import JobListing from "./pages/JobListing";
import JobDetails from "./pages/JobDetails";
import About from "./pages/About";
import InternshipListing from "./pages/InternshipListing";
import Fellowship from "./pages/Fellowship";
import NGODirectory from "./pages/NGODirectory";
import NGOProfile from "./pages/NGOProfile";
import ContactUs from "./pages/ContactUs";
import FAQ from "./pages/FAQ";
import { ClickRippleProvider, ScrollToTop } from "./components/ClickRipple";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <ClickRippleProvider />
      <ScrollToTop />
      <Routes>
        {/* Week 1 Pages */}
        <Route path="/" element={<JobListing />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/about" element={<About />} />

        {/* Week 2 Pages */}
        <Route path="/internships" element={<InternshipListing />} />
        <Route path="/fellowships" element={<Fellowship />} />
        <Route path="/ngos" element={<NGODirectory />} />
        <Route path="/ngos/:id" element={<NGOProfile />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
