import React from "react";
import { NavLink } from "react-router-dom";
import BadgeCheck from "../../../../components/Icons/BadgeCheck";
import NotificationIcon from "../../../../components/Icons/Notifications";
import UserIcon from "../../../../components/Icons/User";
import { Divider, Menu, MenuItem } from "@mui/material";
import ChevronDown from "../../../../components/Icons/ChevronDown";
import ArrowRightBracket from "../../../../components/Icons/ArrowRightBracket";
import SettingsIcon from "../../../../components/Icons/SettingsIcon";
import { useAuth } from "../../../../context/AuthContext";
import { useLocation } from "react-router-dom";
import DashboardIcon from "../../../../components/Icons/Dashboard";

const DashboardHeader = () => {
  const { logout } = useAuth();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const getPathName = (path: any) => {
    let message: string;
    switch (path) {
      case "/dashboard":
        message = "";
        break;
      case "/dashboard/my-shares":
        message = "My shares";
        break;
      case "/dashboard/profile":
        message = "Profile";
        break;
      case "/dashboard/favorites":
        message = "Favorites";
        break;
      case "/dashboard/marketplace":
        message = "Marketplace";
        break;
      case "/dashboard/settings":
        message = "Settings";
        break;
      case "/dashboard/notifications":
        message = "Notifications";
        break;
      default:
        message = "Unknown link";
        break;
    }
    return message;
  };

  return (
    <div className="dashboard-header">
      <div className="dashboard-header-left">
        <ul>
          <li>
            <NavLink to="/dashboard">
              <DashboardIcon width={14} height={14} color="#6B6B6B" />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>{getPathName(location.pathname)}</li>
        </ul>
      </div>
      <div className="dashboard-header-right">
        <NavLink className="notifications" to="/dashboard/notifications">
          <NotificationIcon width={20} height={20} color="#6B6B6B" />
        </NavLink>
        <div className="user" onClick={handleClick}>
          <div className="user-image">
            <img src="/img/avatar3.jpg" alt="username" />
          </div>
          <div className="user-name">
            <ul>
              <li>Username</li>
              <li className="status">
                <BadgeCheck width={12} height={12} color="green" />
                <span>Vérifié</span>
              </li>
            </ul>
          </div>
          <span className="user-icon">
            <ChevronDown width={12} height={12} color="#6B6B6B" />
          </span>
        </div>
        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          className="user-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          slotProps={{
            paper: {
              elevation: 0,
              sx: {
                overflow: "visible",
                mt: 1.5,
                "& .MuiAvatar-root": {
                  width: 32,
                  height: 32,
                  ml: -0.5,
                  mr: 1,
                },
                "&::before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
              },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem onClick={handleClose}>
            <NavLink
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
              to="/dashboard/profile"
            >
              <span className="icon">
                <UserIcon width={16} height={16} color="#6B6B6B" />
              </span>
              <span className="text">Profile</span>
            </NavLink>
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => {
              (logout(), handleClose());
            }}
          >
            <button>
              <ArrowRightBracket width={16} height={16} color="#6B6B6B" />
              <span>Logout</span>
            </button>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleClose}>
            <NavLink to="/dashboard/settings">
              <SettingsIcon width={16} height={16} color="#6B6B6B" />
              <span>Settings</span>
            </NavLink>
          </MenuItem>
        </Menu>
      </div>
    </div>
  );
};

export default DashboardHeader;
