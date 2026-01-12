import React, { type ReactNode } from "react";
import DashboardSidebar from "./partials/DashboardSidebar";
import DashboardHeader from "./partials/Dashboardheader";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="dashboard-container">
      <DashboardSidebar />
      <div className="dashboard-container-main">
        <DashboardHeader />
        <main>{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
