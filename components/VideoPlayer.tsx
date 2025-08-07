import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GeneratedImage } from '../types';
import { PlayIcon } from './icons/PlayIcon';
import { PauseIcon } from './icons/PauseIcon';
import { NextIcon } from './icons/NextIcon';
import { PreviousIcon } from './icons/PreviousIcon';

interface VideoPlayerProps {
  scenes: GeneratedImage[];
  topic: string;
  language: string;
  audioOnly?: boolean;
}

const getAnimationClass = (movement: string | undefined): string => {
    if (!movement) return '';
    const move = movement.toLowerCase();
    if (move.includes('zoom in')) return 'animate-zoom-in';
    if (move.includes('zoom out')) return 'animate-zoom-out';
    if (move.includes('pan left')) return 'animate-pan-left';
    if (move.includes('pan right')) return 'animate-pan-right';
    return ''; // for 'static shot'
};


const VideoPlayer: React.FC<VideoPlayerProps> = ({ scenes, topic, language, audioOnly = false }) => {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTTSSupported, setIsTTSSupported] = useState(false);
  const [currentImageError, setCurrentImageError] = useState(false);
  
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const advanceScene = useCallback(() => {
    setCurrentSceneIndex(prevIndex => {
      if (prevIndex < scenes.length - 1) {
        return prevIndex + 1;
      } else {
        setIsPlaying(false);
        return 0; // Reset to beginning
      }
    });
  }, [scenes.length]);

  // One-time setup for speech synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsTTSSupported(true);
      const utterance = new SpeechSynthesisUtterance();
      utterance.lang = language;
      utterance.rate = 1;
      utterance.onend = () => {
        advanceScene();
      };
      utteranceRef.current = utterance;

      // Ensure we stop speaking when component unmounts
      return () => {
        if(timeoutRef.current) clearTimeout(timeoutRef.current);
        window.speechSynthesis.cancel();
      };
    } else {
        setIsTTSSupported(false);
    }
  }, [advanceScene, language]);

  // Main effect for controlling playback
  useEffect(() => {
    // Cleanup any running timers from previous renders
    if(timeoutRef.current) clearTimeout(timeoutRef.current);

    if (isPlaying && isTTSSupported && utteranceRef.current && scenes[currentSceneIndex]) {
      const currentNarration = scenes[currentSceneIndex].narration;
      window.speechSynthesis.cancel(); // Always cancel previous before starting new

      if (currentNarration && currentNarration.trim().length > 0) {
        utteranceRef.current.text = currentNarration;
        window.speechSynthesis.speak(utteranceRef.current);
      } else {
        // If there's no narration, wait 2 seconds then advance
        timeoutRef.current = window.setTimeout(() => {
          advanceScene();
        }, 2000);
      }
    } else {
      window.speechSynthesis.cancel();
    }
    
    return () => {
        if(timeoutRef.current) clearTimeout(timeoutRef.current);
    }

  }, [isPlaying, currentSceneIndex, scenes, isTTSSupported, advanceScene]);

  useEffect(() => {
    setCurrentImageError(false);
  }, [currentSceneIndex]);

  const handlePlayPause = () => {
    // If paused at the end, restart from the beginning when playing again
    if (!isPlaying && currentSceneIndex === scenes.length - 1 && !window.speechSynthesis.speaking) {
      setCurrentSceneIndex(0);
    }
    setIsPlaying(prev => !prev);
  };
  
  const handleNext = () => {
    setIsPlaying(false); // Stop playback on manual navigation
    setCurrentSceneIndex(prev => Math.min(prev + 1, scenes.length - 1));
  };
  
  const handlePrev = () => {
    setIsPlaying(false); // Stop playback on manual navigation
    setCurrentSceneIndex(prev => Math.max(prev - 1, 0));
  };

  const currentScene = scenes[currentSceneIndex];
  if (!scenes || scenes.length === 0) {
    return (
        <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden shadow-2xl animate-fade-in p-8 text-center text-gray-400">
            No scenes available to display.
        </div>
    );
  }
  
  if (!currentScene) return null;

  const showFallback = !currentScene.imageUrl || currentImageError;
  const animationClass = audioOnly ? '' : getAnimationClass(currentScene.camera_movement);

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden shadow-2xl animate-fade-in">
      <div className="relative aspect-video bg-black overflow-hidden">
        {!audioOnly && (
            <img
            key={`${currentScene.scene}-${currentSceneIndex}`}
            src={currentScene.imageUrl}
            alt={currentScene.visuals}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${showFallback ? 'opacity-0' : 'opacity-100'} ${animationClass}`}
            onError={() => setCurrentImageError(true)}
            style={{ zIndex: 10 }}
            />
        )}
        {(audioOnly || showFallback) && (
            <div className={`absolute inset-0 w-full h-full flex items-center justify-center bg-gray-800`} style={{ zIndex: 11 }}>
                <div className="text-center p-4">
                    {currentImageError ? (
                        <>
                            <p className="text-lg font-semibold text-yellow-400">Image Generation Failed</p>
                            <p className="text-sm text-gray-300 mt-1">Attempted to create: "{currentScene.visuals}"</p>
                        </>
                    ) : (
                       <div className="flex flex-col items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mb-4 text-brand-accent opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5 5 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                            </svg>
                            <p className="text-2xl font-bold text-white">{topic}</p>
                            <p className="text-lg text-gray-300 mt-2">Scene {currentScene.scene}</p>
                            <p className="text-sm text-gray-400 mt-4">(Audio Only Mode)</p>
                        </div>
                    )}
                </div>
            </div>
        )}
        {/* Caption Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-20" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}>
            <p className="text-white text-center text-sm md:text-base font-medium drop-shadow-md animate-fade-in">
                {currentScene.narration}
            </p>
        </div>
      </div>

      <div className="p-4 bg-gray-800/50 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-brand-light truncate" title={topic}>{topic}</h3>
        </div>

        <div className="w-full bg-gray-700 rounded-full h-1.5">
          <div
            className="bg-brand-accent h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${((currentSceneIndex + 1) / scenes.length) * 100}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-4">
            <button onClick={handlePrev} disabled={currentSceneIndex === 0} className="disabled:opacity-50 disabled:cursor-not-allowed p-2 transition-opacity">
              <PreviousIcon className="w-6 h-6" />
            </button>
            <button onClick={handlePlayPause} className="bg-brand-secondary p-2 rounded-full transform hover:scale-110 transition-transform">
              {isPlaying ? <PauseIcon className="w-8 h-8 text-white" /> : <PlayIcon className="w-8 h-8 text-white" />}
            </button>
            <button onClick={handleNext} disabled={currentSceneIndex === scenes.length - 1} className="disabled:opacity-50 disabled:cursor-not-allowed p-2 transition-opacity">
              <NextIcon className="w-6 h-6" />
            </button>
          </div>
          <div className="text-sm font-mono">
            {currentSceneIndex + 1} / {scenes.length}
          </div>
        </div>
        {!isTTSSupported && <p className="text-xs text-yellow-400 text-center pt-2">Your browser does not support speech synthesis. Audio narration is unavailable.</p>}
      </div>
    </div>
  );
};

export default VideoPlayer;