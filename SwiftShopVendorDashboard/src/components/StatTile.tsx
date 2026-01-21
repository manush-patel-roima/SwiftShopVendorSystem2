import React from 'react';
import {type StatTileProps } from '../types';

const StatTile: React.FC<StatTileProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-white p-4 shadow-lg rounded-lg flex items-center">
      <div className="text-gray-500 mr-4">{icon}</div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
};

export default StatTile;
