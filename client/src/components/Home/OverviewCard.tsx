import "./OverviewCard.css";

import { type LucideIcon } from "lucide-react";

export interface OverviewCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  color: "green" | "yellow" | "red" | "blue";
}

const OverviewCard = ({
  icon: Icon,
  label,
  value,
  color,
}: OverviewCardProps) => {
  return (
    <div className="home-overview-container-item">
      <div className={`home-overview-container-logo-box overview-box-${color}`}>
        <Icon />
      </div>
      <div className="home-overview-container-text-box">
        <p className="home-overview-container-label">{label}</p>
        <p className="home-overview-container-value">{value}</p>
      </div>
    </div>
  );
};

export default OverviewCard;
