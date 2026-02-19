import React from "react";

interface CardProps {
  title: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 shadow-md w-72">
      <h2 className="font-bold text-lg mb-2">{title}</h2>
      <div>{children}</div>
    </div>
  );
};


