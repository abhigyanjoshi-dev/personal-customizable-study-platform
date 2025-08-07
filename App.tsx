import React from 'react';
import MissionControl from './components/MissionControl';
import Header from './components/Header';
import { FilmIcon } from './components/icons/FilmIcon';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block bg-brand-primary p-4 rounded-full mb-4">
            <FilmIcon className="w-12 h-12 text-brand-accent" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Personal Customizable Video Study Platform
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-300">
            Create engaging educational videos from a simple topic. Enter your idea, and let AI do the rest.
          </p>
        </div>
        <MissionControl />
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Designed by Abhigyan Joshi for educational and demonstrative purposes.</p>
      </footer>
    </div>
  );
};

export default App;