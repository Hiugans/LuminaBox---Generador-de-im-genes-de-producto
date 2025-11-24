import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-4">
    <div className="relative w-16 h-16">
      <div className="absolute top-0 left-0 w-full h-full border-4 border-emerald-200 rounded-full opacity-25"></div>
      <div className="absolute top-0 left-0 w-full h-full border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
    </div>
    <p className="text-emerald-700 font-medium animate-pulse">Designing your studio shot...</p>
  </div>
);
