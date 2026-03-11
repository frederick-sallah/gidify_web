import React from "react";
import BadgeCheck from "../components/Icons/BadgeCheck";
import BadgeExclamation from "../components/Icons/BadgeExclamation";
import BadgeSuspended from "../components/Icons/BadgeSuspended";
import BadgeClose from "../components/Icons/BadgeClose";

type Status = "REGISTERED" | "UPGRADED" | "ACTIVATED" | "SUSPENDED";

interface Props {
  statusText: any;
}

const StatusComponent: React.FC<Props> = ({ statusText }: Props) => {
  const statusShow = (currentStatus: Status) => {
    switch (currentStatus) {
      case "REGISTERED":
        return (
          <span className="badge registered">
            <BadgeClose width={16} height={16} color="#dc2528" />
            <span>Registered</span>
          </span>
        );
      case "UPGRADED":
        return (
          <span className="badge upgraded">
            <BadgeExclamation width={16} height={16} color="#e39681" />
            <span>Pending</span>
          </span>
        );
      case "ACTIVATED":
        return (
          <span className="badge active">
            <BadgeCheck width={14} height={14} color="#029263" />
            <span>Active</span>
          </span>
        );
      case "SUSPENDED":
        return (
          <span className="badge suspended">
            <BadgeSuspended width={14} height={14} color="#bc0f3a" />
            <span>Suspended</span>
          </span>
        );
    }
  };
  return <>{statusShow(statusText)}</>;
};

export default StatusComponent;
