import React from "react";
import "./App.scss";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Provider } from "react-redux";
import { store, persistor } from "./store/store";
import { PersistGate } from "redux-persist/integration/react";
import HomePage from "./views/Pages/UnAuthenticated/Home";
import NotFound from "./views/Pages/UnAuthenticated/NotFound";
import LoginPage from "./views/Pages/UnAuthenticated/Login";
import SignUpPage from "./views/Pages/UnAuthenticated/SignUp";
import AboutUsPage from "./views/Pages/UnAuthenticated/AboutUs";
import MarketPlacePage from "./views/Pages/UnAuthenticated/MarketPlace";
import ForgotPasswordPage from "./views/Pages/UnAuthenticated/ForgotPassword";
import PropertyDetailsPage from "./views/Pages/UnAuthenticated/PropretyDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardPage from "./views/Pages/Authenticated/Dashboard/Dashboard";
import ProfilePage from "./views/Pages/Authenticated/Dashboard/Profile";
import FavoritesPage from "./views/Pages/Authenticated/Dashboard/Favorites";
import MySharesPage from "./views/Pages/Authenticated/Dashboard/MyShares";
import DashboardMaketPlacePage from "./views/Pages/Authenticated/Dashboard/MarketPlace";
import UsersPage from "./views/Pages/Authenticated/Dashboard/Users";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Router>
          <AuthProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/marketplace" element={<MarketPlacePage />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/details/:id" element={<PropertyDetailsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/sign-up" element={<SignUpPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="*" element={<NotFound />} />
              {/* Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/dashboard/profile" element={<ProfilePage />} />
                <Route path="/dashboard/my-shares" element={<MySharesPage />} />
                <Route
                  path="/dashboard/favorites"
                  element={<FavoritesPage />}
                />
                <Route
                  path="/dashboard/marketplace"
                  element={<DashboardMaketPlacePage />}
                />
                <Route path="/dashboard/users" element={<UsersPage />} />
              </Route>
            </Routes>
          </AuthProvider>
        </Router>
      </PersistGate>
    </Provider>
  );
};

export default App;
