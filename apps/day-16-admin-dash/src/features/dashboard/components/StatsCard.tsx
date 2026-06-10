import React from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  trend: string;
}

export const StatsCard = ({ title, value, trend }: StatsCardProps) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <p className="text-sm text-gray-500 uppercase">{title}</p>
    <h3 className="text-3xl font-bold mt-2">{value}</h3>
    <span className="text-green-500 text-sm font-medium">{trend}</span>
  </div>
);