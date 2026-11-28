import React from "react";
import { StatCard } from "./StatCard";
import { getDashboardCards } from "../constants/dashboardCards";
export const StatsCards = ({ stats }) => {
    const cards = getDashboardCards(stats);
    return (<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card, idx) => (<StatCard key={card.label} {...card} delay={idx * 0.08}/>))}
    </div>);
};
