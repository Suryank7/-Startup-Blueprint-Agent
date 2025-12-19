import React from 'react';

export const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Mesh Gradient 1 */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-600/20 blur-[120px] animate-float" />
      
      {/* Mesh Gradient 2 */}
      <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] rounded-full bg-indigo-600/20 blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Mesh Gradient 3 */}
      <div className="absolute bottom-[-10%] left-[20%] w-[35%] h-[35%] rounded-full bg-blue-600/10 blur-[120px] animate-float" style={{ animationDelay: '4s' }} />
    </div>
  );
};
