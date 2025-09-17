
import React from 'react';
import { Search } from 'lucide-react';

const SystemsHeader: React.FC = () => {
  return (
    <div className="flex flex-col space-y-1 md:space-y-0 md:flex-row md:justify-between md:items-center p-6 bg-white animate-fade-in">
      <h2 className="text-xl font-semibold text-gray-600">Systems</h2>
    </div>
  );
};
export default SystemsHeader;
