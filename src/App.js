
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

// Pages
import Landing from "./pages/landing";
import Home from "./pages/home";
import About from "./pages/about";
import TourPackage from "./pages/Tourpackage";
import Book from "./pages/book";
import ContactUs from "./pages/contactUs";
import Enquiry from "./pages/enquiry";
import Login from "./pages/login";
import Register from "./pages/register";
import PrivacyPolicy from "./pages/privatepolicy";
import TermsOfUse from "./pages/termofuse";

// CSS
import "./App.css";

function AppContent() {
  const location = useLocation();

  // Landing page has its own navigation bar
  const hideNavbar = ["/", "/login", "/register"].includes(
    location.pathname
  );

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Landing Page */}
<Route path="/" element={<Landing />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/packages" element={<TourPackage />} />
        <Route path="/book" element={<Book />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/enquiry" element={<Enquiry />} />

        {/* Legal Pages */}
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfUse />} />

        {/* Unknown URL */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
