import React from "react";
import "./App.scss";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./views/Pages/UnAuthenticated/Home";
import NotFound from "./views/Pages/UnAuthenticated/NotFound";
import LoginPage from "./views/Pages/UnAuthenticated/Login";
import SignUpPage from "./views/Pages/UnAuthenticated/SignUp";
import AboutUsPage from "./views/Pages/UnAuthenticated/AboutUs";
import MarketPlacePage from "./views/Pages/UnAuthenticated/MarketPlace";
import ForgotPasswordPage from "./views/Pages/UnAuthenticated/ForgotPassword";
import PropertyDetailsPage from "./views/Pages/UnAuthenticated/PropretyDetails";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/marketplace" element={<MarketPlacePage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/details/:id" element={<PropertyDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
