import React from 'react';
import * as Icons from 'lucide-react';

const LoadingIndicator = () => {
  const Icon = Icons?.Loader || Icons?.HelpCircle;
  return (
    <div className="flex items-center justify-center h-full">
      <Icon className="animate-spin text-blue-500" size={48} />
    </div>
  );
};

export default LoadingIndicator;