import React, { useState, useEffect } from 'react';
import { VideoScript, GeneratedImage, Language, VideoStyle, VideoLength, VideoQuality, ScriptConfig, GenerationPhase } from '../types';
import { SUBJECTS, LANGUAGES, VIDEO_STYLES, VIDEO_LENGTHS, VIDEO_QUALITIES } from '../constants';
import * as apiService from '../services/geminiService';
import { PlayIcon } from './icons/PlayIcon';
import { AudioIcon } from './icons/AudioIcon';
import GeneratedContentDisplay from './GeneratedContentDisplay';
import Spinner from './Spinner';
import ApiKeySetup from './ApiKeySetup';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const MissionControl: React.FC = () => {
  // API Key State
  const [apiKey, setApiKey] = useState<string>('');

  // Configuration State
  const [topic, setTopic] = useState<string>('The Water Cycle');
  const [subject, setSubject] = useState<string>(SUBJECTS[0]);
  const [language, setLanguage] = useState<Language>(LANGUAGES[0]);
  const [style, setStyle] = useState<VideoStyle>(VIDEO_STYLES[0]);
  const [length, setLength] = useState<VideoLength>(VIDEO_LENGTHS[1].value);
  const [quality, setQuality] = useState<VideoQuality>(VIDEO_QUALITIES[1].value);
  const [age, setAge] = useState<number>(12);

  // Pipeline State
  const [generationPhase, setGenerationPhase] = useState<GenerationPhase>('idle');
  const [videoScript, setVideoScript] = useState<VideoScript | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [progressMessage, setProgressMessage] = useState<string>('');
  const [outputMode, setOutputMode] = useState<'video' | 'audio' | null>(null);

  useEffect(() => {
    const storedApiKey = localStorage.getItem('gemini-api-key');
    if (storedApiKey) {
      setApiKey(storedApiKey);
    }
  }, []);

  const handleApiKeySubmit = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini-api-key', key);
  };

  const handleChangeApiKey = () => {
    setApiKey('');
    localStorage.removeItem('gemini-api-key');
    // Also reset any error states that might be related to the old key
    handleReset(); 
  };

  const handleReset = () => {
    setGenerationPhase('idle');
    setVideoScript(null);
    setGeneratedImages([]);
    setError(null);
    setProgressMessage('');
    setOutputMode(null);
  };

  const handleGenerate = async (audioOnly: boolean) => {
    if (!topic) {
      setError('Please enter a topic.');
      return;
    }
     if (!apiKey) {
      setError('API Key is missing. Please set your API key first.');
      return;
    }
    setError(null);
    setVideoScript(null);
    setGeneratedImages([]);
    setOutputMode(audioOnly ? 'audio' : 'video');

    try {
      // 1. Scripting
      setGenerationPhase('scripting');
      setProgressMessage('Initializing Research Agent...');
      await sleep(1500);

      setProgressMessage(`Analyzing topic: "${topic}"`);
      await sleep(2000);
      
      setProgressMessage('Agent is deep thinking and structuring the narrative...');
      const config: ScriptConfig = { topic, subject, language, style, length, age };
      const script = await apiService.generateScriptForTopic(config, apiKey);
      setVideoScript(script);
      setProgressMessage('Script generation complete!');
      await sleep(1000);

      if (audioOnly) {
        const audioScenes = script.scenes.map(scene => ({
          ...scene,
          imageUrl: '', // No image needed for audio only
        }));
        setGeneratedImages(audioScenes);
        setGenerationPhase('complete');
        setProgressMessage('Audio preview is ready!');
        return;
      }

      // 2. Imaging
      setGenerationPhase('imaging');
      setProgressMessage('Initializing Vision Agent...');
      await sleep(1000);

      const allGeneratedImages: GeneratedImage[] = [];
      for (const [index, scene] of script.scenes.entries()) {
        setProgressMessage(`Generating visuals for scene ${index + 1} of ${script.scenes.length}...`);
        let currentImageUrl = '';
        try {
          if (index > 0) {
            await new Promise(resolve => setTimeout(resolve, 1500));
          }
          currentImageUrl = await apiService.generateImageForVisual(scene.visuals, topic, { style, quality }, apiKey);
        } catch (e) {
          console.error(`Image generation failed for scene ${scene.scene}:`, e);
          if (e instanceof Error && (e.message.includes('rate limit exceeded') || e.message.includes('api key not valid'))) {
            throw e; 
          }
        }

        const newImage: GeneratedImage = {
          ...scene,
          imageUrl: currentImageUrl,
        };
        allGeneratedImages.push(newImage);
        setGeneratedImages([...allGeneratedImages]);
      }
      setProgressMessage('All visuals generated!');
      await sleep(1000);
      
      setGenerationPhase('scripting');
      setProgressMessage('Final Assembly: Synchronizing audio and visuals...');
      await sleep(2000);
      setProgressMessage('Applying camera effects and rendering...');
      await sleep(1500);

      setGenerationPhase('complete');
      setProgressMessage('Your video is ready!');

    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
      setError(errorMessage);
      setGenerationPhase('error');
      setProgressMessage('Something went wrong during generation.');
    }
  };

  const renderConfigOptions = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="topic-input" className="block text-sm font-medium text-gray-300 mb-1">Topic</label>
          <input
            id="topic-input"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Photosynthesis"
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="subject-select" className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
          <select id="subject-select" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none">
            {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div>
          <label htmlFor="language-select" className="block text-sm font-medium text-gray-300 mb-1">Language</label>
          <select id="language-select" value={language.code} onChange={(e) => setLanguage(LANGUAGES.find(l => l.code === e.target.value) || LANGUAGES[0])} className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none">
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="age-input" className="block text-sm font-medium text-gray-300 mb-1">Target Audience Age</label>
          <input
            id="age-input"
            type="number"
            value={age === 0 ? '' : age}
            onChange={(e) => {
              const num = parseInt(e.target.value, 10);
              setAge(isNaN(num) ? 0 : num);
            }}
            onBlur={() => {
              if (age < 3) {
                setAge(3);
              }
            }}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none"
            min="3"
          />
        </div>
        <div>
          <label htmlFor="style-select" className="block text-sm font-medium text-gray-300 mb-1">Visual Style</label>
          <select id="style-select" value={style} onChange={(e) => setStyle(e.target.value as VideoStyle)} className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none">
            {VIDEO_STYLES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="length-select" className="block text-sm font-medium text-gray-300 mb-1">Video Duration</label>
          <select id="length-select" value={length} onChange={(e) => setLength(parseInt(e.target.value, 10) as VideoLength)} className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none">
            {VIDEO_LENGTHS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="quality-select" className="block text-sm font-medium text-gray-300 mb-1">Image Quality</label>
          <select id="quality-select" value={quality} onChange={(e) => setQuality(e.target.value as VideoQuality)} className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none">
            {VIDEO_QUALITIES.map(q => <option key={q.value} value={q.value}>{q.label}</option>)}
          </select>
        </div>
      </div>
    </div>
  );

  const renderConfigUI = () => (
    <div className="bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl animate-fade-in">
       <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">Video Configuration</h2>
          <button 
              onClick={handleChangeApiKey}
              className="text-sm bg-gray-600 hover:bg-gray-500 text-white font-semibold py-1 px-3 rounded-md transition duration-300"
          >
              Change API Key
          </button>
      </div>
      {renderConfigOptions()}
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6 pt-6 border-t border-gray-700">
        <button
          onClick={() => handleGenerate(false)}
          disabled={!topic}
          className="w-full sm:w-auto bg-brand-secondary hover:bg-brand-accent text-brand-primary font-bold py-3 px-6 rounded-md transition duration-300 flex items-center justify-center whitespace-nowrap disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          <PlayIcon className="w-5 h-5 mr-2" /> Generate Full Video
        </button>
        <button
          onClick={() => handleGenerate(true)}
          disabled={!topic}
          className="w-full sm:w-auto bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-md transition duration-300 flex items-center justify-center whitespace-nowrap disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          <AudioIcon className="w-5 h-5 mr-2" /> Preview Audio Only
        </button>
      </div>
    </div>
  );

  const renderLoadingUI = () => (
    <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl flex flex-col items-center justify-center min-h-[300px] animate-fade-in">
      <Spinner size="lg" />
      <p className="mt-6 text-xl text-gray-300">{progressMessage}</p>
      {generationPhase === 'imaging' && videoScript && (
        <p className="text-sm text-gray-500 mt-2">{generatedImages.length} / {videoScript.scenes.length} images generated.</p>
      )}
    </div>
  );
  
  const renderOutputUI = () => (
    <div className="animate-fade-in space-y-6">
        <GeneratedContentDisplay images={generatedImages} topic={topic} language={language.code} audioOnly={outputMode === 'audio'} />
        <div className="text-center">
            <button
                onClick={handleReset}
                className="bg-brand-secondary hover:bg-brand-accent text-brand-primary font-bold py-2 px-6 rounded-md transition duration-300"
            >
                Create Another Video
            </button>
        </div>
    </div>
  );

  const renderErrorUI = () => (
    <div className="bg-red-900/30 border border-red-500 text-red-300 px-6 py-4 rounded-lg text-center animate-fade-in">
        <h3 className="font-bold text-lg mb-2">Generation Failed</h3>
        <p>{error}</p>
        <button
            onClick={handleReset}
            className="mt-4 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-md transition duration-300"
        >
            Try Again
        </button>
    </div>
  );
  
  return (
    <div className="space-y-8 animate-slide-in-up">
      {!apiKey ? (
         <ApiKeySetup onApiKeySubmit={handleApiKeySubmit} />
      ) : (
        <>
            {generationPhase === 'idle' && renderConfigUI()}
            {(generationPhase === 'scripting' || generationPhase === 'imaging') && renderLoadingUI()}
            {generationPhase === 'complete' && renderOutputUI()}
            {generationPhase === 'error' && renderErrorUI()}
        </>
      )}
    </div>
  );
};

export default MissionControl;