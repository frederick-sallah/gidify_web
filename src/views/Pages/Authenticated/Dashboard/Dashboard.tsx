import React from "react";
import DashboardLayout from "../../../Layouts/Authenticated/DashboardLayout";

const DashboardPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="dashboard-page page-content">
        <h1>Dashboard</h1>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
