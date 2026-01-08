import React from "react";

interface LoadingSpinnerProps {
  text: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  text,
}: LoadingSpinnerProps) => {
  return (
    <div className="loading-spinner">
      <div className="loader"></div>
      <p>{text}</p>
    </div>
  );
};

export default LoadingSpinner;
