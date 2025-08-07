import React from 'react';
import { GeneratedImage } from '../types';
import VideoPlayer from './VideoPlayer';

interface GeneratedContentDisplayProps {
  images: GeneratedImage[];
  topic: string;
  language: string;
  audioOnly?: boolean;
}

const GeneratedContentDisplay: React.FC<GeneratedContentDisplayProps> = ({ images, topic, language, audioOnly = false }) => {
  if (!images || images.length === 0) {
    return (
        <div className="bg-gray-900 rounded-lg border border-gray-700 p-8 text-center text-gray-400">
            No content available to display. There might have been an issue during generation.
        </div>
    );
  }
  
  return <VideoPlayer scenes={images} topic={topic} language={language} audioOnly={audioOnly} />;
};

export default GeneratedContentDisplay;