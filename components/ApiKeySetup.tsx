import React, { useState } from 'react';

interface ApiKeySetupProps {
  onApiKeySubmit: (apiKey: string) => void;
}

const ApiKeySetup: React.FC<ApiKeySetupProps> = ({ onApiKeySubmit }) => {
  const [key, setKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key.trim()) {
      onApiKeySubmit(key.trim());
    }
  };

  return (
    <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl animate-fade-in text-center">
      <h2 className="text-2xl font-bold text-white mb-4">Enter Your Google AI API Key</h2>
      <p className="text-gray-400 mb-6 max-w-md mx-auto">
        To use this application, please provide your Google AI API key. Your key will be stored in your browser's local storage and will not be sent anywhere else.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto">
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter your API key"
          className="flex-grow px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none text-white"
          aria-label="Google AI API Key"
        />
        <button
          type="submit"
          className="bg-brand-secondary hover:bg-brand-accent text-brand-primary font-bold py-2 px-6 rounded-md transition duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
          disabled={!key.trim()}
        >
          Save & Start
        </button>
      </form>
       <p className="text-xs text-gray-500 mt-4">
        You can get a key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:underline">Google AI Studio</a>.
      </p>
    </div>
  );
};

export default ApiKeySetup;
