import React, { type ReactNode } from "react";

interface BaseLayoutProps {
  children: ReactNode;
}

const LoginLayout: React.FC<BaseLayoutProps> = ({ children }) => {
  return (
    <div className="login-layout">
      <main>{children}</main>
    </div>
  );
};

export default LoginLayout;
