import { Language, VideoLength, VideoQuality, VideoStyle } from './types';

export const SUBJECTS: string[] = [
    'General', 'Physics', 'Chemistry', 'Biology', 'Mathematics', 'History', 'Geography', 'Computer Science', 'Economics'
];

export const VIDEO_STYLES: VideoStyle[] = [
    'Cinematic', 'Animation', 'Documentary', 'Cartoon', 'Gaming', 'Laboratory', 'Minimalist', 'Story telling', 'Rhymes'
];

export const VIDEO_LENGTHS: { label: string; value: VideoLength }[] = [
    { label: '2 Minutes', value: 2 },
    { label: '5 Minutes', value: 5 },
    { label: '8 Minutes', value: 8 },
    { label: '10 Minutes', value: 10 },
    { label: '15 Minutes', value: 15 },
    { label: '20 Minutes', value: 20 },
];

export const VIDEO_QUALITIES: { label: string; value: VideoQuality }[] = [
    { label: 'Standard', value: 'Standard' },
    { label: 'High', value: 'High' },
];

export const LANGUAGES: Language[] = [
    { name: 'English (US)', code: 'en-US' },
    { name: 'Español (España)', code: 'es-ES' },
    { name: '中文 (Mandarin)', code: 'zh-CN' },
    { name: 'Français', code: 'fr-FR' },
    { name: 'Deutsch', code: 'de-DE' },
    { name: 'Italiano', code: 'it-IT' },
    { name: '日本語', code: 'ja-JP' },
    { name: '한국어 (Korean)', code: 'ko-KR' },
    { name: 'Português (Brasil)', code: 'pt-BR' },
    { name: 'Русский', code: 'ru-RU' },
    { name: 'العربية', code: 'ar-SA' },
    { name: 'Nederlands', code: 'nl-NL' },
    { name: 'Türkçe', code: 'tr-TR' },
    { name: 'Bahasa Indonesia', code: 'id-ID' },
    { name: 'Polski', code: 'pl-PL' },
    { name: 'Svenska', code: 'sv-SE' },
    // Indian Languages
    { name: 'हिन्दी (Hindi)', code: 'hi-IN' },
    { name: 'বাংলা (Bengali)', code: 'bn-IN' },
    { name: 'తెలుగు (Telugu)', code: 'te-IN' },
    { name: 'मराठी (Marathi)', code: 'mr-IN' },
    { name: 'தமிழ் (Tamil)', code: 'ta-IN' },
    { name: 'اردو (Urdu)', code: 'ur-IN' },
    { name: 'ગુજરાતી (Gujarati)', code: 'gu-IN' },
    { name: 'ಕನ್ನಡ (Kannada)', code: 'kn-IN' },
    { name: 'ଓଡ଼ିଆ (Odia)', code: 'or-IN' },
    { name: 'മലയാളം (Malayalam)', code: 'ml-IN' },
    { name: 'ਪੰਜਾਬੀ (Punjabi)', code: 'pa-IN' },
    { name: 'অসমীয়া (Assamese)', code: 'as-IN' },
];