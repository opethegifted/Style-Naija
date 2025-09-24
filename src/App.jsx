import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./pages/Hero";
import Body from "./pages/Body";
import Auth from "./pages/Auth";
import Chatbox from "./pages/Chatbot";
import Library from "./pages/Library";
import Blog from "./pages/Blog";
import "./App.css";

export default function App() {
  const location = useLocation();

  // ✅ Hide navbar on login, signup, and library
  const hideNavbar = ["/login", "/signup", "/library"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <Body />
            </>
          }
        />
        <Route path="/chatbox" element={<Chatbox />} />
        <Route path="/library" element={<Library />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/signup" element={<Auth />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </>
  );
}
