import { NavLink } from "react-router-dom";
import SidebarIcon from "../../../../components/Icons/SidebarIcon";
import DashboardIcon from "../../../../components/Icons/Dashboard";
import SharesIcon from "../../../../components/Icons/Shares";
import HeartOutline from "../../../../components/Icons/HeartOutline";
import NotificationIcon from "../../../../components/Icons/Notifications";
import HomeIcon from "../../../../components/Icons/HomeIcon";
import UsersIcon from "../../../../components/Icons/Users";
import MarketPlaceIcon from "../../../../components/Icons/MarketPlace";

const DashboardSidebar = () => {
  return (
    <>
      <div className="sidebar-collapse">
        <button type="button">
          <SidebarIcon width={18} height={18} color="#6B6B6B" />
        </button>
      </div>
      <div className="dashboard-container-sidebar">
        <div className="logo">
          <div className="logo-left">
            <img src="/img/logo-blue.svg" alt="logo" />
          </div>
        </div>
        <div className="menu">
          <ul>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
                to="/dashboard"
                end
              >
                <span className="text">Dashboard</span>
                <span className="icon">
                  <DashboardIcon width={18} height={18} color="#6B6B6B" />
                </span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
                to="/dashboard/my-shares"
              >
                <span className="text">My shares</span>
                <span className="icon">
                  <SharesIcon width={18} height={18} color="#6B6B6B" />
                </span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
                to="/dashboard/favorites"
              >
                <span className="text">Favorites</span>
                <span className="icon">
                  <HeartOutline width={18} height={18} color="#6B6B6B" />
                </span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
                to="/dashboard/marketplace"
              >
                <span className="text">Marketplace</span>
                <span className="icon">
                  <MarketPlaceIcon width={18} height={18} color="#6B6B6B" />
                </span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
                to="/dashboard/users"
              >
                <span className="text">Users</span>
                <span className="icon">
                  <UsersIcon width={26} height={22} color="#6B6B6B" />
                </span>
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="home">
          <NavLink className="btn-primary" to="/">
            <HomeIcon width={20} height={20} color={"#00ff83"} />
            <span>Home</span>
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default DashboardSidebar;
