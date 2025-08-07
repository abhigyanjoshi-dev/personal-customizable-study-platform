import React from 'react';

export const LocalBackendWarning: React.FC = () => {
  return (
    <div className="bg-yellow-900/30 border border-yellow-500 text-yellow-300 px-4 py-3 rounded-lg relative mb-8" role="alert">
      <strong className="font-bold">Architecture Change: </strong>
      <span className="block sm:inline">This app now uses a local open-source AI backend. You must run a compatible server to handle script and image generation. The API calls now point to local endpoints like <code>/api/script</code>.</span>
    </div>
  );
};
