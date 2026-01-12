import React, { useState, useEffect } from "react";
import { matchPath, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import ArrowRightBracket from "../../../../components/Icons/ArrowRightBracket";
import DashboardIcon from "../../../../components/Icons/Dashboard";

const Header: React.FC = () => {
  const [isSticky, setIsSticky] = useState<boolean>(false);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();
  const match = matchPath("/details/:id", location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      // Logic to determine if the menu should be sticky
      if (window.pageYOffset > 107) {
        // Adjust 100 to your desired scroll threshold
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array ens

  return (
    <header
      className={`${isSticky ? "sticky-menu" : "normal-menu"} ${match ? "fixed" : ""} ${"app-header"}`}
    >
      <div className="app-header-inner">
        <div className="logo">
          <NavLink
            to={{ pathname: "/" }}
            className={({ isActive }) =>
              isActive ? "active-link" : "inactive-link"
            }
          >
            <img src="/img/logo.svg" alt="logo" />
          </NavLink>
        </div>
        <nav className="nav">
          <ul>
            <li>
              <NavLink
                to={{ pathname: "/about-us" }}
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
              >
                About us
              </NavLink>
            </li>
            <li>
              <NavLink
                to={{ pathname: "/marketplace" }}
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
              >
                MarketPlace
              </NavLink>
            </li>
            <li>
              <NavLink
                to={{ pathname: "/contact-us" }}
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
              >
                Contact us
              </NavLink>
            </li>
          </ul>
        </nav>
        <div className="sign">
          <ul>
            {!isAuthenticated ? (
              <>
                <li className="login">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "active-link" : "inactive-link"
                    }
                    to={{ pathname: "/login" }}
                  >
                    Login
                  </NavLink>
                </li>
                <li className="sign-up">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "active-link" : "inactive-link"
                    }
                    to={{ pathname: "/sign-up" }}
                  >
                    Sign up
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                <li className="my-dashboard">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "active-link" : "inactive-link"
                    }
                    to={{ pathname: "/dashboard" }}
                  >
                    <DashboardIcon width={16} height={16} color={"#332a9c"} />
                    <span>My dashboard</span>
                  </NavLink>
                </li>
                <li className="logout">
                  <button onClick={logout} className="btn-primary">
                    <ArrowRightBracket width={16} height={16} color={"#fff"} />
                    <span>Log out</span>
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
