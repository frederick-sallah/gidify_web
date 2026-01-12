import { NavLink } from "react-router-dom";
import SidebarIcon from "../../../../components/Icons/SidebarIcon";
import DashboardIcon from "../../../../components/Icons/Dashboard";
import SharesIcon from "../../../../components/Icons/Shares";
import HeartOutline from "../../../../components/Icons/HeartOutline";
import NotificationIcon from "../../../../components/Icons/Notifications";
import HomeIcon from "../../../../components/Icons/HomeIcon";

const DashboardSidebar = () => {
  return (
    <div className="dashboard-container-sidebar">
      <div className="logo">
        <div className="logo-left">
          <img src="/img/logo-blue.svg" alt="logo" />
        </div>
        <div className="logo-right">
          <button>
            <SidebarIcon width={24} height={24} color="#6B6B6B" />
          </button>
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
              <span className="icon">
                <DashboardIcon width={16} height={16} color="#6B6B6B" />
              </span>
              <span className="text">Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
              to="/dashboard/my-shares"
            >
              <span className="icon">
                <SharesIcon width={16} height={16} color="#6B6B6B" />
              </span>
              <span className="text">My shares</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
              to="/dashboard/favorites"
            >
              <span className="icon">
                <HeartOutline width={16} height={16} color="#6B6B6B" />
              </span>
              <span className="text">Favorites</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
              to="/dashboard/marketplace"
            >
              <span className="icon">
                <NotificationIcon width={16} height={16} color="#6B6B6B" />
              </span>
              <span className="text">Marketplace</span>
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
  );
};

export default DashboardSidebar;
