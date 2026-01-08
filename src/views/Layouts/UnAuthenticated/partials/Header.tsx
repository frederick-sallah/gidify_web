import React, { useState, useEffect } from "react";
import { matchPath, NavLink, useLocation } from "react-router-dom";

const Header: React.FC = () => {
  const [isSticky, setIsSticky] = useState<boolean>(false);
  const location = useLocation();
  //const { pathname } = location;
  const match = matchPath("/details/:id", location.pathname);

  //console.log(pathname);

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
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
