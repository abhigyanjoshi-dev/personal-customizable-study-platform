export type GenerationPhase = 'idle' | 'scripting' | 'imaging' | 'complete' | 'error';

export interface Scene {
  scene: number;
  narration: string;
  visuals: string;
  camera_movement: string;
}

export interface VideoScript {
  title: string;
  summary: string;
  scenes: Scene[];
}

export interface GeneratedImage {
    scene: number;
    imageUrl: string;
    narration: string;
    visuals: string;
    camera_movement: string;
}

export interface Step {
  title: string;
  description: string;
}

// New Configuration Types
export interface Language {
    name: string;
    code: string;
}

export type VideoStyle = 'Cinematic' | 'Animation' | 'Documentary' | 'Cartoon' | 'Gaming' | 'Laboratory' | 'Minimalist' | 'Story telling' | 'Rhymes';
export type VideoLength = number; // Changed to number for minutes
export type VideoQuality = 'Standard' | 'High';

export interface ScriptConfig {
    topic: string;
    subject: string;
    language: Language;
    style: VideoStyle;
    length: VideoLength;
    age: number; // Added age property
}

export interface ImageConfig {
    style: VideoStyle;
    quality: VideoQuality;
}