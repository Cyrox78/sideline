import "./Home.css";

import { TrendingUp, Wallet, Star, Cross, Users, Triangle } from "lucide-react";

import OverviewCard from "../../components/Home/OverviewCard";

const Home = () => {
  const overviewData = [
    {
      icon: TrendingUp,
      label: "Gesamtmarktwert",
      value: "142.8M €",
      color: "green" as const,
    },
    {
      icon: Wallet,
      label: "Transferbudget",
      value: "8.5M €",
      color: "green" as const,
    },
    { icon: Star, label: "Ø Note", value: "6.94", color: "yellow" as const },
    {
      icon: Cross,
      label: "Verletzte Spieler",
      value: "2",
      color: "red" as const,
    },
    { icon: Users, label: "Kadergröße", value: "26", color: "blue" as const },
  ];

  return (
    <div className="home">
      <div className="home-heading">
        <h1>Übersicht</h1>
        <p>Saison 2026/27</p>
      </div>
      <div className="home-overview-container">
        {overviewData.map((card) => (
          <OverviewCard
            key={card.label}
            icon={card.icon}
            label={card.label}
            value={card.value}
            color={card.color}
          />
        ))}
      </div>
      <div className="home-development-and-top-player-section">
        <div className="market-value-evolution-card">
          <div className="market-value-evolution-card-header">
            <div className="market-value-evolution-card-header-left">
              <h2>Marktwert-Entwicklung</h2>
            </div>
            <div className="market-value-evolution-card-header-right">
              <p className="market-value">142.8M €</p>
              <p className="market-value-percent">▲ 6.4%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
